import { createHash, createHmac, randomUUID } from 'node:crypto'

export const FIVE_HOURS_SEC = 18000
export const ONE_WEEK_SEC = 604800
export const ONE_MONTH_SEC = 2592000

const ENV_NAME_RE = /^[A-Za-z_][A-Za-z0-9_]*$/
const DECIMAL_RE = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i

function nonnegative(value) {
  if (typeof value !== 'number' && typeof value !== 'string') return null
  if (typeof value === 'string' && !DECIMAL_RE.test(value.trim())) return null
  const n = Number(value)
  return Number.isFinite(n) && n >= 0 ? n : null
}

function round1(value) {
  return Math.round(value * 10) / 10
}

function clampPercent(value) {
  const n = nonnegative(value)
  return n !== null && n <= 100 ? round1(n) : null
}

function toDecimalString(value) {
  if (typeof value === 'number') return Number.isFinite(value) && value >= 0 ? String(value) : null
  if (typeof value === 'string') {
    const trimmed = value.trim()
    return DECIMAL_RE.test(trimmed) && Number(trimmed) >= 0 ? trimmed : null
  }
  return null
}

export function toFutureUnixSeconds(value, nowSec) {
  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    const sec = Math.floor(value < 1e12 ? value : value / 1000)
    return sec > nowSec ? sec : null
  }
  if (typeof value !== 'string' || !value.trim()) return null
  const ms = Date.parse(value)
  if (!Number.isFinite(ms) || ms <= 0) return null
  const sec = Math.floor(ms / 1000)
  return sec > nowSec ? sec : null
}

export function isOfficialHost(baseURL, host) {
  if (!baseURL) return true
  try {
    const url = new URL(baseURL)
    const hostMatch = Array.isArray(host) ? host.includes(url.hostname) : url.hostname === host
    return url.protocol === 'https:' && hostMatch && !url.username && !url.password
  } catch {
    return false
  }
}

