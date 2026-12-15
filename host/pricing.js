const PRICING_CACHE_TTL_MS = 30 * 60_000
const FETCH_TIMEOUT_MS = 8000

const OPENROUTER_MODELS_URL = 'https://openrouter.ai/api/v1/models'
const MODELS_DEV_URL = 'https://models.dev/api.json'
const QT_RATE_URL = 'https://qt.gtimg.cn/q=whUSDCNY'
const ER_RATE_URL = 'https://open.er-api.com/v6/latest/USD'

// Official DeepSeek API models are billed natively in CNY with Beijing peak/off-peak tiers.
const NATIVE_CNY_PEAK_KEYS = new Set([
  'flash',
  'pro',
  'deepseek-flash',
  'deepseek-pro',
  'deepseek-v4-flash',
  'deepseek-v4.1-flash',
  'deepseek-v4.1-flash-1017',
  'deepseek-v4.1-flash-1214',
  'deepseek-v4.1-flash-sg',
  'deepseek-v4-pro',
  'deepseek-v4-pro-0813',
  'deepseek-chat',
  'deepseek-reasoner',
])

// Native CNY domestic models should keep their CNY list prices when known.
const NATIVE_CNY_DOMESTIC_RE = /^(?:glm-|qwen4-|qwen-?3\.[5678]-(?:max|flash|27b)|qwen-(?:max|plus|flash)|kimi-|minimax-m(?:2|3)|mimo-|hunyuan-|hy4|doubao-)/

// Model-vendor first-party price lists only. Gateway/reseller entries (OpenCode, OpenRouter
// providers, etc.) are not authoritative official prices for another vendor's model.
const FIRST_PARTY_USD_PROVIDERS = new Set([
  'openai',
  'anthropic',
  'google',
  'xai',
  'minimax',
  'xiaomi',
  'stepfun',
  'moonshotai',
])

function roundPrice(n) {
  return Number(Number(n).toFixed(6))
}

function posNum(v) {
  if (typeof v !== 'number' && (typeof v !== 'string' || !v.trim())) return null
  const n = Number(v)
  return Number.isFinite(n) && n >= 0 ? n : null
}

// Keep vendor-qualified IDs intact. A short name is safe only if unique in this provider.
export function providerCatalog(mdDoc, orDoc) {
  const result = Object.create(null)
  function add(provider, id, cost, scale) {
    const input = posNum(cost?.input), output = posNum(cost?.output)
    if (!id || input === null || output === null) return
    const hit = posNum(cost.cache_read), write = posNum(cost.cache_write)
    const rows = result[provider] ??= Object.create(null)
    rows[id] = {
      currency: 'USD', input: roundPrice(input * scale), output: roundPrice(output * scale),
      ...(hit !== null ? { cacheHit: roundPrice(hit * scale) } : {}),
      ...(write !== null ? { cacheWrite: roundPrice(write * scale) } : {}),
    }
  }
  for (const [provider, data] of Object.entries(mdDoc || {})) {
    for (const [id, model] of Object.entries(data?.models || {})) {
      add(provider.toLowerCase(), id.toLowerCase(), model?.cost, 1)
    }
  }
  for (const row of Array.isArray(orDoc?.data) ? orDoc.data : []) {
    const p = row?.pricing
    if (!p || typeof row.id !== 'string') continue
    add('openrouter', row.id.toLowerCase(), { input: p.prompt, output: p.completion,
      cache_read: p.input_cache_read, cache_write: p.input_cache_write }, 1e6)
  }
  for (const rows of Object.values(result)) {
    const short = new Map()
    for (const [id, price] of Object.entries(rows)) {
      if (!id.includes('/') || id.includes(':')) continue
      const tail = id.slice(id.lastIndexOf('/') + 1)
      short.set(tail, short.has(tail) ? null : price)
    }
    for (const [id, price] of short) if (price && !rows[id]) rows[id] = price
  }
  return result
}

