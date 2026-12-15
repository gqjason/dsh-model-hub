const SCAN_CACHE_TTL_MS = 15_000
const MODEL_PRICE_CACHE_TTL_MS = 5 * 60_000
const SCAN_CONCURRENCY = 6

const field = value => typeof value === 'string' && value.trim() && !/[\x00-\x1f\x7f]/.test(value)

function nonneg(v) {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0
}

function resolveEventCostUsd(usage, modelCost) {
  if (usage && typeof usage.cost === 'number' && Number.isFinite(usage.cost) && usage.cost >= 0) {
    return usage.cost
  }
  if (usage?.cost && typeof usage.cost === 'object' && typeof usage.cost.total === 'number' &&
      Number.isFinite(usage.cost.total) && usage.cost.total >= 0) {
    return usage.cost.total
  }
  if (modelCost && typeof modelCost === 'object') {
    const inp = nonneg(usage?.inputTokens) * nonneg(modelCost.input)
    const out = nonneg(usage?.outputTokens) * nonneg(modelCost.output)
    const cr = nonneg(usage?.cacheReadTokens) * nonneg(modelCost.cacheRead)
    const cw = nonneg(usage?.cacheWriteTokens) * nonneg(modelCost.cacheWrite)
    const sum = (inp + out + cr + cw) / 1e6
    if (Number.isFinite(sum) && sum > 0) return sum
  }
  return 0
}

function localParts(ms, offsetSec) {
  const shifted = new Date(ms + offsetSec * 1000)
  const y = shifted.getUTCFullYear()
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0')
  const d = String(shifted.getUTCDate()).padStart(2, '0')
  const h = shifted.getUTCHours()
  return { dayKey: `${y}-${m}-${d}`, labelDay: `${m}/${d}`, hour: h }
}

function emptyBucketFields() {
  return { tokens: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0, calls: 0, costUsd: 0, models: {} }
}

export function foldUsageBuckets(events, providerId, timezoneOffsetSeconds, nowMs = Date.now()) {
  const offsetSec = Number.isSafeInteger(timezoneOffsetSeconds)
    ? timezoneOffsetSeconds
    : -new Date(nowMs).getTimezoneOffset() * 60
  const today = localParts(nowMs, offsetSec)
  const dayStartUtc = Date.UTC(
    Number(today.dayKey.slice(0, 4)),
    Number(today.dayKey.slice(5, 7)) - 1,
    Number(today.dayKey.slice(8, 10))
  )

  const days = []
  const dayMap = new Map()
  for (let i = 29; i >= 0; i -= 1) {
    const dt = new Date(dayStartUtc - i * 86400_000)
    const key = `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`
    const label = `${String(dt.getUTCMonth() + 1).padStart(2, '0')}/${String(dt.getUTCDate()).padStart(2, '0')}`
    const row = { key, label, ...emptyBucketFields() }
    days.push(row)
    dayMap.set(key, row)
  }

  const hours = []
  for (let h = 0; h < 24; h += 1) {
    const key = String(h).padStart(2, '0')
    hours.push({ key, label: key, ...emptyBucketFields() })
  }

  let hasAnyUsage = false
  let total30dTokens = 0
  let totalTodayTokens = 0
  let total30dCostUsd = 0
  let totalTodayCostUsd = 0

  const addInto = (bucket, ev) => {
    const totalTok = ev.input + ev.output + ev.cacheRead + ev.cacheWrite
    bucket.tokens += totalTok
    bucket.input += ev.input
    bucket.output += ev.output
    bucket.cacheRead += ev.cacheRead
    bucket.cacheWrite += ev.cacheWrite
    bucket.calls += 1
    bucket.costUsd += ev.costUsd
    if (ev.model) {
      let m = bucket.models[ev.model]
      if (!m) {
        m = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, costUsd: 0 }
        bucket.models[ev.model] = m
      }
      m.input += ev.input
      m.output += ev.output
      m.cacheRead += ev.cacheRead
      m.cacheWrite += ev.cacheWrite
      m.costUsd += ev.costUsd
    }
    return totalTok
  }

  for (const ev of events) {
    if (!ev || ev.provider !== providerId) continue
    const lp = localParts(ev.time, offsetSec)
    const dayBucket = dayMap.get(lp.dayKey)
    if (dayBucket) {
      const tok = addInto(dayBucket, ev)
      total30dTokens += tok
      total30dCostUsd += ev.costUsd
      hasAnyUsage = true
    }
    if (lp.dayKey === today.dayKey && lp.hour >= 0 && lp.hour < 24) {
      const tok = addInto(hours[lp.hour], ev)
      totalTodayTokens += tok
      totalTodayCostUsd += ev.costUsd
      hasAnyUsage = true
    }
  }

  let total7dTokens = 0
  let total7dCostUsd = 0
  for (const row of days.slice(-7)) {
    total7dTokens += row.tokens
    total7dCostUsd += row.costUsd
  }

  return {
    providerId,
    todayKey: today.dayKey,
    days,
    hours,
    total30dTokens,
    total7dTokens,
    totalTodayTokens,
    total30dCostUsd,
    total7dCostUsd,
    totalTodayCostUsd,
    hasAnyUsage,
  }
}