export function signAlibabaRequest({ url, action, version, id, secret, token, date, nonce, method = 'GET', body = '' }) {
  const target = new URL(url)
  const payloadHash = createHash('sha256').update(body).digest('hex')
  const headers = {
    host: target.host,
    'x-acs-action': action,
    'x-acs-content-sha256': payloadHash,
    'x-acs-date': date,
    'x-acs-signature-nonce': nonce,
    'x-acs-version': version,
  }
  if (token) headers['x-acs-security-token'] = token
  const names = Object.keys(headers).sort()
  const signedHeaders = names.join(';')
  const canonicalHeaders = names.map(name => `${name}:${headers[name].trim()}\n`).join('')
  const encode = v => encodeURIComponent(v).replace(/[!'()*]/g, c => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)
  const query = [...target.searchParams]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${encode(k)}=${encode(v)}`)
    .join('&')
  const canonical = [method, target.pathname, query, canonicalHeaders, signedHeaders, payloadHash].join('\n')
  const toSign = `ACS3-HMAC-SHA256\n${createHash('sha256').update(canonical).digest('hex')}`
  const signature = createHmac('sha256', secret).update(toSign).digest('hex')
  return {
    ...headers,
    authorization: `ACS3-HMAC-SHA256 Credential=${id},SignedHeaders=${signedHeaders},Signature=${signature}`,
    accept: 'application/json',
  }
}

function usedWindow(label, usedPercent, windowSeconds, resetVal, nowSec, extra = false) {
  const used = clampPercent(usedPercent)
  if (used === null) return null
  return {
    label,
    usedPercent: used,
    windowSeconds,
    resetsAt: toFutureUnixSeconds(resetVal, nowSec),
    ...(extra ? { extra: true } : {}),
  }
}

function remainingWindow(label, remainingPercent, windowSeconds, resetVal, nowSec, extra = false) {
  const rem = clampPercent(remainingPercent)
  if (rem === null) return null
  return usedWindow(label, 100 - rem, windowSeconds, resetVal, nowSec, extra)
}

export function parseOpenCodeGoUsage(body, nowMs = Date.now()) {
  const usage = body?.usage
  if (!usage || typeof usage !== 'object') return null
  const nowSec = Math.floor((Number.isFinite(nowMs) ? nowMs : Date.now()) / 1000)
  const specs = [
    ['rolling', 'OpenCode Go 5h', FIVE_HOURS_SEC],
    ['weekly', 'OpenCode Go Weekly', ONE_WEEK_SEC],
    ['monthly', 'OpenCode Go Monthly', ONE_MONTH_SEC],
  ]
  const windows = []
  for (const [key, label, windowSeconds] of specs) {
    const row = usage[key]
    if (!row || typeof row !== 'object') continue
    const w = usedWindow(label, row.percent, windowSeconds, row.resetsAt, nowSec)
    if (w) windows.push(w)
  }
  return { windows, credits: null, balances: [] }
}

function parseAnthropicUsage(body, nowSec) {
  if (!body || typeof body !== 'object') return null
  const windows = []
  const map = [
    ['five_hour', 'Claude 5h', FIVE_HOURS_SEC, false],
    ['seven_day', 'Claude Weekly', ONE_WEEK_SEC, false],
    ['seven_day_sonnet', 'Sonnet 周额度', ONE_WEEK_SEC, true],
    ['seven_day_opus', 'Opus 周额度', ONE_WEEK_SEC, true],
  ]
  for (const [key, label, sec, extra] of map) {
    const item = body[key]
    if (!item || typeof item !== 'object') continue
    const w = usedWindow(label, item.utilization ?? item.used_percentage, sec, item.resets_at, nowSec, extra)
    if (w) windows.push(w)
  }
  const rows = Array.isArray(body) ? body : (Array.isArray(body.windows) ? body.windows : [])
  for (const row of rows) {
    if (!row || typeof row !== 'object') continue
    const model = typeof row.scope?.model?.display_name === 'string' ? row.scope.model.display_name : ''
    const isSession = row.group === 'session'
    const isWeekly = row.group === 'weekly' || Boolean(model)
    if (!isSession && !isWeekly) continue
    const w = usedWindow(
      isSession ? 'Claude 5h' : (model ? `${model} 周额度` : 'Claude Weekly'),
      row.percent,
      isSession ? FIVE_HOURS_SEC : ONE_WEEK_SEC,
      row.resets_at,
      nowSec,
      Boolean(model)
    )
    if (w) windows.push(w)
  }
  return { windows, credits: null, balances: [] }
}

function parseDeepSeekUsage(body) {
  const infos = Array.isArray(body?.balance_infos) ? body.balance_infos : []
  const balances = []
  for (const row of infos) {
    if (!row || !['CNY', 'USD'].includes(row.currency)) continue
    const bal = toDecimalString(row.total_balance)
    if (bal !== null) balances.push({ kind: 'normal', currency: row.currency, balance: bal })
  }
  return { windows: [], credits: null, balances }
}

function parseStepFunUsage(body) {
  if (!body || typeof body !== 'object') return null
  const balances = []
  const cash = toDecimalString(body.total_cash_balance)
  const total = toDecimalString(body.balance)
  const voucher = toDecimalString(body.total_voucher_balance)
  const normal = cash ?? total
  if (normal !== null) balances.push({ kind: 'normal', currency: 'CNY', balance: normal })
  if (voucher !== null) balances.push({ kind: 'bonus', currency: 'CNY', balance: voucher })
  return { windows: [], credits: null, balances }
}

function parseCopilotUsage(body, nowSec) {
  const snapshots = body?.quota_snapshots || body?.quotaSnapshots
  if (!snapshots || typeof snapshots !== 'object') return null
  const names = {
    premium_interactions: '高级请求',
    chat: '聊天请求',
    completions: '补全请求',
  }
  const windows = []
  let sawUnlimited = false
  for (const [key, label] of Object.entries(names)) {
    const row = snapshots[key]
    if (!row || typeof row !== 'object') continue
    if (row.is_unlimited_entitlement === true || row.isUnlimitedEntitlement === true) {
      sawUnlimited = true
      continue
    }
    const total = nonnegative(row.entitlement ?? row.entitlement_requests ?? row.entitlementRequests)
    const used = nonnegative(row.used ?? row.used_requests ?? row.usedRequests)
    const left = nonnegative(row.remaining ?? row.quota_remaining)
    const remaining = left ?? (total !== null && used !== null ? Math.max(0, total - used) : null)
    const pct = clampPercent(row.percent_remaining ?? row.remaining_percentage ?? row.remainingPercentage) ??
      (total > 0 && remaining !== null ? round1((remaining / total) * 100) : null)
    if (total === null || total <= 0 || pct === null) continue
    const w = remainingWindow(label, pct, ONE_MONTH_SEC, row.reset_date ?? row.resetDate ?? body.quota_reset_date_utc, nowSec, true)
    if (w) windows.push(w)
  }
  const credits = windows.length === 0 && sawUnlimited ? { unlimited: true, balance: null } : null
  return { windows, credits, balances: [] }
}

function parseOpenRouterUsage(body) {
  const data = body?.data
  if (!data || typeof data !== 'object') return null
  const remaining = toDecimalString(data.limit_remaining)
  return {
    windows: [],
    credits: null,
    balances: remaining !== null ? [{ kind: 'normal', currency: 'USD', balance: remaining }] : [],
  }
}

function parseMoonshotUsage(body, currency) {
  const data = body?.data
  if (!data || typeof data !== 'object') return null
  const avail = toDecimalString(data.available_balance ?? data.total_balance)
  return {
    windows: [],
    credits: null,
    balances: avail !== null ? [{ kind: 'normal', currency, balance: avail }] : [],
  }
}

function parseKimiRow(row, label, windowSeconds, nowSec, extra) {
  if (!row || typeof row !== 'object') return null
  const limit = nonnegative(row.limit)
  const remaining = nonnegative(row.remaining)
  const used = nonnegative(row.used)
  if (limit === null || limit <= 0 || (remaining === null && used === null)) return null
  const left = Math.max(0, Math.min(limit, remaining === null ? limit - used : remaining))
  return remainingWindow(label, (left / limit) * 100, windowSeconds, row.reset_at ?? row.resetAt ?? row.reset_time ?? row.resetTime, nowSec, extra)
}

function parseKimiUsage(body, nowSec) {
  if (!body || typeof body !== 'object') return null
  const windows = []
  const weekly = parseKimiRow(body.usage, 'Kimi Weekly', ONE_WEEK_SEC, nowSec, false)
  if (weekly) windows.push(weekly)
  if (Array.isArray(body.limits)) {
    for (let i = 0; i < body.limits.length; i++) {
      const item = body.limits[i]
      if (!item || typeof item !== 'object') continue
      const detail = item.detail && typeof item.detail === 'object' ? item.detail : item
      const win = item.window && typeof item.window === 'object' ? item.window : item
      const duration = nonnegative(win.duration)
      const unit = String(win.timeUnit || '').toUpperCase()
      const is5h = duration === 300 && unit.includes('MINUTE')
      const isWeek = duration === 7 && unit.includes('DAY')
      const explicit = item.name || item.title || item.scope
      const label = typeof explicit === 'string' && explicit.trim()
        ? explicit.trim()
        : is5h ? 'Kimi 5h' : isWeek ? 'Kimi Weekly' : (duration !== null && unit.includes('HOUR') ? `${duration} 小时额度` : `配额窗口 ${i + 1}`)
      const sec = is5h ? FIVE_HOURS_SEC : isWeek ? ONE_WEEK_SEC : ONE_MONTH_SEC
      const row = parseKimiRow(detail, label, sec, nowSec, !is5h && !isWeek)
      if (row) windows.push(row)
    }
  }
  return { windows, credits: null, balances: [] }
}

function parseMiniMaxUsage(body, nowSec) {
  if (!body || typeof body !== 'object') return null
  if (body.base_resp && Number(body.base_resp.status_code) !== 0) return null
  const rows = Array.isArray(body.model_remains) ? body.model_remains : []
  const filtered = rows.filter(r => r && typeof r === 'object' && r.model_name !== 'video')
  const multi = filtered.length > 1
  const windows = []
  for (const row of filtered) {
    const model = typeof row.model_name === 'string' && row.model_name !== 'general' ? row.model_name : ''
    const prefix = model ? `${model} · ` : ''
    if (Number(row.current_interval_status) !== 3) {
      const total = nonnegative(row.current_interval_total_count)
      const left = nonnegative(row.current_interval_usage_count)
      const pct = row.current_interval_remaining_percent ?? (total > 0 && left !== null ? (left / total) * 100 : null)
      const w = remainingWindow(multi && prefix ? `${prefix}5h` : 'MiniMax 5h', pct, FIVE_HOURS_SEC, row.end_time, nowSec, multi)
      if (w) windows.push(w)
    }
    if (Number(row.current_weekly_status) !== 3) {
      const total = nonnegative(row.current_weekly_total_count)
      const left = nonnegative(row.current_weekly_usage_count)
      const pct = row.current_weekly_remaining_percent ?? (total > 0 && left !== null ? (left / total) * 100 : null)
      const w = remainingWindow(multi && prefix ? `${prefix}周额度` : 'MiniMax Weekly', pct, ONE_WEEK_SEC, row.weekly_end_time, nowSec, multi)
      if (w) windows.push(w)
    }
  }
  return { windows, credits: null, balances: [] }
}

function parseZaiUsage(body, nowSec) {
  if (!body || typeof body !== 'object') return null
  if (body.code !== undefined && Number(body.code) !== 200 && Number(body.code) !== 0) return null
  const limits = Array.isArray(body.data?.limits) ? body.data.limits : []
  const windows = []
  for (const row of limits) {
    if (!row || (row.type !== 'TOKENS_LIMIT' && row.type !== 'CREDIT_LIMIT')) continue
    const unit = Number(row.unit)
    const is5h = unit === 3
    const isWeek = unit === 6
    const label = is5h ? '5h' : isWeek ? 'Weekly' : (row.type === 'CREDIT_LIMIT' ? '积分额度' : 'Token 配额')
    const sec = is5h ? FIVE_HOURS_SEC : isWeek ? ONE_WEEK_SEC : ONE_MONTH_SEC
    const w = usedWindow(label, row.percentage, sec, row.nextResetTime, nowSec, !is5h && !isWeek)
    if (w) windows.push(w)
  }
  return { windows, credits: null, balances: [] }
}

function parseQwenTokenPlanUsage(body, nowSec) {
  if (body?.Success !== true || !Array.isArray(body.Data?.Items)) return null
  const windows = []
  for (const row of body.Data.Items) {
    const total = nonnegative(row?.SeatCredits)
    const remaining = nonnegative(row?.SeatRemainingCredits)
    if (total === null || total <= 0 || remaining === null || remaining > total) continue
    const seat = typeof row.SeatType === 'string' && /^(standard|pro|max)$/i.test(row.SeatType) ? row.SeatType : '席位'
    const w = remainingWindow(`${seat} 积分`, (remaining / total) * 100, ONE_MONTH_SEC, row.SeatRefreshTime, nowSec, true)
    if (w) windows.push(w)
  }
  return { windows, credits: null, balances: [] }
}

export function parseSiliconFlowUsage(body) {
  const data = body?.data && typeof body.data === 'object' ? body.data : body
  const bal = toDecimalString(data?.totalBalance ?? data?.balance ?? data?.balance_cny)
  if (bal === null) return null
  return {
    windows: [],
    credits: null,
    balances: [{ kind: 'normal', currency: 'CNY', balance: bal }],
  }
}

export function parseCommandCodeUsage(body, nowSec) {
  const limits = body?.windowLimits
  if (!limits || typeof limits !== 'object' || Array.isArray(limits)) return null
  const windows = []
  const parseRow = (row, label, sec) => {
    if (!row || typeof row !== 'object') return null
    const used = nonnegative(row.used)
    const cap = nonnegative(row.cap ?? row.limit ?? row.total)
    if (used === null || cap === null || cap <= 0) return null
    return usedWindow(label, (used / cap) * 100, sec, row.resetAt ?? row.reset_at ?? row.resetsAt, nowSec)
  }
  const w5 = parseRow(limits.fiveHour ?? limits.five_hour, 'CommandCode 5h', FIVE_HOURS_SEC)
  if (w5) windows.push(w5)
  const w7 = parseRow(limits.weekly ?? limits.week, 'CommandCode Weekly', ONE_WEEK_SEC)
  if (w7) windows.push(w7)
  const mc = toDecimalString(body?.credits?.monthlyCredits)
  const credits = mc !== null ? { unlimited: false, balance: mc } : null
  if (windows.length === 0 && credits === null) return null
  return { windows, credits, balances: [] }
}

export function parseTokenDanceUsage(body) {
  const direct = nonnegative(body?.balance?.balance)
  const credits = nonnegative(body?.balance?.credits)
  const used = nonnegative(body?.balance?.credits_used)
  const micro = direct !== null ? direct : (credits !== null && used !== null ? Math.max(0, credits - used) : null)
  if (micro === null) return null
  const yuan = Math.round((micro / 1e6) * 10000) / 10000
  return {
    windows: [],
    credits: null,
    balances: [{ kind: 'normal', currency: 'CNY', balance: String(yuan) }],
  }
}

export function parseSub2ApiUsage(body, nowSec) {
  if (!body || typeof body !== 'object') return null
  const doc = body.data && typeof body.data === 'object' && body.balance === undefined && body.quota === undefined
    ? body.data
    : body
  const bal = toDecimalString(doc.balance)
  const total = nonnegative(doc.quota ?? doc.total_quota ?? doc.limit)
  const used = nonnegative(doc.used_quota ?? doc.usage)
  if (bal === null && total === null) return null
  const windows = []
  if (total !== null && total > 0 && used !== null) {
    const w = usedWindow('套餐额度', (used / total) * 100, ONE_WEEK_SEC, doc.reset_at ?? doc.resetsAt, nowSec, true)
    if (w) windows.push(w)
  }
  const currency = doc.currency === 'CNY' || doc.currency === 'USD' ? doc.currency : null
  return {
    windows,
    credits: !currency && bal !== null ? { unlimited: false, balance: bal } : null,
    balances: currency && bal !== null ? [{ kind: 'normal', currency, balance: bal }] : [],
  }
}

export function parseNewApiStatus(body, nowSec) {
  if (!body || typeof body !== 'object') return null
  const inner = body.data
  if (!inner || typeof inner !== 'object') return null
  const ratio = nonnegative(inner.ratio)
  const used = nonnegative(inner.used_quota)
  const total = nonnegative(inner.total_quota ?? inner.quota)
  let pct = null
  if (ratio !== null) pct = ratio * 100
  else if (total !== null && total > 0 && used !== null) pct = (used / total) * 100
  if (pct === null) return null
  const w = usedWindow('中转站额度', pct, ONE_MONTH_SEC, inner.reset_at ?? inner.resetsAt, nowSec, true)
  return w ? { windows: [w], credits: null, balances: [] } : null
}

function parseXaiUsage(body) {
  const cents = nonnegative(body?.total?.val)
  if (cents === null) return null
  return {
    windows: [],
    credits: null,
    balances: [{ kind: 'normal', currency: 'USD', balance: (cents / 100).toFixed(2) }],
  }
}

export const OFFICIAL_QUOTA_SPECS = {
  'opencode-go': { host: 'opencode.ai', url: 'https://opencode.ai/zen/go/v1/usage', auth: 'configured-key', env: 'OPENCODE_GO_API_KEY', parse: parseOpenCodeGoUsage },
  anthropic: { host: 'api.anthropic.com', url: 'https://api.anthropic.com/api/oauth/usage', auth: 'oauth', headers: { 'anthropic-beta': 'oauth-2025-04-20' }, parse: parseAnthropicUsage },
  deepseek: { host: 'api.deepseek.com', url: 'https://api.deepseek.com/user/balance', auth: 'key', env: 'DEEPSEEK_API_KEY', parse: parseDeepSeekUsage },
  stepfun: { host: 'api.stepfun.com', url: 'https://api.stepfun.com/v1/accounts', auth: 'key', env: 'STEPFUN_API_KEY', parse: parseStepFunUsage },
  'github-copilot': { host: ['api.githubcopilot.com', 'api.individual.githubcopilot.com'], url: 'https://api.github.com/copilot_internal/user', auth: 'github', headers: { accept: 'application/vnd.github+json', 'user-agent': 'dsh-model-hub' }, parse: parseCopilotUsage },
  openrouter: { host: 'openrouter.ai', url: 'https://openrouter.ai/api/v1/key', auth: 'oauth-or-key', env: 'OPENROUTER_API_KEY', parse: parseOpenRouterUsage },
  moonshotai: { host: 'api.moonshot.ai', url: 'https://api.moonshot.ai/v1/users/me/balance', auth: 'key', env: 'MOONSHOT_API_KEY', parse: body => parseMoonshotUsage(body, 'USD') },
  'moonshotai-cn': { host: 'api.moonshot.cn', url: 'https://api.moonshot.cn/v1/users/me/balance', auth: 'key', env: 'MOONSHOT_API_KEY', parse: body => parseMoonshotUsage(body, 'CNY') },
  'kimi-coding': { host: 'api.kimi.com', url: 'https://api.kimi.com/coding/v1/usages', auth: 'oauth-or-key', env: 'KIMI_API_KEY', parse: parseKimiUsage },
  minimax: { host: ['www.minimax.io', 'api.minimax.io'], url: 'https://www.minimax.io/v1/token_plan/remains', auth: 'key', env: 'MINIMAX_API_KEY', parse: parseMiniMaxUsage },
  'minimax-cn': { host: ['www.minimaxi.com', 'api.minimaxi.com'], url: 'https://www.minimaxi.com/v1/token_plan/remains', auth: 'key', env: 'MINIMAX_CN_API_KEY', parse: parseMiniMaxUsage },
  zai: { host: 'api.z.ai', url: 'https://api.z.ai/api/monitor/usage/quota/limit', auth: 'key', env: 'ZAI_API_KEY', parse: parseZaiUsage },
  'zai-coding-cn': { host: 'open.bigmodel.cn', url: 'https://open.bigmodel.cn/api/monitor/usage/quota/limit', auth: 'key', env: 'ZAI_CODING_CN_API_KEY', parse: parseZaiUsage },
  'qwen-token-plan-cn': { host: 'token-plan.cn-beijing.maas.aliyuncs.com', url: 'https://modelstudio.cn-beijing.maas.aliyuncs.com/tokenplan/subscription/stats', auth: 'alibaba', parse: parseQwenTokenPlanUsage },
  siliconflow: { host: ['api.siliconflow.cn', 'api.siliconflow.com'], url: 'https://api.siliconflow.cn/v1/user/info', auth: 'key', env: 'SILICONFLOW_API_KEY', parse: parseSiliconFlowUsage },
  commandcode: { host: 'api.commandcode.ai', url: 'https://api.commandcode.ai/alpha/billing/credits', auth: 'key', env: 'COMMANDCODE_API_KEY', parse: parseCommandCodeUsage },
  tokendance: { host: 'tokendance.space', url: 'https://tokendance.space/portal/api/v1/user/balance', auth: 'key', env: 'TOKENDANCE_API_KEY', parse: parseTokenDanceUsage },
  xai: { host: 'api.x.ai', auth: 'management', parse: parseXaiUsage },
}

export function resolveProviderProfile(ctx, providerId) {
  const llm = ctx?.get?.('llm')
  const settings = ctx?.get?.('settings')
  if (!llm || typeof llm.listConfigurableProviders !== 'function' || typeof settings?.describe !== 'function') {
    return { hasDirectory: false, profile: null }
  }
  const entry = llm.listConfigurableProviders().find(item => item?.provider === providerId)
  if (!entry) return { hasDirectory: true, profile: null }
  const descriptors = settings.describe({ redactSecrets: true })
  const descriptor = Array.isArray(descriptors) ? descriptors.find(row => row?.ns === entry.settingsNs) : null
  const profile = descriptor?.value?.providers?.[providerId]
  if (profile == null ? entry.declared === false : typeof profile !== 'object') {
    return { hasDirectory: true, profile: null }
  }
  return { hasDirectory: true, profile: profile ?? {} }
}

async function resolveEnvSecret(credentials, ref, allowProcessEnv = true) {
  if (typeof ref !== 'string' || !ENV_NAME_RE.test(ref)) return null
  const hit = await credentials?.resolve?.(ref)
  const raw = hit?.value ?? (allowProcessEnv ? process.env[ref] : undefined)
  return typeof raw === 'string' && raw.trim() ? raw.trim() : null
}

async function resolveKey(credentials, profile, providerId, defaultEnv) {
  if (typeof profile?.apiKeyEnv === 'string') {
    return resolveEnvSecret(credentials, profile.apiKeyEnv, true)
  }
  const record = await credentials?.readRecord?.(`llm-pi-ai/${providerId}`)
  if (record) {
    if (record.kind !== 'api-key') return null
    const raw = record.key || (defaultEnv ? record.env?.[defaultEnv] : undefined)
    if (typeof raw === 'string' && raw.trim()) return raw.trim()
  }
  return defaultEnv ? resolveEnvSecret(credentials, defaultEnv, true) : null
}

async function resolveOfficialAuth(credentials, profile, providerId, spec) {
  if (spec.auth === 'configured-key') {
    if (profile && typeof profile.apiKeyEnv === 'string') {
      const key = await resolveEnvSecret(credentials, profile.apiKeyEnv, true)
      return key ? { state: 'ready', key, headers: {} } : { state: 'signed_out' }
    }
    const record = await credentials?.readRecord?.(`llm-pi-ai/${providerId}`)
    if (record?.kind === 'api-key') {
      const raw = record.key || record.env?.OPENCODE_API_KEY || (spec.env ? record.env?.[spec.env] : undefined)
      if (typeof raw === 'string' && raw.trim()) return { state: 'ready', key: raw.trim(), headers: {} }
    }
    if (!profile && spec.env) {
      const key = await resolveEnvSecret(credentials, spec.env, true)
      if (key) return { state: 'ready', key, headers: {} }
    }
    return { state: 'signed_out' }
  }

  if (spec.auth === 'management') {
    const key = await resolveEnvSecret(credentials, 'XAI_MANAGEMENT_API_KEY', true)
    const team = await resolveEnvSecret(credentials, 'XAI_TEAM_ID', true)
    if (!key || !team || !/^[A-Za-z0-9-]{1,80}$/.test(team)) return { state: 'signed_out' }
    return { state: 'ready', key, url: `https://management-api.x.ai/v1/billing/teams/${team}/prepaid/balance`, headers: {} }
  }

  if (spec.auth === 'alibaba') {
    const id = await resolveEnvSecret(credentials, 'ALIBABA_CLOUD_ACCESS_KEY_ID', true)
    const secret = await resolveEnvSecret(credentials, 'ALIBABA_CLOUD_ACCESS_KEY_SECRET', true)
    const token = await resolveEnvSecret(credentials, 'ALIBABA_CLOUD_SECURITY_TOKEN', true)
    if (!id || !secret || !/^[A-Za-z0-9_-]+$/.test(id)) return { state: 'signed_out' }
    return { state: 'ready', key: id, secret, token, headers: {} }
  }

  if (spec.auth === 'key' || spec.auth === 'oauth-or-key') {
    if (spec.auth === 'oauth-or-key' && !profile?.apiKeyEnv) {
      const record = await credentials?.readRecord?.(`llm-pi-ai/${providerId}`)
      const grant = record?.kind === 'grant' ? record.payload : null
      if (grant?.type === 'oauth' && typeof grant.access === 'string' && grant.access &&
          Number.isFinite(grant.expires) && grant.expires > Date.now() + 30000) {
        return { state: 'ready', key: grant.access, headers: {} }
      }
    }
    const key = await resolveKey(credentials, profile, providerId, spec.env)
    return key ? { state: 'ready', key, headers: {} } : { state: 'signed_out' }
  }

  // OAuth-only ('oauth' or 'github')
  if (profile?.apiKeyEnv) return { state: 'unavailable' }
  const record = await credentials?.readRecord?.(`llm-pi-ai/${providerId}`)
  const grant = record?.kind === 'grant' ? record.payload : null
  if (!grant || grant.type !== 'oauth') return { state: 'signed_out' }
  if (spec.auth === 'github') {
    if (grant.enterpriseUrl || typeof grant.refresh !== 'string' || !grant.refresh) return { state: 'signed_out' }
    return { state: 'ready', key: grant.refresh, headers: {} }
  }
  if (typeof grant.access !== 'string' || !grant.access || !Number.isFinite(grant.expires) || grant.expires <= Date.now() + 30000) {
    return { state: 'signed_out' }
  }
  return { state: 'ready', key: grant.access, headers: {} }
}

const OFFICIAL_CACHE_TTL_MS = 45_000
const RELAY_DISCOVERY_TTL_MS = 10 * 60_000
const relayDiscoveryCache = new Map()

function raceWithSignal(promise, signal, failure) {
  if (!signal) return promise
  if (signal.aborted) return Promise.resolve(failure('ABORTED'))
  return new Promise((resolve, reject) => {
    const onAbort = () => resolve(failure('ABORTED'))
    signal.addEventListener('abort', onAbort, { once: true })
    promise.then(
      value => {
        signal.removeEventListener('abort', onAbort)
        resolve(value)
      },
      err => {
        signal.removeEventListener('abort', onAbort)
        reject(err)
      }
    )
  })
}

function createCachedReader(ttlMs, failure, readFresh) {
  let cached = null
  let inFlight = null
  let generation = 0
  return async function read(client, signal, options) {
    if (signal?.aborted) return failure('ABORTED')
    const force = options?.force === true
    const now = Date.now()
    if (!force && cached && now - cached.at < ttlMs) {
      return cached.result
    }
    if (!force && inFlight) {
      return raceWithSignal(inFlight, signal, failure)
    }
    const gen = ++generation
    const task = Promise.resolve()
      .then(() => readFresh(client))
      .then(result => {
        if (gen === generation && result?.ok === true) {
          cached = { at: Date.now(), result }
        }
        return result
      })
      .finally(() => {
        if (inFlight === task) inFlight = null
      })
    inFlight = task
    return raceWithSignal(task, signal, failure)
  }
}

export function resolveOfficialSpec(providerId, profile) {
  if (Object.hasOwn(OFFICIAL_QUOTA_SPECS, providerId)) return OFFICIAL_QUOTA_SPECS[providerId]
  if (profile?.baseURL) {
    for (const key of [
      'opencode-go', 'stepfun', 'deepseek', 'moonshotai-cn', 'moonshotai',
      'zai-coding-cn', 'zai', 'minimax-cn', 'minimax',
      'kimi-coding', 'openrouter', 'siliconflow', 'commandcode', 'tokendance',
    ]) {
      const spec = OFFICIAL_QUOTA_SPECS[key]
      if (isOfficialHost(profile.baseURL, spec.host)) return spec
    }
  }
  return null
}

function parseRelayOrigin(baseURL) {
  if (typeof baseURL !== 'string' || !baseURL.trim()) return null
  try {
    const url = new URL(baseURL)
    if ((url.protocol !== 'https:' && url.protocol !== 'http:') || url.username || url.password) return null
    return url.origin
  } catch {
    return null
  }
}

export function createOfficialProviderAdapter(providerId, credentials, ctx, failure, request = fetch) {
  const readFresh = async () => {
    const { profile } = resolveProviderProfile(ctx, providerId)
    const spec = resolveOfficialSpec(providerId, profile)
    if (!spec) return failure('UNAVAILABLE')
    if (profile && !isOfficialHost(profile.baseURL, spec.host)) return failure('UNAVAILABLE')

    const auth = await resolveOfficialAuth(credentials, profile, providerId, spec)
    if (auth.state === 'unavailable') return failure('UNAVAILABLE')
    if (auth.state !== 'ready') return failure('SIGNED_OUT')

    const targetUrl = auth.url || spec.url
    const headers = spec.auth === 'alibaba'
      ? signAlibabaRequest({
        url: targetUrl,
        action: 'GetSubscriptionStats',
        version: '2026-02-10',
        id: auth.key,
        secret: auth.secret,
        token: auth.token,
        date: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
        nonce: randomUUID(),
      })
      : { authorization: `Bearer ${auth.key}`, accept: 'application/json', ...spec.headers, ...auth.headers }

    const response = await request(targetUrl, {
      method: 'GET',
      headers,
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    })
    if (response.status === 401 || response.status === 403) {
      await response.body?.cancel?.().catch(() => {})
      return failure('SIGNED_OUT')
    }
    if (!response.ok) {
      await response.body?.cancel?.().catch(() => {})
      return failure('UPSTREAM_FAILED')
    }

    const body = await response.json().catch(() => null)
    const nowSec = Math.floor(Date.now() / 1000)
    const parsed = spec === OFFICIAL_QUOTA_SPECS['opencode-go']
      ? spec.parse(body, Date.now())
      : spec.parse(body, nowSec)
    if (!parsed) return failure('UPSTREAM_FAILED')

    if (providerId === 'openrouter') {
      const managementKey = await resolveEnvSecret(credentials, 'OPENROUTER_MANAGEMENT_API_KEY', true)
      if (managementKey) {
        try {
          const creditsRes = await request('https://openrouter.ai/api/v1/credits', {
            method: 'GET',
            headers: { authorization: `Bearer ${managementKey}`, accept: 'application/json' },
            redirect: 'error',
            signal: AbortSignal.timeout(8000),
          })
          if (creditsRes.ok) {
            const cBody = await creditsRes.json().catch(() => null)
            const total = nonnegative(cBody?.data?.total_credits)
            const used = nonnegative(cBody?.data?.total_usage)
            if (total !== null && used !== null) {
              parsed.credits = { unlimited: false, balance: String(Math.max(0, total - used)) }
            }
          }
        } catch {
          // Key remaining balance can still be returned
        }
      }
    }

    return {
      ok: true,
      value: {
        providerId,
        windows: parsed.windows,
        credits: parsed.credits,
        balances: parsed.balances,
      },
    }
  }
  return {
    providerId,
    read: createCachedReader(OFFICIAL_CACHE_TTL_MS, failure, readFresh),
  }
}

export function createRelayProviderAdapter(providerId, credentials, ctx, failure, request = fetch) {
  const probe = async (url, key, parser) => {
    const response = await request(url, {
      method: 'GET',
      headers: { authorization: `Bearer ${key}`, accept: 'application/json' },
      redirect: 'error',
      signal: AbortSignal.timeout(6000),
    })
    if (response.status === 401 || response.status === 403) {
      await response.body?.cancel?.().catch(() => {})
      return { status: 'signed_out' }
    }
    if (!response.ok) {
      await response.body?.cancel?.().catch(() => {})
      return { status: 'miss' }
    }
    const body = await response.json().catch(() => null)
    const parsed = parser(body, Math.floor(Date.now() / 1000))
    return parsed ? { status: 'ok', parsed } : { status: 'miss' }
  }

  const readFresh = async (_client, force) => {
    const { profile } = resolveProviderProfile(ctx, providerId)
    const origin = parseRelayOrigin(profile?.baseURL)
    if (!origin || resolveOfficialSpec(providerId, profile)) return failure('UNAVAILABLE')

    const key = await resolveKey(credentials, profile, providerId, null)
    if (!key) return failure('SIGNED_OUT')

    const cachedDiscovery = relayDiscoveryCache.get(origin)
    const knownKind = !force && cachedDiscovery && Date.now() - cachedDiscovery.at < RELAY_DISCOVERY_TTL_MS
      ? cachedDiscovery.kind
      : null
    if (knownKind === 'unknown') return failure('UNAVAILABLE')

    const plans = knownKind === 'sub2api'
      ? [['sub2api', '/v1/usage', parseSub2ApiUsage]]
      : knownKind === 'new-api'
        ? [['new-api', '/api/status', parseNewApiStatus]]
        : [
            ['sub2api', '/v1/usage', parseSub2ApiUsage],
            ['new-api', '/api/status', parseNewApiStatus],
          ]

    for (const [kind, pathname, parser] of plans) {
      const outcome = await probe(new URL(pathname, origin).toString(), key, parser).catch(() => ({ status: 'error' }))
      if (outcome.status === 'signed_out') return failure('SIGNED_OUT')
      if (outcome.status === 'ok') {
        relayDiscoveryCache.set(origin, { kind, at: Date.now() })
        return {
          ok: true,
          value: {
            providerId,
            windows: outcome.parsed.windows,
            credits: outcome.parsed.credits,
            balances: outcome.parsed.balances,
          },
        }
      }
    }
    relayDiscoveryCache.set(origin, { kind: 'unknown', at: Date.now() })
    return failure('UNAVAILABLE')
  }

  const cachedReader = createCachedReader(OFFICIAL_CACHE_TTL_MS, failure, client => readFresh(client, false))
  return {
    providerId,
    read(client, signal, options) {
      if (options?.force === true) {
        return raceWithSignal(readFresh(client, true), signal, failure)
      }
      return cachedReader(client, signal, options)
    },
  }
}