export function parseModelsDevPricing(doc) {
  if (!doc || typeof doc !== 'object') return {}
  const prices = {}
  for (const [provId, prov] of Object.entries(doc)) {
    const provKey = provId.toLowerCase()
    if (!FIRST_PARTY_USD_PROVIDERS.has(provKey) || !prov || typeof prov !== 'object') continue
    const models = prov.models
    if (!models || typeof models !== 'object') continue
    for (const [rawId, model] of Object.entries(models)) {
      const id = rawId.trim().toLowerCase()
      const slash = id.lastIndexOf('/')
      const key = slash >= 0 ? id.slice(slash + 1) : id
      if (!key || NATIVE_CNY_PEAK_KEYS.has(key) || NATIVE_CNY_DOMESTIC_RE.test(key)) continue
      const cost = model?.cost
      if (!cost || typeof cost !== 'object') continue
      const inp = posNum(cost.input)
      const out = posNum(cost.output)
      if (inp === null || out === null) continue
      const cr = posNum(cost.cache_read)
      const cw = posNum(cost.cache_write)
      const base = {
        currency: 'USD',
        input: roundPrice(inp),
        ...(cr !== null ? { cacheHit: roundPrice(cr) } : {}),
        output: roundPrice(out),
        ...(cw !== null && cw > 0 ? { cacheWrite: roundPrice(cw) } : {}),
      }
      if (!prices[key] || provKey === 'google' || provKey === 'openai' || provKey === 'anthropic' || provKey === 'xai') {
        prices[key] = base
      }
    }
  }
  return prices
}

export function parseQtUsdCny(text) {
  if (typeof text !== 'string') return null
  const m = /"([^"]*)"/.exec(text)
  const raw = m?.[1]?.split('~')?.[3]
  const n = Number(raw)
  return Number.isFinite(n) && n > 1 && n < 20 ? n : null
}

async function fetchWithTimeout(fetchImpl, url, signal, asJson) {
  const controller = new AbortController()
  const onAbort = () => controller.abort()
  if (signal) {
    if (signal.aborted) return null
    signal.addEventListener('abort', onAbort, { once: true })
  }
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)
  try {
    const res = await fetchImpl(url, { signal: controller.signal })
    if (!res || !res.ok) return null
    return asJson ? await res.json() : await res.text()
  } catch {
    return null
  } finally {
    clearTimeout(timer)
    if (signal) signal.removeEventListener('abort', onAbort)
  }
}

export function createPricingReader({ fetchImpl = globalThis.fetch, ttlMs = PRICING_CACHE_TTL_MS } = {}) {
  let cache = null
  let inFlight = null

  const refresh = async signal => {
    if (typeof fetchImpl !== 'function') {
      return { source: 'fallback', rate: null, prices: {}, fetchedAt: Date.now() }
    }
    const [qtText, orDoc, mdDoc] = await Promise.all([
      fetchWithTimeout(fetchImpl, QT_RATE_URL, signal, false),
      fetchWithTimeout(fetchImpl, OPENROUTER_MODELS_URL, signal, true),
      fetchWithTimeout(fetchImpl, MODELS_DEV_URL, signal, true),
    ])

    let rate = parseQtUsdCny(qtText)
    if (rate === null) {
      const erDoc = await fetchWithTimeout(fetchImpl, ER_RATE_URL, signal, true)
      const cny = Number(erDoc?.rates?.CNY)
      if (Number.isFinite(cny) && cny > 1 && cny < 20) rate = cny
    }

    const providerPrices = providerCatalog(mdDoc, orDoc)
    const prices = parseModelsDevPricing(mdDoc)
    const hasLive = rate !== null || Object.keys(providerPrices).length > 0

    return {
      source: hasLive ? 'live' : 'fallback',
      rate,
      prices,
      providerPrices,
      fetchedAt: Date.now(),
    }
  }

  return {
    async read(payload, signal) {
      const force = Boolean(payload?.force)
      if (!force && cache && Date.now() - cache.fetchedAt < ttlMs) {
        return { ok: true, value: cache }
      }
      if (!force && inFlight) {
        try {
          const val = await inFlight
          return { ok: true, value: val }
        } catch {
          return { ok: true, value: cache ?? { source: 'fallback', rate: null, prices: {}, fetchedAt: Date.now() } }
        }
      }
      const task = refresh(signal).then(doc => {
        if (doc.source === 'live' || !cache) cache = doc
        return cache ?? doc
      }).finally(() => {
        if (inFlight === task) inFlight = null
      })
      inFlight = task
      const val = await task
      return { ok: true, value: val }
    },
  }
}
