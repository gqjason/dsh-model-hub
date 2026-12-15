import {
  OFFICIAL_QUOTA_SPECS,
  createOfficialProviderAdapter,
  createRelayProviderAdapter,
  parseOpenCodeGoUsage as parseOfficialOpenCodeGoUsage,
  resolveOfficialSpec,
  resolveProviderProfile,
} from './official-quotas.js'

/**
 * @typedef {{version:string, locale:string, timezoneOffsetSeconds:number}} Client
 * @typedef {{label:string, usedPercent:number, windowSeconds:number, resetsAt:number|null, extra?:boolean}} WindowUsage
 * @typedef {{kind:'normal'|'bonus', currency:string, balance:string}} Balance
 * @typedef {{providerId:string, windows:WindowUsage[], credits:null|{balance:string|null, unlimited:boolean}, balances:Balance[]}} Quota
 * @typedef {{ok:true,value:Quota}|{ok:false,error:{code:keyof typeof messages,message:string,details:object}}} Result
 * @typedef {{providerId:string, read(client:Client, signal:AbortSignal, options?:{force?:boolean}):Promise<Result>}} QuotaAdapter
 */
const messages = {
  INVALID_INPUT: 'Invalid quota request.',
  UNAVAILABLE: 'Quota unavailable.',
  SIGNED_OUT: 'Account signed out.',
  UPSTREAM_FAILED: 'Could not read quota.',
  ABORTED: 'Quota request cancelled.',
}

export function failure(code) {
  return { ok: false, error: { code, message: messages[code], details: {} } }
}

const field = value => typeof value === 'string' && value.trim() && !/[\x00-\x1f\x7f]/.test(value)

export async function readQuota(adapters, payload, signal, fallbackLookup) {
  const { providerId, client, force } = payload ?? {}
  if (!field(providerId) || !field(client?.version) || !field(client.locale) ||
      !Number.isSafeInteger(client.timezoneOffsetSeconds) ||
      (force !== undefined && typeof force !== 'boolean') ||
      Object.keys(payload).some(k => k !== 'providerId' && k !== 'client' && k !== 'force') ||
      Object.keys(client).length !== 3) {
    return failure('INVALID_INPUT')
  }
  const entry = adapters.get(providerId) ?? fallbackLookup?.(providerId)
  if (!entry) return failure('UNAVAILABLE')
  const active = AbortSignal.any([signal, entry.lifetime.signal])
  try {
    if (active.aborted) return failure('ABORTED')
    const result = await entry.adapter.read(client, active, { force: force === true })
    return active.aborted ? failure('ABORTED') : result
  } catch {
    return failure(active.aborted ? 'ABORTED' : 'UPSTREAM_FAILED')
  }
}

function wallets(list, kind) {
  if (!Array.isArray(list)) throw new Error('Invalid wallet list')
  return list.map(({ currency, balance }) => {
    if (!['CNY', 'USD'].includes(currency) || typeof balance !== 'string' ||
        !/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(balance)) {
      throw new Error('Invalid wallet')
    }
    return { kind, currency, balance }
  })
}

/** @returns {QuotaAdapter} */
export function deepSeekAdapter(account) {
  const providerId = 'deepseek-account'
  return {
    providerId,
    async read(client, signal) {
      if (signal.aborted) return failure('ABORTED')
      // getBalance owns cancellation on credential changes. Do not publish late results.
      const response = await account.getBalance(client)
      if (signal.aborted) return failure('ABORTED')
      if (response === null) return failure('SIGNED_OUT')
      if (response?.status !== 'ready') return failure('UPSTREAM_FAILED')
      const balances = [...wallets(response.value, 'normal'), ...wallets(response.bonusWallets, 'bonus')]
      return { ok: true, value: { providerId, windows: [], credits: null, balances } }
    },
  }
}

export const OFFICIAL_PROVIDER_IDS = Object.freeze(Object.keys(OFFICIAL_QUOTA_SPECS))

export function parseOpenCodeGoUsage(body, nowMs = Date.now()) {
  const parsed = parseOfficialOpenCodeGoUsage(body, nowMs)
  return parsed ? parsed.windows : null
}

/** @returns {QuotaAdapter} */
export function openCodeGoAdapter(credentials, ctx, request = fetch) {
  return createOfficialProviderAdapter('opencode-go', credentials, ctx, failure, request)
}

export function officialAdapterFor(providerId, credentials, ctx, request = fetch) {
  return createOfficialProviderAdapter(providerId, credentials, ctx, failure, request)
}

export function dynamicOfficialLookup(credentials, ctx, lifetime, request = fetch) {
  const dynamicAdapters = new Map()
  return providerId => {
    const { profile } = resolveProviderProfile(ctx, providerId)
    if (!profile) return null
    const spec = resolveOfficialSpec(providerId, profile)
    const kind = spec ? 'official' : (profile.baseURL ? 'relay' : null)
    if (!kind) return null
    const existing = dynamicAdapters.get(providerId)
    if (existing && existing.kind === kind) return existing.entry
    const adapter = kind === 'official'
      ? createOfficialProviderAdapter(providerId, credentials, ctx, failure, request)
      : createRelayProviderAdapter(providerId, credentials, ctx, failure, request)
    const entry = { adapter, lifetime }
    dynamicAdapters.set(providerId, { kind, entry })
    return entry
  }
}

export function relayAdapterFor(providerId, credentials, ctx, request = fetch) {
  return createRelayProviderAdapter(providerId, credentials, ctx, failure, request)
}