function parseSessionEvents(events, inheritedCount, prevState, modelPricesLookup) {
  const inherited = Number.isInteger(inheritedCount) && inheritedCount > 0 ? inheritedCount : 0
  let headerProvider = prevState?.headerProvider || null
  let headerModel = prevState?.headerModel || null
  const out = prevState ? [...prevState.entries] : []

  for (const ev of events) {
    if (!ev || typeof ev !== 'object') continue
    if (inherited > 0 && typeof ev.seq === 'number' && Number.isFinite(ev.seq) && ev.seq < inherited) continue
    if (ev.type === 'request/header') {
      const cfg = ev.data?.header?.config
      if (typeof cfg?.provider === 'string' && cfg.provider) headerProvider = cfg.provider
      if (typeof cfg?.model === 'string' && cfg.model) headerModel = cfg.model
      continue
    }
    if (ev.type === 'compaction/summary') {
      const u = ev.data?.usage
      if (!u || typeof ev.time !== 'number' || ev.time <= 0) continue
      const provider = typeof ev.data.provider === 'string' && ev.data.provider ? ev.data.provider : headerProvider
      const model = typeof ev.data.model === 'string' && ev.data.model ? ev.data.model : headerModel
      if (!provider) continue
      const costUsd = resolveEventCostUsd(u, modelPricesLookup(provider, model))
      out.push({
        time: ev.time,
        provider,
        model: model || '',
        input: nonneg(u.inputTokens),
        output: nonneg(u.outputTokens),
        cacheRead: nonneg(u.cacheReadTokens),
        cacheWrite: nonneg(u.cacheWriteTokens),
        costUsd,
      })
      continue
    }
    if (ev.type !== 'assistant/message') continue
    const u = ev.data?.usage
    if (!u || typeof ev.time !== 'number' || ev.time <= 0) continue
    const source = ev.data?.message?.source
    const provider = (typeof source?.provider === 'string' && source.provider) ? source.provider : headerProvider
    const model = (typeof source?.model === 'string' && source.model) ? source.model : headerModel
    if (!provider) continue
    const costUsd = resolveEventCostUsd(u, modelPricesLookup(provider, model))
    out.push({
      time: ev.time,
      provider,
      model: model || '',
      input: nonneg(u.inputTokens),
      output: nonneg(u.outputTokens),
      cacheRead: nonneg(u.cacheReadTokens),
      cacheWrite: nonneg(u.cacheWriteTokens),
      costUsd,
    })
  }

  return { entries: out, headerProvider, headerModel }
}

