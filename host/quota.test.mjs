import assert from 'node:assert/strict'
import { dynamicOfficialLookup, officialAdapterFor, openCodeGoAdapter, parseOpenCodeGoUsage, readQuota, relayAdapterFor } from './quota.js'
import { foldUsageBuckets } from './usage.js'
import { apply as applyHub } from '../index.js'

const client = { version: '0.2.2-rc.5', locale: 'zh-CN', timezoneOffsetSeconds: 28800 }
const nowMs = Date.now()
const futureIso = new Date(nowMs + 3600_000).toISOString()
const pastIso = new Date(nowMs - 60_000).toISOString()

// 1. parseOpenCodeGoUsage extracts rolling (5h), weekly, and monthly windows
{
  const windows = parseOpenCodeGoUsage({
    usage: {
      rolling: { percent: 12.5, resetsAt: futureIso },
      weekly: { percent: '35', resetsAt: Math.floor((nowMs + 7200_000) / 1000) },
      monthly: { percent: 60.2, resetsAt: pastIso },
    },
  }, nowMs)
  assert.equal(windows.length, 3)
  assert.equal(windows[0].windowSeconds, 18000)
  assert.equal(windows[0].usedPercent, 12.5)
  assert.ok(windows[0].resetsAt > Math.floor(nowMs / 1000))
  assert.equal(windows[1].windowSeconds, 604800)
  assert.equal(windows[1].usedPercent, 35)
  assert.equal(windows[2].windowSeconds, 2592000)
  assert.match(windows[2].label, /\bmonthly\b/i)
  assert.equal(windows[2].usedPercent, 60.2)
  assert.equal(windows[2].resetsAt, null, 'Expired reset timestamp normalizes to null')
  assert.equal(parseOpenCodeGoUsage({}), null)
}

// 2. openCodeGoAdapter resolves apiKeyEnv from llm/settings + credentials and queries official endpoint
{
  const requests = []
  const credentials = {
    async resolve(envName) {
      assert.equal(envName, 'OPENCODE_GO_API_KEY')
      return { value: 'oc-secret-key' }
    },
  }
  const ctx = {
    get(name) {
      if (name === 'llm') {
        return { listConfigurableProviders: () => [{ provider: 'opencode-go', settingsNs: 'llm-pi-ai', declared: true }] }
      }
      if (name === 'settings') {
        return {
          describe: () => [{
            ns: 'llm-pi-ai',
            value: { providers: { 'opencode-go': { apiKeyEnv: 'OPENCODE_GO_API_KEY' } } },
          }],
        }
      }
      return null
    },
  }
  const mockFetch = async (url, init) => {
    requests.push({ url, init })
    return {
      ok: true,
      status: 200,
      async json() {
        return {
          usage: {
            rolling: { percent: 20, resetsAt: futureIso },
            weekly: { percent: 45, resetsAt: futureIso },
            monthly: { percent: 80, resetsAt: futureIso },
          },
        }
      },
    }
  }

  const adapters = new Map([
    ['opencode-go', { adapter: openCodeGoAdapter(credentials, ctx, mockFetch), lifetime: new AbortController() }],
  ])
  const res = await readQuota(adapters, { providerId: 'opencode-go', client }, new AbortController().signal)
  assert.equal(res.ok, true)
  assert.equal(res.value.providerId, 'opencode-go')
  assert.equal(res.value.windows.length, 3)
  assert.equal(requests[0].url, 'https://opencode.ai/zen/go/v1/usage')
  assert.equal(requests[0].init.headers.authorization, 'Bearer oc-secret-key')
  assert.equal(requests[0].init.redirect, 'error')
}

// 3. Rejects non-official custom baseURL and returns SIGNED_OUT on 401
{
  const customCtx = {
    get(name) {
      if (name === 'llm') {
        return { listConfigurableProviders: () => [{ provider: 'opencode-go', settingsNs: 'llm-pi-ai', declared: true }] }
      }
      if (name === 'settings') {
        return {
          describe: () => [{
            ns: 'llm-pi-ai',
            value: { providers: { 'opencode-go': { baseURL: 'https://proxy.example.com/v1', apiKeyEnv: 'OPENCODE_GO_API_KEY' } } },
          }],
        }
      }
      return null
    },
  }
  const resCustom = await openCodeGoAdapter({ resolve: async () => ({ value: 'k' }) }, customCtx, async () => {
    throw new Error('Must not fetch non-official baseURL')
  }).read(client, new AbortController().signal)
  assert.deepEqual(resCustom, { ok: false, error: { code: 'UNAVAILABLE', message: 'Quota unavailable.', details: {} } })

  const res401 = await openCodeGoAdapter(
    { readRecord: async () => ({ kind: 'api-key', key: 'bad-key' }) },
    null,
    async () => ({ ok: false, status: 401, body: { cancel: async () => {} } })
  ).read(client, new AbortController().signal)
  assert.deepEqual(res401, { ok: false, error: { code: 'SIGNED_OUT', message: 'Account signed out.', details: {} } })
}

// 4. MiniMax, Kimi, Z.AI, Anthropic, Qwen Token Plan, StepFun (custom ID), and Copilot adapters
{
  const okJson = body => async () => ({ ok: true, status: 200, async json() { return body } })

  // MiniMax
  const mm = await officialAdapterFor('minimax-cn', { readRecord: async () => ({ kind: 'api-key', key: 'mm-k' }) }, null, okJson({
    base_resp: { status_code: 0 },
    model_remains: [{ model_name: 'general', current_interval_total_count: 100, current_interval_usage_count: 75, end_time: nowMs + 3600_000, current_weekly_total_count: 1000, current_weekly_usage_count: 400, weekly_end_time: nowMs + 7200_000 }],
  })).read(client, new AbortController().signal)
  assert.equal(mm.ok, true)
  assert.equal(mm.value.windows.find(w => w.windowSeconds === 18000).usedPercent, 25)
  assert.equal(mm.value.windows.find(w => w.windowSeconds === 604800).usedPercent, 60)

  // Kimi Coding
  const kimi = await officialAdapterFor('kimi-coding', { readRecord: async () => ({ kind: 'api-key', key: 'km-k' }) }, null, okJson({
    usage: { limit: 100, remaining: 80, reset_at: futureIso },
    limits: [{ window: { duration: 300, timeUnit: 'MINUTE' }, detail: { limit: 50, used: 10, reset_at: futureIso } }],
  })).read(client, new AbortController().signal)
  assert.equal(kimi.ok, true)
  assert.equal(kimi.value.windows.find(w => w.windowSeconds === 604800).usedPercent, 20)
  assert.equal(kimi.value.windows.find(w => w.windowSeconds === 18000).usedPercent, 20)

  // Z.AI / GLM Coding
  const zai = await officialAdapterFor('zai-coding-cn', { readRecord: async () => ({ kind: 'api-key', key: 'zai-k' }) }, null, okJson({
    code: 200,
    data: { limits: [{ type: 'TOKENS_LIMIT', unit: 3, percentage: 18, nextResetTime: futureIso }, { type: 'TOKENS_LIMIT', unit: 6, percentage: 44, nextResetTime: futureIso }] },
  })).read(client, new AbortController().signal)
  assert.equal(zai.ok, true)
  assert.equal(zai.value.windows.find(w => w.windowSeconds === 18000).usedPercent, 18)
  assert.equal(zai.value.windows.find(w => w.windowSeconds === 604800).usedPercent, 44)

  // Anthropic OAuth
  const ant = await officialAdapterFor('anthropic', {
    readRecord: async () => ({ kind: 'grant', payload: { type: 'oauth', access: 'ant-tok', expires: nowMs + 600_000 } }),
  }, null, okJson({
    five_hour: { utilization: 15, resets_at: futureIso },
    seven_day: { utilization: 35, resets_at: futureIso },
    seven_day_sonnet: { utilization: 12, resets_at: futureIso },
  })).read(client, new AbortController().signal)
  assert.equal(ant.ok, true)
  assert.equal(ant.value.windows.length, 3)
  assert.equal(ant.value.windows[2].extra, true)

  // Qwen Token Plan (ACS3 signed GET)
  let alibabaAuthHeader = ''
  const qwen = await officialAdapterFor('qwen-token-plan-cn', {
    async resolve(ref) {
      if (ref === 'ALIBABA_CLOUD_ACCESS_KEY_ID') return { value: 'ak-id' }
      if (ref === 'ALIBABA_CLOUD_ACCESS_KEY_SECRET') return { value: 'ak-secret' }
      return null
    },
  }, null, async (_url, init) => {
    alibabaAuthHeader = init.headers.authorization
    return { ok: true, status: 200, async json() { return { Success: true, Data: { Items: [{ SeatType: 'pro', SeatCredits: 1000, SeatRemainingCredits: 750, SeatRefreshTime: futureIso }] } } } }
  }).read(client, new AbortController().signal)
  assert.equal(qwen.ok, true)
  assert.match(alibabaAuthHeader, /^ACS3-HMAC-SHA256 Credential=ak-id,/)
  assert.equal(qwen.value.windows[0].usedPercent, 25)
  assert.equal(qwen.value.windows[0].extra, true)

  // Custom StepFun ID via baseURL
  const stepCtx = {
    get(name) {
      if (name === 'llm') return { listConfigurableProviders: () => [{ provider: 'my-stepfun', settingsNs: 'llm-pi-ai', declared: true }] }
      if (name === 'settings') return { describe: () => [{ ns: 'llm-pi-ai', value: { providers: { 'my-stepfun': { baseURL: 'https://api.stepfun.com/v1', apiKeyEnv: 'SF_KEY' } } } }] }
      return null
    },
  }
  const stepRes = await officialAdapterFor('my-stepfun', { resolve: async () => ({ value: 'sf-tok' }) }, stepCtx, okJson({
    total_cash_balance: '12.34',
    total_voucher_balance: '5.00',
  })).read(client, new AbortController().signal)
  assert.equal(stepRes.ok, true)
  assert.deepEqual(stepRes.value.balances, [
    { kind: 'normal', currency: 'CNY', balance: '12.34' },
    { kind: 'bonus', currency: 'CNY', balance: '5.00' },
  ])
}