export function createUsageReader(ctx) {
  const sessionCache = new Map()
  const modelCatalogCache = new Map()
  let lastScanAt = 0
  let cachedEvents = []
  let inFlightScan = null

  const loadProviderCatalog = async providerId => {
    const cached = modelCatalogCache.get(providerId)
    if (cached && Date.now() - cached.at < MODEL_PRICE_CACHE_TTL_MS) return cached.map
    const llm = ctx?.get?.('llm')
    if (!llm || typeof llm.listModels !== 'function') return null
    try {
      const list = await Promise.race([
        llm.listModels(providerId),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1500)),
      ])
      const map = new Map()
      if (Array.isArray(list)) {
        for (const m of list) {
          if (m && typeof m.id === 'string' && m.cost && typeof m.cost === 'object') {
            map.set(m.id, m.cost)
          }
        }
      }
      modelCatalogCache.set(providerId, { at: Date.now(), map })
      return map
    } catch {
      modelCatalogCache.set(providerId, { at: Date.now(), map: new Map() })
      return null
    }
  }

  const readSessionSlice = async (sp, header, revision, fromSeq) => {
    if (typeof sp.readFrom === 'function') {
      const slice = await sp.readFrom(header.id, fromSeq)
      return {
        events: Array.isArray(slice?.events) ? slice.events : [],
        inheritedCount: slice?.inheritedEventCount ?? 0,
      }
    }
    if (typeof sp.open === 'function') {
      const handle = await sp.open(header.id, 'read')
      try {
        const slice = await handle.read(fromSeq)
        return {
          events: Array.isArray(slice) ? slice : (Array.isArray(slice?.events) ? slice.events : []),
          inheritedCount: handle.inheritedEventCount ?? 0,
        }
      } finally {
        await handle[Symbol.asyncDispose]?.()
      }
    }
    return null
  }

  const scanSessions = async force => {
    if (!force && Date.now() - lastScanAt < SCAN_CACHE_TTL_MS && cachedEvents.length > 0) {
      return cachedEvents
    }
    if (!force && inFlightScan) return inFlightScan

    const run = async () => {
      const sp = ctx?.get?.('sessionPersistence')
      if (!sp || typeof sp.list !== 'function') {
        lastScanAt = Date.now()
        cachedEvents = []
        return cachedEvents
      }
      const rawList = await sp.list()
      const items = Array.isArray(rawList) ? rawList : []
      const activeIds = new Set()
      let cursor = 0

      const worker = async () => {
        while (cursor < items.length) {
          const item = items[cursor++]
          const header = item?.header ?? item
          const id = header?.id
          if (id === undefined || id === null) continue
          const idKey = String(id)
          activeIds.add(idKey)
          const rev = item?.revision !== undefined ? String(item.revision) : null
          const prev = sessionCache.get(idKey)
          if (prev && rev !== null && prev.revision === rev) continue

          const fromSeq = prev?.nextSeq ?? 0
          try {
            const slice = await readSessionSlice(sp, header, rev, fromSeq)
            if (!slice) continue
            const parsed = parseSessionEvents(
              slice.events,
              slice.inheritedCount,
              prev,
              (providerId, modelId) => modelCatalogCache.get(providerId)?.map?.get(modelId) ?? null
            )
            const lastSeq = slice.events.length > 0 && typeof slice.events[slice.events.length - 1]?.seq === 'number'
              ? slice.events[slice.events.length - 1].seq + 1
              : fromSeq + slice.events.length
            sessionCache.set(idKey, {
              revision: rev,
              nextSeq: lastSeq,
              entries: parsed.entries,
              headerProvider: parsed.headerProvider,
              headerModel: parsed.headerModel,
            })
          } catch {
            // Skip unreadable session log without failing other sessions
          }
        }
      }

      await Promise.all(Array.from({ length: Math.min(SCAN_CONCURRENCY, Math.max(1, items.length)) }, worker))
      for (const k of [...sessionCache.keys()]) {
        if (!activeIds.has(k)) sessionCache.delete(k)
      }
      const all = []
      for (const row of sessionCache.values()) {
        for (const ev of row.entries) all.push(ev)
      }
      cachedEvents = all
      lastScanAt = Date.now()
      return cachedEvents
    }

    inFlightScan = run().finally(() => { inFlightScan = null })
    return inFlightScan
  }

  return {
    async read(payload, signal) {
      if (signal?.aborted) return { ok: false, error: { code: 'ABORTED', message: 'Aborted', details: {} } }
      const { providerId, timezoneOffsetSeconds, force } = payload ?? {}
      if (!field(providerId) ||
          (timezoneOffsetSeconds !== undefined && !Number.isSafeInteger(timezoneOffsetSeconds)) ||
          (force !== undefined && typeof force !== 'boolean')) {
        return { ok: false, error: { code: 'INVALID_INPUT', message: 'Invalid usage request.', details: {} } }
      }
      await loadProviderCatalog(providerId).catch(() => null)
      const events = await scanSessions(force === true)
      if (signal?.aborted) return { ok: false, error: { code: 'ABORTED', message: 'Aborted', details: {} } }
      return {
        ok: true,
        value: foldUsageBuckets(events, providerId, timezoneOffsetSeconds, Date.now()),
      }
    },
  }
}