// 5. SiliconFlow, CommandCode, TokenDance, host cache+force, generic Sub2API/NewAPI relays, and dshModelHubQuotas Cordis hook
{
  const okJson = body => async () => ({ ok: true, status: 200, async json() { return body } })

  // SiliconFlow
  const sf = await officialAdapterFor('siliconflow', {
    readRecord: async () => ({ kind: 'api-key', key: 'sf-k' }),
  }, null, okJson({ data: { totalBalance: '18.50', balance: '8.50' } })).read(client, new AbortController().signal)
  assert.equal(sf.ok, true)
  assert.deepEqual(sf.value.balances, [{ kind: 'normal', currency: 'CNY', balance: '18.50' }])

  // CommandCode
  const cc = await officialAdapterFor('commandcode', {
    readRecord: async () => ({ kind: 'api-key', key: 'user_cc' }),
  }, null, okJson({
    windowLimits: {
      fiveHour: { used: 3, cap: 10, resetAt: nowMs + 3600_000 },
      weekly: { used: 25, cap: 100, resetAt: nowMs + 86400_000 },
    },
    credits: { monthlyCredits: '12.5' },
  })).read(client, new AbortController().signal)
  assert.equal(cc.ok, true)
  assert.equal(cc.value.windows.find(w => w.windowSeconds === 18000).usedPercent, 30)
  assert.equal(cc.value.windows.find(w => w.windowSeconds === 604800).usedPercent, 25)
  assert.deepEqual(cc.value.credits, { unlimited: false, balance: '12.5' })

  // TokenDance (micro-yuan -> CNY)
  const td = await officialAdapterFor('tokendance', {
    readRecord: async () => ({ kind: 'api-key', key: 'td-k' }),
  }, null, okJson({ balance: { balance: 2_500_000 } })).read(client, new AbortController().signal)
  assert.equal(td.ok, true)
  assert.deepEqual(td.value.balances, [{ kind: 'normal', currency: 'CNY', balance: '2.5' }])

  // Host 45s cache + in-flight deduplication + force refresh
  let fetchCount = 0
  const cachedAdapter = officialAdapterFor('opencode-go', {
    readRecord: async () => ({ kind: 'api-key', key: 'oc-k' }),
  }, null, async () => {
    fetchCount += 1
    await new Promise(r => setTimeout(r, 15))
    return {
      ok: true,
      status: 200,
      async json() { return { usage: { rolling: { percent: 10 + fetchCount, resetsAt: futureIso } } } },
    }
  })
  const [r1, r2] = await Promise.all([
    cachedAdapter.read(client, new AbortController().signal),
    cachedAdapter.read(client, new AbortController().signal),
  ])
  assert.equal(fetchCount, 1, 'Concurrent calls must share one upstream fetch')
  assert.equal(r1.ok, true)
  assert.equal(r2.value.windows[0].usedPercent, 11)
  const r3 = await cachedAdapter.read(client, new AbortController().signal)
  assert.equal(fetchCount, 1, 'Second read within TTL must hit host cache')
  assert.equal(r3.value.windows[0].usedPercent, 11)
  const r4 = await cachedAdapter.read(client, new AbortController().signal, { force: true })
  assert.equal(fetchCount, 2, 'force: true must bypass host cache')
  assert.equal(r4.value.windows[0].usedPercent, 12)

  // Dynamic official baseURL match + Sub2API & New API generic relay fallback
  const makeMultiCtx = providers => ({
    get(name) {
      if (name === 'llm') {
        return {
          listConfigurableProviders: () => Object.keys(providers).map(provider => ({
            provider, settingsNs: 'llm-pi-ai', declared: true,
          })),
        }
      }
      if (name === 'settings') {
        return { describe: () => [{ ns: 'llm-pi-ai', value: { providers } }] }
      }
      return null
    },
  })
  const relayUrls = []
  const relayAdapter = relayAdapterFor('my-sub2', {
    resolve: async ref => (ref === 'SUB2_KEY' ? { value: 's2-secret' } : null),
  }, makeMultiCtx({
    'my-sub2': { baseURL: 'https://sub2.example.com/v1', apiKeyEnv: 'SUB2_KEY' },
  }), async url => {
    relayUrls.push(url)
    return {
      ok: true,
      status: 200,
      async json() { return { balance: 48.2, total_quota: 200, used_quota: 50 } },
    }
  })
  const subRes = await relayAdapter.read(client, new AbortController().signal)
  assert.equal(subRes.ok, true)
  assert.equal(relayUrls[0], 'https://sub2.example.com/v1/usage')
  assert.deepEqual(subRes.value.credits, { unlimited: false, balance: '48.2' })
  assert.equal(subRes.value.windows[0].usedPercent, 25)

  const newApiAdapter = relayAdapterFor('my-newapi', {
    resolve: async ref => (ref === 'NA_KEY' ? { value: 'na-secret' } : null),
  }, makeMultiCtx({
    'my-newapi': { baseURL: 'https://relay-na.example.com/v1', apiKeyEnv: 'NA_KEY' },
  }), async url => {
    if (url.endsWith('/v1/usage')) return { ok: false, status: 404, body: { cancel: async () => {} } }
    return {
      ok: true,
      status: 200,
      async json() { return { data: { used_quota: 30, total_quota: 100 } } },
    }
  })
  const naRes = await newApiAdapter.read(client, new AbortController().signal)
  assert.equal(naRes.ok, true)
  assert.equal(naRes.value.windows[0].usedPercent, 30)

  const dynLookup = dynamicOfficialLookup(
    { resolve: async () => ({ value: 'dyn-k' }) },
    makeMultiCtx({ 'custom-mm': { baseURL: 'https://api.minimax.io/v1', apiKeyEnv: 'MM_K' } }),
    new AbortController(),
    okJson({ base_resp: { status_code: 0 }, model_remains: [{ model_name: 'general', current_interval_total_count: 10, current_interval_usage_count: 8, end_time: nowMs + 3600_000 }] })
  )
  const dynEntry = dynLookup('custom-mm')
  assert.ok(dynEntry, 'dynamicOfficialLookup must match MiniMax official API host')
  const dynRead = await readQuota(new Map(), { providerId: 'custom-mm', force: true, client }, new AbortController().signal, dynLookup)
  assert.equal(dynRead.ok, true)
  assert.equal(dynRead.value.windows[0].usedPercent, 20)

  // dshModelHubQuotas Cordis service hook & /api/dsh-model-hub/usage route in index.js
  let providedExt = null
  const routeHandlers = new Map()
  const nowUtc = Date.now()
  const tzOffsetSec = 8 * 3600
  const localToday = new Date(nowUtc + tzOffsetSec * 1000)
  const todayHourMs = Date.UTC(localToday.getUTCFullYear(), localToday.getUTCMonth(), localToday.getUTCDate(), 9, 15, 0) - tzOffsetSec * 1000
  const yesterdayMs = todayHourMs - 86400_000
  applyHub({
    provide(name, svc) { if (name === 'dshModelHubQuotas') providedExt = svc },
    inject() {},
    effect(fn) { return fn() },
    get(svc) {
      if (svc === 'llm') {
        return {
          listModels: async p => (p === 'deepseek-account'
            ? [{ id: 'deepseek-flash', cost: { input: 1, output: 2, cacheRead: 0.1, cacheWrite: 0 } }]
            : []),
        }
      }
      if (svc === 'sessionPersistence') {
        return {
          list: async () => [{ header: { id: 'sess-1' }, revision: 'r1' }],
          open: async () => ({
            inheritedEventCount: 1,
            async read() {
              return {
                events: [
                  { seq: 0, type: 'assistant/message', time: yesterdayMs, data: { message: { source: { provider: 'deepseek-account', model: 'deepseek-flash' } }, usage: { inputTokens: 9999, outputTokens: 0 } } },
                  { seq: 1, type: 'assistant/message', time: yesterdayMs, data: { message: { source: { provider: 'deepseek-account', model: 'deepseek-flash' } }, usage: { inputTokens: 1000, outputTokens: 500, cacheReadTokens: 0, cacheWriteTokens: 0 } } },
                  { seq: 2, type: 'assistant/message', time: todayHourMs, data: { message: { source: { provider: 'deepseek-account', model: 'deepseek-flash' } }, usage: { inputTokens: 2000, outputTokens: 1000, cacheReadTokens: 500, cacheWriteTokens: 0 } } },
                ],
              }
            },
          }),
        }
      }
      return null
    },
    connection: {
      fetch: {
        register(def) { routeHandlers.set(def.path, def.fetch); return () => routeHandlers.delete(def.path) },
      },
    },
  })
  const routeHandler = routeHandlers.get('/api/dsh-model-hub/quota')
  const usageHandler = routeHandlers.get('/api/dsh-model-hub/usage')
  assert.ok(providedExt && typeof providedExt.register === 'function')
  assert.ok(typeof routeHandler === 'function' && typeof usageHandler === 'function')
  const unregister = providedExt.register({
    providerId: 'ext-plugin-ai',
    async read() {
      return {
        ok: true,
        value: { providerId: 'ext-plugin-ai', windows: [], credits: { unlimited: false, balance: '99.5' }, balances: [] },
      }
    },
  })
  const rpcReq = payload => new Request('http://127.0.0.1/api/dsh-model-hub/quota', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ type: 'client-request', method: 'dsh-model-hub/quota', rpcId: '1', payload }),
  })
  const extResp = await (await routeHandler(rpcReq({ providerId: 'ext-plugin-ai', force: false, client }))).json()
  assert.equal(extResp.result.ok, true)
  assert.deepEqual(extResp.result.value.credits, { unlimited: false, balance: '99.5' })
  unregister()
  const afterUnreg = await (await routeHandler(rpcReq({ providerId: 'ext-plugin-ai', client }))).json()
  assert.equal(afterUnreg.result.ok, false)
  assert.equal(afterUnreg.result.error.code, 'UNAVAILABLE')

  const usageResp = await (await usageHandler(new Request('http://127.0.0.1/api/dsh-model-hub/usage', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ type: 'client-request', method: 'dsh-model-hub/usage', rpcId: 'u1', payload: { providerId: 'deepseek-account', timezoneOffsetSeconds: tzOffsetSec } }),
  }))).json()
  assert.equal(usageResp.result.ok, true)
  assert.equal(usageResp.result.value.days.length, 30)
  assert.equal(usageResp.result.value.hours.length, 24)
  assert.equal(usageResp.result.value.hasAnyUsage, true)
  assert.equal(usageResp.result.value.total30dTokens, 5000, 'Must fold 30d tokens while skipping inherited seq < 1')
  assert.equal(usageResp.result.value.total7dTokens, 5000, 'Must fold 7d tokens while skipping inherited seq < 1')
  assert.equal(usageResp.result.value.totalTodayTokens, 3500)
  assert.equal(usageResp.result.value.hours[9].tokens, 3500)
  const foldedEmpty = foldUsageBuckets([], 'other-provider', tzOffsetSec, nowUtc)
  assert.equal(foldedEmpty.hasAnyUsage, false)
  assert.equal(foldedEmpty.days.length, 30)
  assert.equal(foldedEmpty.hours.length, 24)
}

console.log('host/quota.test.mjs: all assertions passed')
