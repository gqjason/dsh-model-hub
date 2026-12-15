import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const clientPath = path.resolve(__dirname, '../client.js')
const source = fs.readFileSync(clientPath, 'utf8')

function loadClientModule() {
  let loaded = null
  const requiredIds = []
  const fakeReact = {
    Fragment: Symbol('Fragment'),
    createElement(type, props, ...children) {
      return { type, props: props ?? {}, children }
    },
    useSyncExternalStore(subscribe, getSnapshot) {
      return getSnapshot()
    },
    useState(init) {
      return [typeof init === 'function' ? init() : init, () => {}]
    },
    useRef(init) {
      return { current: init }
    },
    useEffect() {},
    useCallback(fn) {
      return fn
    },
    useId() {
      return 'dmh-test-id'
    },
  }

  const headChildren = []
  const fakeDocument = {
    documentElement: { lang: 'zh-CN' },
    head: {
      append(node) {
        headChildren.push(node)
      },
    },
    body: {
      append() {
        throw new Error('Must not append to document.body')
      },
      appendChild() {
        throw new Error('Must not appendChild to document.body')
      },
    },
    createElement(tag) {
      return {
        tagName: tag.toUpperCase(),
        dataset: {},
        textContent: '',
        remove() {
          const idx = headChildren.indexOf(this)
          if (idx >= 0) headChildren.splice(idx, 1)
        },
      }
    },
  }

  const sandbox = {
    window: {
      __ModuleLoader__: {
        load(entry) {
          loaded = entry
        },
      },
    },
    document: fakeDocument,
    AbortController,
    setTimeout,
    clearTimeout,
    Date,
    Number,
    String,
    Array,
    Map,
    Set,
    Math,
    Promise,
    Object,
    RegExp,
    Error,
  }

  vm.runInNewContext(source, sandbox, { filename: clientPath })
  assert.ok(loaded, 'client.js must call window.__ModuleLoader__.load')
  assert.equal(loaded.id, 'dsh-model-hub')

  const mod = loaded.factory(id => {
    requiredIds.push(id)
    if (id === 'react') return fakeReact
    throw new Error(`Unexpected require(${id})`)
  })

  // Factory must have zero side effects before apply(ctx)
  assert.equal(headChildren.length, 0)
  assert.deepEqual(JSON.parse(JSON.stringify(requiredIds)), ['react'])

  return { mod, headChildren, fakeDocument }
}

const { mod, headChildren } = loadClientModule()
const {
  NS,
  SLOT_NAME,
  SLOT_PRIORITY,
  EFFORT_STOPS,
  CSS_TEXT,
  dictionaries,
  extractQuotaView,
  formatDecimalTwoPlaces,
  extraEffortTone,
  normalizeCodexUsage,
  normalizeAgyStatus,
  normalizeWorkBuddyStatus,
  normalizeChannelPackQuota,
  resolveQuotaStateForModel,
  hasQuotaSource,
  resolveCandidateEffort,
  findDraftSelection,
  snapEffortFromRatio,
  nextSupportedStop,
  createHubSeat,
} = mod.__internals

// 1. Package/Slot contract & CSS hygiene
assert.equal(NS, 'modelHub')
assert.equal(SLOT_NAME, 'conversation.input.model')
assert.equal(SLOT_PRIORITY, -10)
assert.deepEqual([...mod.inject], ['slots', 'locale', 'sessions', 'modelDirectories', 'connection', 'remote'])
assert.ok(!/require\s*\(\s*['"]@deepseek-ai\//.test(source), 'Must not require any @deepseek-ai package')
assert.ok(!/document\.body/.test(source), 'Must not access or append to document.body')
assert.ok(!/#[0-9a-fA-F]{3,8}\b/.test(CSS_TEXT), 'CSS must not contain raw hex colors')
assert.ok(!/\brgba?\s*\(/.test(CSS_TEXT), 'CSS must not contain raw rgb/rgba colors')

const cssVars = [...CSS_TEXT.matchAll(/var\((--[^,)\s]+)/g)].map(m => m[1])
assert.ok(cssVars.length > 0)
for (const token of cssVars) {
  assert.ok(
    token.startsWith('--dsw-alias-') || token.startsWith('--dmh-'),
    `Disallowed CSS variable token: ${token}`
  )
}
const cssClasses = [...CSS_TEXT.matchAll(/\.([a-zA-Z_-][a-zA-Z0-9_-]*)/g)].map(m => m[1])
for (const cls of cssClasses) {
  assert.ok(cls.startsWith('dmh-'), `Unprefixed CSS class: ${cls}`)
}

// 2. apply(ctx) registration & effect cleanup
{
  const effects = []
  const slotRegistrations = []
  const remoteOffs = []
  let localeUnregistered = false
  let slotDisposed = false
  let resetOff = false

  const fakeDir = { store: { subscribe: () => () => {}, getSnapshot: () => ({ groups: [], failures: [], current: null, status: 'ready', pending: null, error: null }) }, load: async () => {}, select: async () => ({ ok: true }) }
  const ctx = {
    effect(fn) {
      const cleanup = fn()
      if (typeof cleanup === 'function') effects.push(cleanup)
      return cleanup
    },
    on(event, handler) {
      assert.equal(event, 'connection/reset')
      return () => { resetOff = true }
    },
    locale: {
      register(ns, dicts) {
        assert.equal(ns, 'modelHub')
        assert.ok(dicts.zh && dicts.en)
        return () => { localeUnregistered = true }
      },
      bind(ns) {
        return key => dictionaries.zh[key] ?? key
      },
      getSnapshot() {
        return { active: 'zh-CN' }
      },
    },
    slots: {
      inject(slot, factory) {
        assert.equal(slot, 'conversation.input.model')
        const dispose = factory()
        effects.push(dispose)
        return dispose
      },
      register(opts, component) {
        slotRegistrations.push({ opts, component })
        return () => { slotDisposed = true }
      },
    },
    sessions: {
      subagentAddress(sessionId) {
        return sessionId === 'sub-1' ? 'agent://sub' : undefined
      },
    },
    modelDirectories: {
      directoryFor(sessionId) {
        return { sessionId, ...fakeDir }
      },
    },
    connection: { rpc: { call: async () => ({ ok: false, error: { code: 'UNAVAILABLE', message: 'x', details: {} } }) } },
    remote: {
      $on(event) {
        remoteOffs.push(event)
        return () => {}
      },
    },
  }

  mod.apply(ctx)
  assert.equal(headChildren.length, 1)
  assert.equal(slotRegistrations.length, 1)
  assert.equal(slotRegistrations[0].opts.priority, -10)
  assert.equal(slotRegistrations[0].opts.locale, 'modelHub')

  const mainInjected = slotRegistrations[0].opts.inject('main-1')
  assert.equal(mainInjected.sid, 'main-1')
  assert.ok(mainInjected.dir)

  const subInjected = slotRegistrations[0].opts.inject('sub-1')
  assert.equal(subInjected.sid, 'sub-1')
  assert.equal(subInjected.dir, null)

  for (const cleanup of effects) cleanup()
  assert.equal(headChildren.length, 0)
  assert.equal(localeUnregistered, true)
  assert.equal(slotDisposed, true)
  assert.equal(resetOff, true)
}

// 3. Quota extraction & anti-fabrication
{
  const futureSec = Math.floor(Date.now() / 1000) + 3600
  const pastSec = Math.floor(Date.now() / 1000) - 60

  assert.equal(hasQuotaSource('deepseek-account'), true)
  assert.equal(hasQuotaSource('openai-codex'), true)
  assert.equal(hasQuotaSource('opencode-go'), true)
  assert.equal(hasQuotaSource('agy-link'), true)
  assert.equal(hasQuotaSource('antigravity'), true)
  assert.equal(hasQuotaSource('unknown-provider'), false)

  const agyFutureIso = new Date((futureSec) * 1000).toISOString()
  const agyQuota = normalizeAgyStatus({
    authMode: 'google_pool',
    pool: {
      resolvedActiveAccountIds: { google: 'acc-g', anthropic: 'acc-c' },
      accounts: [
        {
          id: 'acc-g',
          alias: 'Primary',
          enabled: true,
          aiCreditsBalance: 120.5,
          quotas: {
            google: {
              remainingFraction: 0.75,
              resetTime: agyFutureIso,
              weeklyFraction: 0.4,
              weeklyResetTime: '1970-01-01T00:00:00Z',
              description: 'Gemini & Argon shared group',
            },
          },
        },
        {
          id: 'acc-c',
          alias: 'ClaudeAcct',
          enabled: true,
          quotas: {
            anthropic: {
              remainingFraction: 0.9,
              resetTime: agyFutureIso,
            },
          },
        },
      ],
    },
  })
  assert.ok(agyQuota)
  assert.equal(agyQuota.providerId, 'antigravity')
  const agyGoogleView = extractQuotaView(agyQuota, 'antigravity')
  assert.equal(agyGoogleView.fiveHour?.usedPercent, 25)
  assert.equal(agyGoogleView.fiveHour?.resetsAt, futureSec)
  assert.equal(agyGoogleView.weekly?.usedPercent, 60)
  assert.equal(agyGoogleView.weekly?.resetsAt, null, 'Epoch-0 sentinel resetTime must normalize to null')
  assert.equal(agyGoogleView.credits?.balance, '120.5')

  const agyClaudeState = resolveQuotaStateForModel(
    { providerId: 'antigravity', loading: false, data: agyQuota, errorCode: null },
    'claude-sonnet-4-6'
  )
  const agyClaudeView = extractQuotaView(agyClaudeState.data, 'antigravity')
  assert.equal(agyClaudeView.fiveHour?.usedPercent, 10)
  assert.equal(agyClaudeState.data.familyLabel, 'Claude')
  assert.equal(agyClaudeState.data.accountLabel, 'ClaudeAcct')

  const agyArgonState = resolveQuotaStateForModel(
    { providerId: 'antigravity', loading: false, data: agyQuota, errorCode: null },
    'gemini-4-argon-pro'
  )
  assert.equal(extractQuotaView(agyArgonState.data, 'antigravity').fiveHour?.usedPercent, 25)
  assert.equal(normalizeAgyStatus({ authMode: 'gemini_api_key', pool: { accounts: [] } }), null)

  for (const id of [
    'workbuddy', 'workbuddy-global', 'workbuddy-ai', 'llm-trae', 'llm-qoder', 'llm-qodercn',
    'llm-zcode', 'llm-minimax', 'llm-lobsterai', 'llm-cline', 'llm-loomy',
    'llm-raccoon', 'llm-gemini', 'anthropic', 'kimi-coding', 'minimax',
    'minimax-cn', 'zai-coding-cn', 'github-copilot', 'qwen-token-plan-cn',
  ]) {
    assert.equal(hasQuotaSource(id), true, `Expected quota source for ${id}`)
  }

  const wbGlobalQuota = normalizeWorkBuddyStatus({
    variants: {
      'workbuddy-global': {
        auth: { state: 'signed-in', nickname: 'WB-Global' },
        credits: {
          plan: 'Pro',
          accounts: [{ packageName: 'Monthly Credits', remain: 240, size: 300 }],
        },
      },
    },
  }, 'workbuddy-global')
  assert.ok(wbGlobalQuota)
  assert.equal(wbGlobalQuota.accountLabel, 'WB-Global')
  assert.equal(extractQuotaView(wbGlobalQuota, 'workbuddy-global').credits?.balance, '240')

  const wbQuota = normalizeWorkBuddyStatus({
    variants: {
      workbuddy: {
        auth: { state: 'signed-in' },
        accounts: [{ active: true, nickname: 'WB-CN' }],
        credits: {
          total: 647.99,
          plan: 'Pro',
          accounts: [
            { packageName: '套餐基础积分', remain: 450, size: 500 },
            { packageName: '平台奖励积分', remain: 197.99, size: 200 },
          ],
        },
      },
    },
  }, 'workbuddy')
  assert.ok(wbQuota)
  assert.equal(wbQuota.familyLabel, 'Pro')
  assert.equal(wbQuota.accountLabel, 'WB-CN')
  const wbView = extractQuotaView(wbQuota, 'workbuddy')
  assert.equal(wbView.credits?.balance, '647.99')
  assert.equal(wbView.extraWindows.length, 2)
  assert.equal(wbView.extraWindows[0].usedPercent, 10)

  const zcodeQuota = normalizeChannelPackQuota(
    'llm-zcode',
    'zcode',
    { ok: true, value: { accounts: [{ id: 'z1', nickname: 'ZAcc', enabled: true, active: true }] } },
    {
      ok: true,
      value: {
        accounts: [{
          accountId: 'z1',
          nickname: 'ZAcc',
          balance: {
            total: 4000,
            packages: [{ name: 'GLM-5.3', unit: 'token', remaining: 3000, total: 4000, expiredTime: agyFutureIso }],
          },
        }],
      },
    }
  )
  assert.ok(zcodeQuota)
  const zcodeView = extractQuotaView(zcodeQuota, 'llm-zcode')
  assert.equal(zcodeView.credits, null, 'Token unit must render as progress bar instead of raw credits')
  assert.equal(zcodeView.extraWindows.length, 1)
  assert.equal(zcodeView.extraWindows[0].label, 'GLM-5.3')
  assert.equal(zcodeView.extraWindows[0].usedPercent, 25)

  const qoderQuota = normalizeChannelPackQuota(
    'llm-qoder',
    'qoder',
    { ok: true, value: { accounts: [{ id: 'q1', nickname: 'QAcc', enabled: true }] } },
    {
      ok: true,
      value: {
        accounts: [{
          accountId: 'q1',
          nickname: 'QAcc',
          balance: {
            total: 85,
            packages: [{ name: '套餐额度', unit: 'credits', remaining: 85, total: 100 }],
          },
        }],
      },
    }
  )
  const qoderView = extractQuotaView(qoderQuota, 'llm-qoder')
  assert.equal(qoderView.credits?.balance, '85')
  assert.equal(qoderView.extraWindows[0].usedPercent, 15)

  const clineQuota = normalizeChannelPackQuota(
    'llm-cline',
    'cline',
    { ok: true, value: { accounts: [{ id: 'c1', nickname: 'CAcc', enabled: true }] } },
    {
      ok: true,
      value: {
        accounts: [{
          accountId: 'c1',
          balance: { total: 4.5, packages: [{ name: 'Cline 余额', unit: 'USD', remaining: 4.5, total: 4.5 }] },
        }],
      },
    },
    { ok: true, value: { accounts: [{ accountId: 'c1', ok: true, windows: [{ type: '5h', percentUsed: 30, resetsAt: agyFutureIso }] }] } }
  )
  const clineView = extractQuotaView(clineQuota, 'llm-cline')
  assert.equal(clineView.balances[0].currency, 'USD')
  assert.equal(clineView.balances[0].balance, '4.5')
  assert.equal(clineView.extraWindows.some(w => w.label === '5h' && w.usedPercent === 30), true)

  const codexQuota = normalizeCodexUsage({
    rateLimits: [
      { id: 'code_review', windows: [{ usedPercent: 88, windowSeconds: 18000, resetsAt: futureSec }] },
      {
        id: 'codex',
        name: 'Codex',
        windows: [
          { usedPercent: 0, windowSeconds: 18000, resetsAt: futureSec },
          { usedPercent: 42.5, windowSeconds: 604800, resetsAt: futureSec },
          { usedPercent: 15, windowSeconds: 2592000, resetsAt: futureSec }, // not explicitly labeled monthly
        ],
      },
    ],
    credits: { unlimited: false, balance: '19.50' },
  })
  const view = extractQuotaView(codexQuota, 'openai-codex')
  const plain = v => JSON.parse(JSON.stringify(v))
  assert.equal(view.fiveHour?.usedPercent, 0)
  assert.equal(view.weekly?.usedPercent, 42.5)
  assert.equal(view.monthly, null, 'Must not guess 30d window as monthly without explicit monthly label')
  assert.deepEqual(plain(view.credits), { unlimited: false, balance: '19.50' })
  assert.deepEqual(plain(view.balances), [])

  // Expired window must be rejected
  const expiredView = extractQuotaView({
    providerId: 'openai-codex',
    windows: [{ label: 'Codex', usedPercent: 12, windowSeconds: 18000, resetsAt: pastSec }],
    credits: null,
    balances: [],
  }, 'openai-codex')
  assert.equal(expiredView.fiveHour, null)

  // Mismatched providerId must be discarded
  const mismatchView = extractQuotaView({
    providerId: 'deepseek-account',
    windows: [],
    credits: null,
    balances: [{ kind: 'normal', currency: 'CNY', balance: '10.00' }],
  }, 'openai-codex')
  assert.deepEqual(plain(mismatchView.balances), [])

  // Explicit monthly label with valid duration is accepted
  const monthlyView = extractQuotaView({
    providerId: 'openai-codex',
    windows: [{ label: 'Monthly usage', usedPercent: 55, windowSeconds: 2592000, resetsAt: futureSec }],
    credits: { unlimited: true, balance: null },
    balances: [],
  }, 'openai-codex')
  assert.equal(monthlyView.monthly?.usedPercent, 55)
  assert.deepEqual(plain(monthlyView.credits), { unlimited: true, balance: null })

  // Two-decimal balance formatter preserves raw decimal strings internally and never turns missing values into 0.00
  assert.equal(formatDecimalTwoPlaces('105.28'), '105.28')
  assert.equal(formatDecimalTwoPlaces('105'), '105.00')
  assert.equal(formatDecimalTwoPlaces('105.2'), '105.20')
  assert.equal(formatDecimalTwoPlaces('105.284'), '105.28')
  assert.equal(formatDecimalTwoPlaces('105.285'), '105.29')
  assert.equal(formatDecimalTwoPlaces('9999999999999999.995'), '10000000000000000.00')
  assert.equal(formatDecimalTwoPlaces('-0.004'), '0.00')
  assert.equal(formatDecimalTwoPlaces('1e2'), '100.00')
  assert.equal(formatDecimalTwoPlaces(''), null)
  assert.equal(formatDecimalTwoPlaces('bad'), null)
  assert.equal(formatDecimalTwoPlaces(null), null)

  const dsBalances = extractQuotaView({
    providerId: 'deepseek-account',
    windows: [],
    credits: null,
    balances: [
      { kind: 'normal', currency: 'CNY', balance: '105.2' },
      { kind: 'bonus', currency: 'USD', balance: '3.456' },
      { kind: 'normal', currency: 'CNY', balance: 'invalid' },
    ],
  }, 'deepseek-account')
  assert.equal(dsBalances.balances.length, 2)
  assert.equal(dsBalances.balances[0].balance, '105.2', 'Raw balance string must remain untouched')
  assert.equal(dsBalances.balances[1].balance, '3.456', 'Raw bonus string must remain untouched')
}

// QuotaPanel alone: missing fields must not generate rows, but real zeroes must.
{
  const { QuotaPanel, hasQuotaData } = mod.__internals
  const providerId = 'openai-codex'
  const state = data => ({ providerId, data: { providerId, ...data }, loading: false })
  let refreshes = 0
  const render = quotaState => QuotaPanel({
    providerId, providerName: 'Codex', quotaState, locale: 'zh-CN',
    t: key => dictionaries.zh[key], onRefresh: () => { refreshes++ },
  })
  const nodes = node => !node || typeof node !== 'object' ? []
    : Array.isArray(node) ? node.flatMap(nodes) : [node, ...node.children.flatMap(nodes)]
  const byClass = (tree, name) => nodes(tree).filter(n => n.props.className === name)
  for (const missing of [undefined, { providerId, data: null, loading: true }, state({}),
    state({ providerId: 'other', credits: { balance: '5' } }),
    state({ windows: [{ usedPercent: 15, windowSeconds: 18000, resetsAt: 1 }], credits: { balance: 'invalid' } })]) {
    assert.equal(hasQuotaData(missing), false)
    assert.equal(render(missing), null)
  }
  const partial = state({ windows: [{ usedPercent: 42.5, windowSeconds: 604800 }] })
  assert.equal(hasQuotaData(partial), true)
  const panel = render(partial)
  assert.equal(byClass(panel, 'dmh-quota-row').length, 1)
  assert.equal(byClass(panel, 'dmh-quota-title')[0].children[0], dictionaries.zh.quotaTitle)
  nodes(panel).find(n => n.type === 'button').props.onClick()
  assert.equal(refreshes, 1)
  for (const [used, remaining] of [[0, 100], [42.5, 57.5], [75, 25], [90, 10], [100, 0]]) {
    const data = state({ windows: [{ usedPercent: used, windowSeconds: 18000 }] })
    const tree = render(data)
    const bar = byClass(tree, 'dmh-quota-bar')[0]
    const fill = byClass(tree, 'dmh-quota-bar-fill')[0]
    assert.equal(bar.props['aria-valuenow'], remaining)
    assert.equal(bar.props['aria-valuetext'], `剩余 ${remaining}%`)
    assert.equal(byClass(tree, 'dmh-quota-row-value')[0].children[0], `剩余 ${remaining}%`)
    assert.equal(fill.props.style.width, `${remaining}%`)
    assert.equal(fill.props['data-danger'] === 'true', remaining <= 10)
    assert.equal(fill.props['data-warn'] === 'true', remaining > 10 && remaining <= 25)
    assert.equal(data.data.windows[0].usedPercent, used)
  }
  const money = state({ credits: { balance: '0' }, balances: [{ kind: 'normal', currency: 'CNY', balance: '105.285' }] })
  const wallet = render(money)
  assert.equal(byClass(wallet, 'dmh-quota-row').length, 2)
  assert.equal(byClass(wallet, 'dmh-quota-bar').length, 0)
  assert.equal(byClass(wallet, 'dmh-quota-row-value')[0].children[0], '0.00')
  assert.equal(byClass(wallet, 'dmh-quota-wallet')[0].children[0], 'CNY 105.29')
  assert.equal(money.data.balances[0].balance, '105.285')

  // Reset timestamp rendered right after 5h/weekly label in smaller, lighter caption text
  const resetTs = Math.floor(Date.now() / 1000) + 7200
  const withReset = render(state({
    windows: [
      { usedPercent: 87.7, windowSeconds: 18000, resetsAt: resetTs },
      { usedPercent: 57.7, windowSeconds: 604800 },
    ],
  }))
  const labelWraps = byClass(withReset, 'dmh-quota-row-label-wrap')
  assert.equal(labelWraps.length, 2)
  assert.equal(labelWraps[0].children[0].props.className, 'dmh-quota-row-label')
  assert.equal(labelWraps[0].children[1].props.className, 'dmh-quota-reset')
  assert.match(labelWraps[0].children[1].children[0], /^重置于 /)
  assert.equal(labelWraps[1].children[1], null)
  assert.match(CSS_TEXT, /\.dmh-quota-reset\{[^}]*font-size:10px;[^}]*color:var\(--dsw-alias-label-caption\)/)
}

// 4. Effort snapping & DeepSeek off/low/high/max rules
{
  assert.deepEqual([...EFFORT_STOPS.map(s => s.id)], ['low', 'medium', 'high', 'max', 'ultra'])
  const deepseekEfforts = new Set(['off', 'low', 'high', 'max'])
  // low=0, medium=0.25 (unsupported), high=0.5, max=0.75, ultra=1.0 (unsupported)
  assert.equal(snapEffortFromRatio(0.25, deepseekEfforts), 'low', 'Tie between low(0) and high(0.5) must pick lower stop low')
  assert.equal(snapEffortFromRatio(0.45, deepseekEfforts), 'high')
  assert.equal(snapEffortFromRatio(1.0, deepseekEfforts), 'max', 'Must snap to max when ultra is unsupported')
  assert.equal(nextSupportedStop('low', 1, deepseekEfforts), 'high', 'Must skip unsupported medium')
  assert.equal(nextSupportedStop('high', -1, deepseekEfforts), 'low', 'Must skip unsupported medium backwards')
  assert.equal(nextSupportedStop('low', 'end', deepseekEfforts), 'max', 'End must jump to last supported stop')

  const dsModel = {
    id: 'deepseek-flash',
    name: 'DeepSeek Flash',
    reasoning: {
      defaultEffort: 'high',
      efforts: [
        { id: 'off', name: 'Off' },
        { id: 'low', name: 'Low' },
        { id: 'high', name: 'High' },
        { id: 'max', name: 'Max' },
      ],
    },
  }
  assert.equal(resolveCandidateEffort(dsModel, { provider: 'deepseek-account', model: 'deepseek-flash', reasoningEffort: 'off' }, 'deepseek-account'), 'off')
  assert.equal(resolveCandidateEffort(dsModel, { provider: 'deepseek-account', model: 'deepseek-flash', reasoningEffort: 'ultra' }, 'deepseek-account'), 'high')
  assert.equal(resolveCandidateEffort({ id: 'plain', name: 'Plain' }, null, 'opencode-go'), undefined)

  const draft = findDraftSelection([
    { id: 'opencode-go', name: 'OpenCode Go', models: [{ id: 'deepseek-v4.1-flash', name: 'DeepSeek V4.1 Flash' }] },
  ], null)
  assert.equal(draft.providerId, 'opencode-go')
  assert.equal(draft.modelId, 'deepseek-v4.1-flash')
  assert.equal(draft.effortId, undefined)
}

// 5. Render-tree verification for two panes, empty/failed providers, 5-row quota, and 5-stop effort slider
{
  function findNodes(node, pred, acc = []) {
    if (!node || typeof node !== 'object') return acc
    if (Array.isArray(node)) {
      for (const item of node) findNodes(item, pred, acc)
      return acc
    }
    if (typeof node.type === 'function') {
      const rendered = node.type({ ...(node.props ?? {}), children: node.children })
      findNodes(rendered, pred, acc)
      return acc
    }
    if (pred(node)) acc.push(node)
    if (node.children) findNodes(node.children, pred, acc)
    return acc
  }

  let hubSeatComponent = null
  const dirSnap = {
    groups: [
      { id: 'deepseek-account', name: 'DeepSeek', models: [{ id: 'deepseek-flash', name: 'DeepSeek Flash', reasoning: { defaultEffort: 'high', efforts: [{ id: 'off', name: 'Off' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }, { id: 'max', name: 'Max' }] } }] },
      { id: 'opencode-go', name: 'OpenCode Go', models: [{ id: 'deepseek-v4.1-flash', name: 'DeepSeek V4.1 Flash' }] },
      { id: 'agy-link', name: 'Antigravity', models: [] },
    ],
    failures: [{ id: 'openai-codex', name: 'Codex', message: 'Signed out' }],
    current: { provider: 'deepseek-account', model: 'deepseek-flash', reasoningEffort: 'high' },
    status: 'ready',
    pending: null,
    error: null,
  }
  const fakeDir = {
    store: { subscribe: () => () => {}, getSnapshot: () => dirSnap },
    load: async () => {},
    select: async () => ({ ok: true }),
  }

  // Test with an interactive stateful mock React
  let stateVals = []
  let stateIdx = 0
  let refVals = []
  let refIdx5 = 0
  let loaded2 = null
  const statefulReact = {
    Fragment: Symbol('Fragment'),
    createElement(type, props, ...children) {
      return { type, props: props ?? {}, children }
    },
    useSyncExternalStore(_sub, getSnap) {
      return getSnap()
    },
    useState(init) {
      const i = stateIdx++
      if (!(i in stateVals)) stateVals[i] = typeof init === 'function' ? init() : init
      return [stateVals[i], next => { stateVals[i] = typeof next === 'function' ? next(stateVals[i]) : next }]
    },
    useRef(init) {
      const i = refIdx5++
      if (!(i in refVals)) refVals[i] = { current: init }
      return refVals[i]
    },
    useEffect() {},
    useCallback(fn) {
      return fn
    },
    useId() {
      return 'dmh-ui-id'
    },
  }

  const sandbox2 = {
    window: { __ModuleLoader__: { load(e) { loaded2 = e } } },
    document: { documentElement: { lang: 'zh-CN' }, head: { append() {} }, createElement: () => ({ dataset: {}, remove() {} }) },
    AbortController, queueMicrotask, setTimeout, clearTimeout, Date, Number, String, Array, Map, Set, Math, Promise, Object, RegExp, Error,
  }
  vm.runInNewContext(source, sandbox2, { filename: clientPath })
  const mod2 = loaded2.factory(() => statefulReact)
  mod2.apply({
    effect(fn) { return fn() },
    on() { return () => {} },
    locale: {
      register: () => () => {},
      bind: () => key => dictionaries.zh[key] ?? key,
      getSnapshot: () => ({ active: 'zh-CN' }),
    },
    slots: {
      inject: (_s, f) => f(),
      register(_opts, comp) { hubSeatComponent = comp; return () => {} },
    },
    sessions: { subagentAddress: () => undefined },
    modelDirectories: { directoryFor: () => fakeDir },
    connection: { rpc: { call: async () => ({ ok: false, error: { code: 'SIGNED_OUT', message: 'x', details: {} } }) } },
    remote: { $on: () => () => {} },
  })

  const renderSeat = () => {
    stateIdx = 0
    refIdx5 = 0
    return hubSeatComponent({ locked: false, sid: 's1', dir: fakeDir, t: k => dictionaries.zh[k] ?? k })
  }
  const closedTree = renderSeat()
  const triggerBtn = findNodes(closedTree, n => n.type === 'button' && n.props.className === 'dmh-trigger')[0]
  assert.ok(triggerBtn, 'Trigger button must render')
  assert.equal(triggerBtn.props['aria-label'], 'DeepSeek Flash · High')

  const byClass = (tree, name) => findNodes(tree, n => n.props?.className === name)
  const { pickerPosition } = mod.__internals
  const anchor = { right: 600, top: 500, bottom: 528 }
  assert.equal(pickerPosition(anchor, 360, 346, 1000, 800).top, 146)
  assert.equal(pickerPosition(anchor, 554, 346, 1000, 800).left, 240)
  assert.equal(pickerPosition(anchor, 554, 346, 640, 800).left, 74)
  assert.equal(pickerPosition({right: 30, top: 40, bottom: 60}, 360, 346, 600, 800).top, 68)
  triggerBtn.props.onClick()
  assert.equal(byClass(renderSeat(), 'dmh-quota-col').length, 0)
  await new Promise(r => setTimeout(r, 0))
  const openTree = renderSeat()
  assert.equal(byClass(openTree, 'dmh-quota-col').length, 0, 'Signed-out account should not leave a blank column')
  assert.equal(byClass(openTree, 'dmh-title')[0].children[0], 'DeepSeek Flash')
  const providerBtns = findNodes(openTree, n => n.type === 'button' && n.props.className === 'dmh-provider')
  assert.equal(providerBtns.length, 4, '3 groups (including empty agy-link) + 1 disabled failure row')
  assert.equal(providerBtns[3].props.disabled, true, 'Failure row must be disabled')

  const modelBtns = findNodes(openTree, n => n.type === 'button' && n.props.className === 'dmh-model')
  assert.equal(modelBtns.length, 1)

  assert.equal(findNodes(openTree, n => n.props?.className === 'dmh-stops').length, 0, 'Bottom 5-stop boxes must be removed')
  assert.equal(findNodes(openTree, n => n.props?.className === 'dmh-stop-btn').length, 0, 'Bottom stop buttons must be removed')
  const tickNodes = findNodes(openTree, n => n.props?.className === 'dmh-slider-tick')
  assert.equal(tickNodes.length, 5, 'Effort slider must render all 5 evenly spaced ticks')
  assert.deepEqual(tickNodes.map(n => n.props.style.left), ['0%', '25%', '50%', '75%', '100%'])
  assert.deepEqual(tickNodes.map(n => n.props['data-supported']), ['true', undefined, 'true', 'true', undefined])
  const headerEffort = findNodes(openTree, n => n.type === 'span' && n.props?.className === 'dmh-effort-value')[0]
  assert.equal(headerEffort.props['data-stop'], 'high', 'Top-right readout must show active stop')
  assert.equal(headerEffort.children[0], 'High', 'Top-right readout must keep effort label')

  const extraBtns = findNodes(openTree, n => n.type === 'button' && n.props.className === 'dmh-extra-btn')
  assert.equal(extraBtns.length, 1, 'DeepSeek off rendered as separate extra option')
  assert.equal(extraBtns[0].props['data-extra'], 'off')
  assert.equal(extraBtns[0].props['data-stop'], undefined, 'Extra effort must never carry data-stop')
  assert.equal(extraEffortTone('off'), 'off')
  assert.equal(extraEffortTone('xhigh'), 'peak')
  assert.equal(extraEffortTone('minimal'), 'accent')

  const panesEl = byClass(openTree, 'dmh-panes')[0]
  assert.deepEqual(panesEl.children.map(n => n.props.className), ['dmh-rail', 'dmh-main'])
  assert.equal(byClass(openTree, 'dmh-dialog')[0].props.popover, 'manual')
  assert.match(CSS_TEXT, /\.dmh-dialog\{[^}]*width:360px;max-width:calc\(100vw - 24px\);height:346px;max-height:calc\(100vh - 24px\)/)
  assert.match(CSS_TEXT, /\.dmh-dialog\[data-quota="true"\]\{width:676px\}/)
  assert.match(CSS_TEXT, /\.dmh-picker-card\{[^}]*grid-column:1;/)
  assert.doesNotMatch(CSS_TEXT, /\.dmh-footer\{[^}]*grid-column:1 \/ -1/, 'Footer/slider must stay inside left 360px picker card')
  assert.match(CSS_TEXT, /\.dmh-panes\{[^}]*grid-template-columns:32% minmax\(0,1fr\);/)
  assert.match(CSS_TEXT, /\.dmh-rail\{[^}]*background:var\(--dmh-surface-subtle\);[^}]*overflow-y:auto/)
  assert.match(CSS_TEXT, /\.dmh-header\{[^}]*background:var\(--dmh-surface-subtle\)/)
  assert.match(CSS_TEXT, /\.dmh-footer\{[^}]*background:var\(--dmh-surface-subtle\)/)
  assert.match(CSS_TEXT, /\.dmh-search-input\{[^}]*background:var\(--dmh-surface-subtle\)/)
  assert.match(CSS_TEXT, /\.dmh-usage-seg\{[^}]*background:var\(--dmh-surface-subtle\)/)
  assert.match(CSS_TEXT, /\.dmh-effort-extras\{[^}]*overflow-x:auto/)
  assert.ok(/\.dmh-quota-head \.dmh-btn\{[^}]*white-space:nowrap/.test(CSS_TEXT), 'Quota refresh button must stay single-line')
  assert.ok(!/\.dmh-quota-title\{[^}]*text-overflow:ellipsis/.test(CSS_TEXT), 'Quota title must not truncate with ellipsis')
  assert.ok(/\.dmh-slider-track\{[^}]*width:100%;height:12px;margin-inline:0;[^}]*background-color:color-mix\(in srgb,var\(--dsw-alias-label-primary\) 7%,var\(--dsw-alias-bg-layer-1\)\)/.test(CSS_TEXT), 'Slider track must span full width with neutral groove background')
  assert.ok(/--dmh-track-bg:linear-gradient\(90deg,color-mix\(in srgb,var\(--dsw-alias-state-business-primary\)/.test(CSS_TEXT), 'Track gradient must use fixed full-width coordinates')
  assert.ok(/@keyframes dmh-particles\{/.test(CSS_TEXT), 'Slider particles must animate smoothly via keyframes')
  assert.ok(/\.dmh-slider-track\[data-stop="ultra"\]\{--dmh-track-tint:var\(--dmh-stop-ultra\)\}/.test(CSS_TEXT), 'Slider track color must shift per dragged/active stop')
  assert.ok(/\.dmh-slider-track::before\{[^}]*radial-gradient[^}]*var\(--dmh-track-bg\)[^}]*100% 100%[^}]*animation:dmh-particles[^}]*clip-path:inset\(0 calc\(5px \+ \(1 - var\(--dmh-ratio,0\)\) \* \(100% - 10px\)\) 0 0\)/.test(CSS_TEXT), 'Dynamic track tint and animated particles must share ::before clipped by --dmh-ratio')
  assert.ok(/\.dmh-slider-track\[data-fill="0"\]::before\{clip-path:inset\(0 100% 0 0\);animation:none\}/.test(CSS_TEXT), 'off/unfilled state must hide fill and pause particles')
  assert.ok(/\.dmh-slider-ticks\{position:absolute;inset:0 5px;/.test(CSS_TEXT), 'Ticks container must hug left/right endcaps at inset 5px')
  assert.ok(/\.dmh-slider-thumb-area\{position:absolute;inset:0 5px;/.test(CSS_TEXT), 'Thumb travel area must hug left/right endcaps at inset 5px')
  assert.equal(CSS_TEXT.includes('.dmh-stops'), false, 'Bottom stop boxes CSS must be removed')
  assert.equal(CSS_TEXT.includes('.dmh-stop-btn'), false, 'Bottom stop button CSS must be removed')
  assert.ok(/\.dmh-slider-thumb\[data-stop="max"\]\{[^}]*background:var\(--dmh-stop-max\)\}/.test(CSS_TEXT), 'Thumb must change background color per active stop')
  assert.equal(CSS_TEXT.includes('.dmh-slider-fill'), false, 'Slider track must not render a colored fill bar')
  assert.equal(findNodes(openTree, n => n.props?.className === 'dmh-slider-fill').length, 0, 'No .dmh-slider-fill DOM node allowed')
  assert.ok(/\.dmh-models\{[^}]*overflow-y:auto/.test(CSS_TEXT), 'Model list must scroll independently')
  assert.match(CSS_TEXT, /\.dmh-quota-col\{[^}]*overflow-y:auto/)
  assert.doesNotMatch(CSS_TEXT, /\.dmh-panes\{[^}]*grid-template-columns:minmax\(0,1fr\);/, 'Keep provider rail on narrow viewports')

  // Drag tracking & smooth snap release on EffortSlider track
  const sliderTrack = findNodes(openTree, n => n.type === 'div' && n.props.className === 'dmh-slider-track')[0]
  assert.ok(sliderTrack, 'Slider track must render')
  sliderTrack.getBoundingClientRect = () => ({ left: 0, width: 226 })
  // Simulate trackRef having getBoundingClientRect via pointerdown/pointermove/pointerup directly on stateful component is checked via track element
  // Selecting off extra button clears 5-stop active selection and keeps off non-stop
  extraBtns[0].props.onClick()
  const afterOffTree = renderSeat()
  const afterOffTicks = findNodes(afterOffTree, n => n.props?.className === 'dmh-slider-tick')
  assert.ok(afterOffTicks.every(t => t.props['data-active'] === undefined), 'No slider tick may appear active when off is selected')
  const afterOffTrack = findNodes(afterOffTree, n => n.type === 'div' && n.props.className === 'dmh-slider-track')[0]
  assert.equal(afterOffTrack.props['data-fill'], '0', 'off must mark data-fill="0" so no track color/stars appear')
  assert.equal(afterOffTrack.props.style['--dmh-ratio'], '0', 'Stars/fill ratio must reset to 0 when off is selected')
  const effortReadout = findNodes(afterOffTree, n => n.type === 'span' && n.props.className === 'dmh-effort-value')[0]
  assert.equal(effortReadout.props['data-stop'], undefined)
  assert.equal(effortReadout.props['data-extra'], 'off')

  await new Promise(resolve => setTimeout(resolve, 0))
  const calls = []
  fakeDir.select = async payload => { calls.push({ ...payload }); return { ok: true } }
  dirSnap.groups[0].models.push({ ...dirSnap.groups[0].models[0], id: 'test-alternate', name: 'Alternate' })
  await byClass(renderSeat(), 'dmh-model')[1].props.onClick()
  assert.equal(calls[0].model, 'test-alternate')
  assert.equal(byClass(renderSeat(), 'dmh-dialog').length, 1, 'Keep open after model selection')
  byClass(renderSeat(), 'dmh-slider-track')[0].props.onKeyDown({ key: 'ArrowLeft', preventDefault() {} })
  await new Promise(resolve => setTimeout(resolve, 0))
  assert.equal(calls[1].reasoningEffort, 'low')
  byClass(renderSeat(), 'dmh-search-input')[0].props.onChange({ target: { value: 'Alternate' } })
  byClass(renderSeat(), 'dmh-provider')[0].props.onClick()
  assert.equal(byClass(renderSeat(), 'dmh-search-input')[0].props.value, 'Alternate')
  byClass(renderSeat(), 'dmh-provider')[1].props.onClick()
  assert.equal(calls.length, 2, 'Browsing providers does not commit a selection')
  await byClass(renderSeat(), 'dmh-model')[0].props.onClick()
  assert.deepEqual(calls[2], { provider: 'opencode-go', model: 'deepseek-v4.1-flash' })
  byClass(renderSeat(), 'dmh-icon-btn')[0].props.onClick()
  assert.equal(byClass(renderSeat(), 'dmh-dialog').length, 0)
}

// 6. Interactive QuotaPanel balance formatting & EffortSlider pointer drag + cleanup verification
{
  function textOf(node, out = []) {
    if (typeof node === 'string') out.push(node)
    else if (Array.isArray(node)) node.forEach(c => textOf(c, out))
    else if (node && typeof node === 'object') {
      if (typeof node.type === 'function') textOf(node.type({ ...(node.props ?? {}), children: node.children }), out)
      else if (node.children) textOf(node.children, out)
    }
    return out
  }

  let rafQueue = []
  let rafCanceled = []
  let nextRafId = 1
  let stateVals = []
  let stateIdx = 0
  const refs = []
  let refIdx = 0
  const effects = []
  let effectIdx = 0
  const cleanups = []
  let loaded3 = null

  const mockReact3 = {
    Fragment: Symbol('Fragment'),
    createElement(type, props, ...children) {
      return { type, props: props ?? {}, children }
    },
    useSyncExternalStore(_sub, getSnap) {
      return getSnap()
    },
    useState(init) {
      const i = stateIdx++
      if (!(i in stateVals)) stateVals[i] = typeof init === 'function' ? init() : init
      return [stateVals[i], next => { stateVals[i] = typeof next === 'function' ? next(stateVals[i]) : next }]
    },
    useRef(init) {
      const i = refIdx++
      if (!(i in refs)) refs[i] = { current: init }
      return refs[i]
    },
    useEffect(fn, deps) {
      const i = effectIdx++
      const prev = effects[i]
      const changed = !prev || !deps || !prev.deps || deps.length !== prev.deps.length || deps.some((d, idx) => !Object.is(d, prev.deps[idx]))
      if (changed) {
        if (typeof prev?.cleanup === 'function') prev.cleanup()
        const cleanup = fn()
        effects[i] = { deps, cleanup }
        if (typeof cleanup === 'function') cleanups.push(cleanup)
      }
    },
    useCallback(fn, deps) {
      const i = effectIdx++
      const prev = effects[i]
      const changed = !prev || !deps || !prev.deps || deps.length !== prev.deps.length || deps.some((d, idx) => !Object.is(d, prev.deps[idx]))
      if (changed) effects[i] = { deps, value: fn }
      return effects[i].value
    },
    useId() {
      return 'dmh-3'
    },
  }

  const agyFetches = []
  const sandbox3 = {
    window: { __ModuleLoader__: { load(e) { loaded3 = e } }, location: { origin: 'http://127.0.0.1:7537' } },
    document: { documentElement: { lang: 'zh-CN' }, head: { append() {} }, createElement: () => ({ dataset: {}, remove() {} }) },
    fetch: async (url, init) => {
      agyFetches.push({ url, method: init?.method || 'GET' })
      return {
        ok: true,
        status: 200,
        json: async () => ({
          authMode: 'google_pool',
          pool: {
            resolvedActiveAccountIds: { google: 'a1', anthropic: 'a1' },
            accounts: [{
              id: 'a1',
              alias: 'MainAgy',
              enabled: true,
              aiCreditsBalance: 42.5,
              quotas: {
                google: { remainingFraction: 0.8, weeklyFraction: 0.6 },
                anthropic: { remainingFraction: 0.35 },
              },
            }],
          },
        }),
      }
    },
    requestAnimationFrame(cb) {
      const id = nextRafId++
      rafQueue.push({ id, cb })
      return id
    },
    cancelAnimationFrame(id) {
      rafCanceled.push(id)
    },
    AbortController, queueMicrotask, setTimeout, clearTimeout, Date, Number, String, Array, Map, Set, Math, Promise, Object, RegExp, Error,
  }
  vm.runInNewContext(source, sandbox3, { filename: clientPath })
  const mod3 = loaded3.factory(() => mockReact3)

  let registeredComp = null
  const dsSnap = {
    groups: [{
      id: 'deepseek-account',
      name: 'DeepSeek',
      models: [{
        id: 'deepseek-flash',
        name: 'DeepSeek Flash',
        reasoning: {
          defaultEffort: 'high',
          efforts: [{ id: 'off', name: 'Off' }, { id: 'low', name: 'Low' }, { id: 'high', name: 'High' }, { id: 'max', name: 'Max' }],
        },
      }],
    }, {
      id: 'antigravity',
      name: 'Antigravity',
      models: [
        { id: 'gemini-4-hydrogen', name: 'Gemini 4 Hydrogen' },
        { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6' },
      ],
    }],
    failures: [],
    current: { provider: 'deepseek-account', model: 'deepseek-flash', reasoningEffort: 'low' },
    status: 'ready',
    pending: null,
    error: null,
  }
  const dir3 = {
    store: { subscribe: () => () => {}, getSnapshot: () => dsSnap },
    load: async () => {},
    select: async () => ({ ok: true }),
  }

  mod3.apply({
    effect(fn) { return fn() },
    on() { return () => {} },
    locale: {
      register: () => () => {},
      bind: () => key => dictionaries.zh[key] ?? key,
      getSnapshot: () => ({ active: 'zh-CN' }),
    },
    slots: {
      inject: (_s, f) => f(),
      register(_opts, comp) { registeredComp = comp; return () => {} },
    },
    sessions: { subagentAddress: () => undefined },
    modelDirectories: { directoryFor: () => dir3 },
    connection: {
      rpc: {
        call: async (_ch, method) => {
          if (method === 'dsh-model-hub/quota') {
            return {
              ok: true,
              value: {
                providerId: 'deepseek-account',
                windows: [],
                credits: null,
                balances: [
                  { kind: 'normal', currency: 'CNY', balance: '105.2' },
                  { kind: 'bonus', currency: 'USD', balance: '3.456' },
                ],
              },
            }
          }
          return { ok: false, error: { code: 'UNAVAILABLE', message: 'x', details: {} } }
        },
      },
    },
    remote: { $on: () => () => {} },
  })

  function expandTree(node) {
    if (!node || typeof node !== 'object') return node
    if (Array.isArray(node)) return node.map(expandTree)
    if (typeof node.type === 'function') {
      return expandTree(node.type({ ...(node.props ?? {}), children: node.children }))
    }
    if (node.children) {
      return { ...node, children: node.children.map(expandTree) }
    }
    return node
  }

  function findAll(node, pred, acc = []) {
    if (!node || typeof node !== 'object') return acc
    if (Array.isArray(node)) { node.forEach(c => findAll(c, pred, acc)); return acc }
    if (pred(node)) acc.push(node)
    if (node.children) findAll(node.children, pred, acc)
    return acc
  }

  const render3 = () => {
    stateIdx = 0
    refIdx = 0
    effectIdx = 0
    return expandTree(registeredComp({ locked: false, sid: 's3', dir: dir3, t: k => dictionaries.zh[k] ?? k }))
  }

  const closed3 = render3()
  findAll(closed3, n => n.type === 'button' && n.props.className === 'dmh-trigger')[0].props.onClick()
  await new Promise(r => setTimeout(r, 0))
  const quota3 = render3()
  const walletTexts = findAll(quota3, n => n.type === 'span' && n.props.className === 'dmh-quota-wallet').map(n => textOf(n).join(''))
  assert.deepEqual(walletTexts, ['CNY 105.20', '赠金 USD 3.46'])
  const shell3 = findAll(quota3, n => n.props.className === 'dmh-shell')[0]
  assert.deepEqual(shell3.children.filter(Boolean).map(n => n.props.className), ['dmh-picker-card', 'dmh-quota-col'], 'Quota window must render separately beside the picker card')
  const pickerCard3 = shell3.children[0]
  assert.deepEqual(pickerCard3.children.filter(Boolean).map(n => n.props.className), ['dmh-header', 'dmh-panes', 'dmh-footer'], 'Footer slider must stay inside the 360px picker card')
  assert.equal(findAll(quota3, n => n.props.className === 'dmh-models').length, 1)
  assert.equal(findAll(quota3, n => n.props.className === 'dmh-quota-col').length, 1)
  const open3 = render3()

  // Test EffortSlider full-width track + endcap inset clamping (6px) + drag forward/backward + rAF + snap on pointerup
  const track3 = findAll(open3, n => n.type === 'div' && n.props.className === 'dmh-slider-track')[0]
  // Full track width = 212 => inset = 6 (1px border + 5px padding-box inset), inner travel = 200 ([6, 206])
  track3.props.ref.current = {
    getBoundingClientRect: () => ({ left: 0, width: 212 }),
    setPointerCapture() {},
    releasePointerCapture() {},
  }
  // Left endcap clamping: clientX = 2 (< inset 6) clamps to ratio 0 (low)
  track3.props.onPointerDown({ button: 0, pointerId: 1, clientX: 2, preventDefault() {} })
  const leftClampTree = render3()
  const leftClampTrack = findAll(leftClampTree, n => n.type === 'div' && n.props.className === 'dmh-slider-track')[0]
  assert.equal(leftClampTrack.props['data-dragging'], 'true')
  assert.equal(leftClampTrack.props['data-fill'], '1')
  assert.equal(leftClampTrack.props.style['--dmh-ratio'], '0', 'Left endcap must clamp to 0')
  assert.equal(findAll(leftClampTree, n => n.type === 'div' && n.props.className === 'dmh-slider-thumb')[0].props.style.left, '0%')

  // Right endcap clamping: clientX = 210 (> 206) clamps to ratio 1 -> even though deepseek-flash lacks ultra, track+thumb visually show ultra color while dragging
  leftClampTrack.props.onPointerMove({ pointerId: 1, clientX: 210 })
  assert.equal(rafQueue.length, 1)
  rafQueue.shift().cb()
  const rightClampTree = render3()
  const rightClampTrack = findAll(rightClampTree, n => n.type === 'div' && n.props.className === 'dmh-slider-track')[0]
  const rightClampThumb = findAll(rightClampTree, n => n.type === 'div' && n.props.className === 'dmh-slider-thumb')[0]
  assert.equal(rightClampTrack.props.style['--dmh-ratio'], '1', 'Right endcap must clamp to 1')
  assert.equal(rightClampTrack.props['data-stop'], 'ultra', 'Track color must change to ultra when dragged past Ultra even if unsupported')
  assert.equal(rightClampThumb.props['data-stop'], 'ultra', 'Thumb color must change to ultra when dragged past Ultra even if unsupported')
  assert.equal(rightClampThumb.props.style.left, '100%')

  // Drag backward to 0.25 (clientX = 6 + 50 = 56, unsupported medium on deepseek-flash): both fill+particles and thumb retract and shift to medium color
  rightClampTrack.props.onPointerMove({ pointerId: 1, clientX: 56 })
  assert.equal(rafQueue.length, 1)
  rafQueue.shift().cb()
  const backTree = render3()
  const backTrack = findAll(backTree, n => n.type === 'div' && n.props.className === 'dmh-slider-track')[0]
  const backThumb = findAll(backTree, n => n.type === 'div' && n.props.className === 'dmh-slider-thumb')[0]
  assert.equal(backTrack.props.style['--dmh-ratio'], '0.25', 'Dragging backward must retract --dmh-ratio synchronously')
  assert.equal(backTrack.props['data-stop'], 'medium', 'Track color must shift to medium while dragging over 25% even when unsupported')
  assert.equal(backThumb.props['data-stop'], 'medium', 'Thumb color must shift to medium while dragging over 25% even when unsupported')
  assert.equal(backThumb.props.style.left, '25%')

  // Release pointer at ratio 0.85 (clientX = 6 + 170 = 176) -> snaps to max (0.75) and cancels pending rAF
  backTrack.props.onPointerMove({ pointerId: 1, clientX: 176 }) // schedule un-flushed rAF
  const pendingRafId = rafQueue[0].id
  backTrack.props.onPointerUp({ pointerId: 1, clientX: 176 })
  assert.ok(rafCanceled.includes(pendingRafId), 'Pending rAF must be cancelled on pointerup')

  const settledTree = render3()
  const settledTrack = findAll(settledTree, n => n.type === 'div' && n.props.className === 'dmh-slider-track')[0]
  assert.equal(settledTrack.props['data-dragging'], undefined)
  assert.equal(settledTrack.props['data-stop'], 'max', 'Settled track color must snap back to supported max stop')
  assert.equal(settledTrack.props.style['--dmh-ratio'], '0.75', 'Fill and stars must hold snapped stop after release')
  const settledThumb = findAll(settledTree, n => n.type === 'div' && n.props.className === 'dmh-slider-thumb')[0]
  assert.equal(settledThumb.props['data-stop'], 'max', 'Settled thumb color must snap back to supported max stop')
  assert.equal(settledThumb.props.style.left, '75%', 'Thumb must smoothly snap to max stop (75%)')

  // Switch to agy-link provider, verify status fetch, family switch (Gemini -> Claude), and refresh endpoint
  findAll(settledTree, n => n.type === 'button' && n.props.className === 'dmh-provider')[1].props.onClick()
  await new Promise(r => setTimeout(r, 0))
  const agyTree = render3()
  assert.ok(agyFetches.some(f => f.url.endsWith('/plugins/agy-link/status') && f.method === 'GET'))
  const agyNote = findAll(agyTree, n => n.props?.className === 'dmh-quota-note')[0]
  assert.equal(textOf(agyNote).join(''), 'Gemini · MainAgy')
  const agyVals = findAll(agyTree, n => n.props?.className === 'dmh-quota-row-value').map(n => textOf(n).join(''))
  assert.deepEqual(agyVals, ['剩余 80%', '剩余 60%', '42.50'])

  await findAll(agyTree, n => n.type === 'button' && n.props.className === 'dmh-model')[1].props.onClick()
  const agyClaudeTree = render3()
  assert.equal(textOf(findAll(agyClaudeTree, n => n.props?.className === 'dmh-quota-note')[0]).join(''), 'Claude · MainAgy')
  assert.deepEqual(
    findAll(agyClaudeTree, n => n.props?.className === 'dmh-quota-row-value').map(n => textOf(n).join('')),
    ['剩余 35%', '42.50']
  )

  findAll(agyClaudeTree, n => n.type === 'button' && n.props.className === 'dmh-btn' && textOf(n).join('') === dictionaries.zh.quotaRefresh)[0].props.onClick()
  await new Promise(r => setTimeout(r, 0))
  assert.ok(agyFetches.some(f => f.url.endsWith('/plugins/agy-link/pool/refresh-quota') && f.method === 'POST'))

  for (const fn of cleanups) fn()
}

// 7. Layer-2 normalizers (dsh-usage-stats & dsh-ui-usage-billing), new HUB IDs, and client cache + parallel Codex speedups
{
  const { normalizeUsageStatsQuota, normalizeBillingQuota, hasQuotaSource } = mod.__internals
  assert.equal(hasQuotaSource('siliconflow'), true)
  assert.equal(hasQuotaSource('commandcode'), true)
  assert.equal(hasQuotaSource('tokendance'), true)
  assert.equal(hasQuotaSource('unknown-provider'), false)

  const futureIso = new Date(Date.now() + 7200_000).toISOString()
  const statsNorm = normalizeUsageStatsQuota('tokenbank', {
    ok: true,
    quotas: [{
      provider: 'tokenbank',
      name: 'TokenBank',
      metrics: [
        { label: '5 小时额度', kind: 'window', remainingPercent: 72, resetAt: futureIso },
        { label: '每周额度', kind: 'window', remainingPercent: 45, resetAt: futureIso },
        { label: '账户余额', kind: 'amount', remaining: 88.5, currency: 'CNY' },
      ],
    }],
  }, {
    ok: true,
    quotas: [{ provider: 'tokenbank', account: 'MainTB', windows: [] }],
  })
  assert.equal(statsNorm.providerId, 'tokenbank')
  assert.equal(statsNorm.accountLabel, 'MainTB')
  assert.equal(statsNorm.windows.find(w => w.windowSeconds === 18000).usedPercent, 28)
  assert.equal(statsNorm.windows.find(w => w.windowSeconds === 604800).usedPercent, 55)
  const clonePlain = v => JSON.parse(JSON.stringify(v))
  assert.deepEqual(clonePlain(statsNorm.balances), [{ kind: 'normal', currency: 'CNY', balance: '88.5' }])

  const billingNorm = normalizeBillingQuota('my-relay', {
    quotas: [{ provider: 'my-relay', status: 'ok', plan: 'Pro', windows: [{ kind: 'session', usedPercent: 18, resetsAt: futureIso }] }],
  }, {
    balances: [{ sourceRoute: 'my-relay', provider: 'my-relay', currency: 'USD', totalBalance: 12.34, grantedBalance: 2 }],
  }, {
    quotas: [{ route: 'my-relay', status: 'ok', balance: 50 }],
  })
  assert.equal(billingNorm.familyLabel, 'Pro')
  assert.equal(billingNorm.windows[0].usedPercent, 18)
  assert.deepEqual(clonePlain(billingNorm.credits), { unlimited: false, balance: '50' })
  assert.deepEqual(clonePlain(billingNorm.balances), [
    { kind: 'normal', currency: 'USD', balance: '12.34' },
    { kind: 'bonus', currency: 'USD', balance: '2' },
  ])

  // Client cache hit on provider switch + parallel Codex RPC + force bypass
  let stateVals = []
  let stateIdx = 0
  const refs = []
  let refIdx = 0
  const effects = []
  let effectIdx = 0
  const cleanups = []
  let loaded4 = null
  const rpcLog = []
  let codexPendingResolve = null
  const mockReact4 = {
    Fragment: Symbol('Fragment'),
    createElement(type, props, ...children) { return { type, props: props ?? {}, children } },
    useSyncExternalStore(_sub, getSnap) { return getSnap() },
    useState(init) {
      const i = stateIdx++
      if (!(i in stateVals)) stateVals[i] = typeof init === 'function' ? init() : init
      return [stateVals[i], next => { stateVals[i] = typeof next === 'function' ? next(stateVals[i]) : next }]
    },
    useRef(init) {
      const i = refIdx++
      if (!(i in refs)) refs[i] = { current: init }
      return refs[i]
    },
    useEffect(fn, deps) {
      const i = effectIdx++
      const prev = effects[i]
      if (!prev || !deps || !prev.deps || deps.length !== prev.deps.length || deps.some((d, idx) => !Object.is(d, prev.deps[idx]))) {
        if (typeof prev?.cleanup === 'function') prev.cleanup()
        const cleanup = fn()
        effects[i] = { deps, cleanup }
        if (typeof cleanup === 'function') cleanups.push(cleanup)
      }
    },
    useCallback(fn, deps) {
      const i = effectIdx++
      const prev = effects[i]
      if (!prev || !deps || !prev.deps || deps.length !== prev.deps.length || deps.some((d, idx) => !Object.is(d, prev.deps[idx]))) {
        effects[i] = { deps, value: fn }
      }
      return effects[i].value
    },
    useId() { return 'dmh-4' },
  }
  const sandbox4 = {
    window: { __ModuleLoader__: { load(e) { loaded4 = e } }, location: { origin: 'http://127.0.0.1:7537' } },
    document: { documentElement: { lang: 'zh-CN' }, head: { append() {} }, createElement: () => ({ dataset: {}, remove() {} }) },
    AbortController, queueMicrotask, setTimeout, clearTimeout, Date, Number, String, Array, Map, Set, Math, Promise, Object, RegExp, Error,
  }
  vm.runInNewContext(source, sandbox4, { filename: clientPath })
  const mod4 = loaded4.factory(() => mockReact4)
  let comp4 = null
  const snap4 = {
    groups: [
      { id: 'openai-codex', name: 'Codex', models: [{ id: 'gpt-6.3-astra', name: 'GPT 6.3 Astra' }] },
      { id: 'opencode-go', name: 'OpenCode Go', models: [{ id: 'kimi-k2', name: 'Kimi K2' }] },
    ],
    failures: [],
    current: { provider: 'openai-codex', model: 'gpt-6.3-astra' },
    status: 'ready',
    pending: null,
    error: null,
  }
  const dir4 = { store: { subscribe: () => () => {}, getSnapshot: () => snap4 }, load: async () => {}, select: async () => ({ ok: true }) }
  mod4.apply({
    effect(fn) { return fn() },
    on() { return () => {} },
    locale: { register: () => () => {}, bind: () => k => dictionaries.zh[k] ?? k, getSnapshot: () => ({ active: 'zh-CN' }) },
    slots: { inject: (_s, f) => f(), register(_opts, comp) { comp4 = comp; return () => {} } },
    sessions: { subagentAddress: () => undefined },
    modelDirectories: { directoryFor: () => dir4 },
    connection: {
      rpc: {
        call: async (_ch, method, payload) => {
          rpcLog.push({ method, force: payload?.force, providerId: payload?.providerId })
          if (method === 'codex-subscription/status') {
            await new Promise(resolve => { codexPendingResolve = resolve })
            return { ok: true, value: { authenticated: true } }
          }
          if (method === 'codex-subscription/usage') {
            return { ok: true, value: { rateLimits: [{ id: 'codex', name: 'Codex', windows: [{ usedPercent: 22, windowSeconds: 18000, resetsAt: Math.floor(Date.now() / 1000) + 3600 }] }] } }
          }
          if (method === 'dsh-model-hub/quota') {
            return { ok: true, value: { providerId: payload.providerId, windows: [{ label: 'OpenCode Go 5h', usedPercent: 14, windowSeconds: 18000, resetsAt: null }], credits: null, balances: [] } }
          }
          return { ok: false, error: { code: 'UNAVAILABLE', message: 'x', details: {} } }
        },
      },
    },
    remote: { $on: () => () => {} },
  })
  const findAll4 = (node, pred, acc = []) => {
    if (!node || typeof node !== 'object') return acc
    if (Array.isArray(node)) { node.forEach(c => findAll4(c, pred, acc)); return acc }
    if (pred(node)) acc.push(node)
    if (node.children) findAll4(node.children, pred, acc)
    return acc
  }
  const render4 = () => {
    stateIdx = 0
    refIdx = 0
    effectIdx = 0
    return comp4({ locked: false, sid: 's4', dir: dir4, t: k => dictionaries.zh[k] ?? k })
  }
  const closed4 = render4()
  findAll4(closed4, n => n.type === 'button' && n.props.className === 'dmh-trigger')[0].props.onClick()
  // Even before codex-subscription/status resolves, codex-subscription/usage AND background opencode-go prefetch are already dispatched in parallel
  assert.ok(rpcLog.some(r => r.method === 'codex-subscription/usage'), 'Codex usage RPC must launch in parallel with status RPC')
  assert.ok(rpcLog.some(r => r.method === 'dsh-model-hub/quota' && r.providerId === 'opencode-go'), 'Opening picker must prefetch other providers')
  codexPendingResolve()
  await new Promise(r => setTimeout(r, 0))
  const open4 = render4()
  const countBeforeSwitch = rpcLog.length
  // Switching to prefetched opencode-go must render quota synchronously without issuing another hub RPC
  findAll4(open4, n => n.type === 'button' && n.props.className === 'dmh-provider')[1].props.onClick()
  const switched4 = render4()
  assert.equal(findAll4(switched4, n => n.props?.className === 'dmh-quota-col').length, 1, 'Prefetched opencode-go quota must display immediately')
  assert.equal(rpcLog.length, countBeforeSwitch, 'Fresh cache hit must not make extra RPC calls')

  for (const fn of cleanups) fn()
}

// 8. UsageChartPanel (7d/24h & Token/Cost toggles + two-half side window)
{
  const { UsageChartPanel, enrichUsageView, formatCompactTokens, formatCompactCost } = mod.__internals
  assert.equal(formatCompactTokens(12500), '12.5K')
  assert.equal(formatCompactTokens(2500000), '2.50M')
  assert.equal(formatCompactCost(1.256, '¥'), '¥1.26')

  const usageSample = {
    providerId: 'deepseek-account',
    hasAnyUsage: true,
    days: [
      { key: '2026-12-09', label: '12/09', tokens: 0, costUsd: 0, models: {} },
      { key: '2026-12-10', label: '12/10', tokens: 2000, costUsd: 0.01, models: { 'deepseek-flash': { input: 1000, output: 1000, cacheRead: 0, cacheWrite: 0, costUsd: 0.01 } } },
      { key: '2026-12-11', label: '12/11', tokens: 0, costUsd: 0, models: {} },
      { key: '2026-12-12', label: '12/12', tokens: 5000, input: 1000, cacheRead: 3500, cacheWrite: 0, output: 500, costUsd: 0.02, models: {} },
      { key: '2026-12-13', label: '12/13', tokens: 0, costUsd: 0, models: {} },
      { key: '2026-12-14', label: '12/14', tokens: 0, costUsd: 0, models: {} },
      { key: '2026-12-15', label: '12/15', tokens: 3000, costUsd: 0.015, models: {} },
    ],
    hours: Array.from({ length: 24 }, (_, h) => ({
      key: String(h).padStart(2, '0'),
      label: String(h).padStart(2, '0'),
      tokens: h === 14 ? 3000 : 0,
      costUsd: h === 14 ? 0.015 : 0,
      models: {},
    })),
  }
  const pricingSample = { rate: 7, prices: { 'deepseek-flash': { input: 1, output: 2, cacheHit: 0.1 } } }
  const enriched = enrichUsageView(usageSample, pricingSample)
  assert.equal(enriched.symbol, '¥')
  assert.equal(enriched.total7dTokens, 10000)
  assert.equal(enriched.totalTodayTokens, 3000)
  assert.ok(enriched.total7dCost > 0.25)

  const findNodes = (node, pred, acc = []) => {
    if (!node || typeof node !== 'object') return acc
    if (Array.isArray(node)) { node.forEach(c => findNodes(c, pred, acc)); return acc }
    if (pred(node)) acc.push(node)
    if (node.children) findNodes(node.children, pred, acc)
    return acc
  }
  const tree7d = UsageChartPanel({
    providerId: 'deepseek-account',
    usageState: { providerId: 'deepseek-account', loading: false, data: usageSample },
    pricingDoc: pricingSample,
    rangeMode: '7d',
    metricMode: 'tokens',
    onToggleRange() {},
    onToggleMetric() {},
    t: k => dictionaries.zh[k] ?? k,
  })
  assert.equal(tree7d.props.className, 'dmh-usage-half')
  assert.equal(findNodes(tree7d, n => n.props?.className === 'dmh-usage-bar').length, 7, '7d mode must render 7 bars')
  const segs7d = findNodes(tree7d, n => n.props?.className === 'dmh-usage-seg')
  assert.equal(segs7d.length, 2, 'Top-right must have 2 segmented sliding switch groups')
  assert.deepEqual(segs7d.map(s => s.props['data-pos']), ['1', '0'], '7d is middle stop (1) of 今天/7天/30天')
  assert.equal(segs7d[0].props['data-count'], '3')
  assert.equal(findNodes(tree7d, n => n.props?.className === 'dmh-usage-seg-thumb').length, 2, 'Segmented switches must include sliding thumb indicators')
  const toggles7d = findNodes(tree7d, n => n.props?.className === 'dmh-usage-toggle')
  assert.deepEqual(toggles7d.map(b => b.children[0]), ['今天', '7天', '30天', 'Token', '费用'])
  assert.equal(findNodes(tree7d, n => n.props?.className === 'dmh-usage-yaxis').length, 1, 'Chart must render Y-axis')
  assert.equal(findNodes(tree7d, n => n.props?.className === 'dmh-usage-gridline').length, 3, 'Chart must render 3 horizontal gridlines')
  const xTicks7d = findNodes(tree7d, n => n.props?.className === 'dmh-usage-axis-tick')
  assert.deepEqual(xTicks7d.map(tNode => tNode.children[0]), ['12-09', '12-10', '12-11', '12-12', '12-13', '12-14', '12-15'])
  assert.equal(findNodes(tree7d, n => n.props?.className === 'dmh-usage-legend').length, 1, 'Chart must render legend')
  assert.equal(findNodes(tree7d, n => n.props?.className === 'dmh-usage-seg-miss').length, 3, 'Unbroken miss segments render for nonzero bars')
  assert.equal(findNodes(tree7d, n => n.props?.className === 'dmh-usage-seg-hit').length, 1, 'Cached input segment must render when cacheRead > 0')
  assert.equal(findNodes(tree7d, n => n.props?.className === 'dmh-usage-seg-out').length, 1, 'Output segment must render when output > 0')

  let selectedRange = null
  let selectedMetric = null
  const tree24hCost = UsageChartPanel({
    providerId: 'deepseek-account',
    usageState: { providerId: 'deepseek-account', loading: false, data: usageSample },
    pricingDoc: pricingSample,
    rangeMode: '24h',
    metricMode: 'cost',
    onSelectRange(m) { selectedRange = m },
    onSelectMetric(m) { selectedMetric = m },
    t: k => dictionaries.zh[k] ?? k,
  })
  assert.equal(findNodes(tree24hCost, n => n.props?.className === 'dmh-usage-bar').length, 24, '24h mode must render 24 bars')
  const segs24h = findNodes(tree24hCost, n => n.props?.className === 'dmh-usage-seg')
  assert.deepEqual(segs24h.map(s => s.props['data-pos']), ['0', '1'])
  const toggles24h = findNodes(tree24hCost, n => n.props?.className === 'dmh-usage-toggle')
  assert.equal(toggles24h[0].props['data-active'], 'true')
  assert.equal(toggles24h[4].props['data-active'], 'true')
  toggles24h[2].props.onClick()
  toggles24h[3].props.onClick()
  assert.equal(selectedRange, '30d')
  assert.equal(selectedMetric, 'tokens')

  const usageSample30d = {
    providerId: 'deepseek-account',
    hasAnyUsage: true,
    days: Array.from({ length: 30 }, (_, i) => ({
      key: `2026-11-${String(i + 1).padStart(2, '0')}`,
      label: `11/${String(i + 1).padStart(2, '0')}`,
      tokens: i === 29 ? 4000 : 100,
      input: i === 29 ? 2000 : 100,
      cacheRead: i === 29 ? 1500 : 0,
      cacheWrite: 0,
      output: i === 29 ? 500 : 0,
      costUsd: 0.01,
      models: {},
    })),
    hours: [],
  }
  const tree30d = UsageChartPanel({
    providerId: 'deepseek-account',
    usageState: { providerId: 'deepseek-account', loading: false, data: usageSample30d },
    pricingDoc: pricingSample,
    rangeMode: '30d',
    metricMode: 'tokens',
    onSelectRange() {},
    onSelectMetric() {},
    t: k => dictionaries.zh[k] ?? k,
  })
  assert.equal(findNodes(tree30d, n => n.props?.className === 'dmh-usage-bar').length, 30, '30d mode must render 30 bars')
  assert.deepEqual(findNodes(tree30d, n => n.props?.className === 'dmh-usage-seg').map(s => s.props['data-pos']), ['2', '0'])
  assert.match(CSS_TEXT, /\.dmh-usage-half\{[^}]*flex:1 1 50%/)
  assert.match(CSS_TEXT, /\.dmh-quota-half\{[^}]*flex:1 1 50%/)
  assert.match(CSS_TEXT, /\.dmh-usage-head\{[^}]*flex-direction:column/)
  assert.match(CSS_TEXT, /\.dmh-usage-title-wrap\{[^}]*justify-content:flex-start/)
  assert.match(CSS_TEXT, /\.dmh-usage-toggles\{[^}]*justify-content:flex-end;[^}]*width:100%;white-space:nowrap/)
  assert.doesNotMatch(CSS_TEXT, /\.dmh-usage-summary\{[^}]*text-overflow:ellipsis/, 'Cost/token summary must never truncate with ellipsis')
  assert.match(CSS_TEXT, /\.dmh-usage-seg\[data-pos="1"\] \.dmh-usage-seg-thumb\{transform:translateX\(100%\)\}/)
  assert.match(CSS_TEXT, /\.dmh-usage-seg\[data-pos="2"\] \.dmh-usage-seg-thumb\{transform:translateX\(200%\)\}/)
  assert.match(CSS_TEXT, /\.dmh-usage-seg-miss\{[^}]*background:var\(--dmh-chart-miss\)\}/)
  assert.match(CSS_TEXT, /\.dmh-usage-seg-hit\{[^}]*background:var\(--dmh-chart-hit\)\}/)
  assert.match(CSS_TEXT, /\.dmh-usage-seg-out\{[^}]*background:var\(--dmh-chart-out\)\}/)
  assert.match(CSS_TEXT, /\.dmh-usage-tooltip\{[^}]*position:absolute/)
  assert.match(CSS_TEXT, /\.dmh-usage-bar-slot\[data-hovered="true"\]/)

  // Interactive hover floating tooltip on UsageChartPanel
  let hoverStates = []
  let hoverStateIdx = 0
  let loadedHover = null
  const hoverReact = {
    Fragment: Symbol('Fragment'),
    createElement(type, props, ...children) { return { type, props: props ?? {}, children } },
    useSyncExternalStore(_sub, getSnap) { return getSnap() },
    useState(init) {
      const i = hoverStateIdx++
      if (!(i in hoverStates)) hoverStates[i] = typeof init === 'function' ? init() : init
      return [hoverStates[i], next => { hoverStates[i] = typeof next === 'function' ? next(hoverStates[i]) : next }]
    },
    useRef(init) { return { current: init } },
    useEffect() {},
    useCallback(fn) { return fn },
    useId() { return 'dmh-hover-id' },
  }
  const hoverSandbox = {
    window: { __ModuleLoader__: { load(e) { loadedHover = e } } },
    document: { documentElement: { lang: 'zh-CN' }, head: { append() {} }, createElement: () => ({ dataset: {}, remove() {} }) },
    AbortController, setTimeout, clearTimeout, Date, Number, String, Array, Map, Set, Math, Promise, Object, RegExp, Error,
  }
  vm.runInNewContext(source, hoverSandbox, { filename: clientPath })
  const hoverMod = loadedHover.factory(id => {
    if (id === 'react') return hoverReact
    throw new Error(`Unexpected require(${id})`)
  })
  const renderHoverChart = () => {
    hoverStateIdx = 0
    return hoverMod.__internals.UsageChartPanel({
      providerId: 'deepseek-account',
      usageState: { providerId: 'deepseek-account', loading: false, data: usageSample },
      pricingDoc: pricingSample,
      rangeMode: '7d',
      metricMode: 'tokens',
      onSelectRange() {},
      onSelectMetric() {},
      t: k => dictionaries.zh[k] ?? k,
    })
  }
  const beforeHover = renderHoverChart()
  assert.equal(findNodes(beforeHover, n => n.props?.className === 'dmh-usage-tooltip').length, 0, 'Tooltip hidden before hover')
  findNodes(beforeHover, n => n.props?.className === 'dmh-usage-bar-slot')[3].props.onMouseEnter()
  const onHoverMid = renderHoverChart()
  const midTooltip = findNodes(onHoverMid, n => n.props?.className === 'dmh-usage-tooltip')[0]
  assert.ok(midTooltip, 'Tooltip must appear on bar hover')
  assert.equal(midTooltip.props['data-align'], 'center')
  assert.equal(findNodes(midTooltip, n => n.props?.className === 'dmh-usage-tooltip-row').length, 3, 'Tooltip must show miss/hit/out rows')
  assert.equal(findNodes(midTooltip, n => n.props?.className === 'dmh-usage-tooltip-foot').length, 1, 'Tooltip must show complementary cost/token row')
  assert.equal(findNodes(onHoverMid, n => n.props?.className === 'dmh-usage-bar-slot')[3].props['data-hovered'], 'true')
  findNodes(onHoverMid, n => n.props?.className === 'dmh-usage-bar-slot')[6].props.onMouseEnter()
  const onHoverRight = renderHoverChart()
  assert.equal(findNodes(onHoverRight, n => n.props?.className === 'dmh-usage-tooltip')[0].props['data-align'], 'right', 'Rightmost bar tooltip must right-align to avoid overflow')
  findNodes(onHoverRight, n => n.props?.className === 'dmh-usage-plot')[0].props.onMouseLeave()
  const afterLeave = renderHoverChart()
  assert.equal(findNodes(afterLeave, n => n.props?.className === 'dmh-usage-tooltip').length, 0, 'Tooltip must close on mouse leave')

  // Gemini cost resolution via billing catalog/aliases + built-in fallback (and CNY non-double-conversion)
  const geminiUsage = {
    providerId: 'antigravity',
    hasAnyUsage: true,
    days: [
      {
        key: '2026-12-15',
        label: '12/15',
        tokens: 1_000_000,
        costUsd: 0,
        models: {
          'gemini-4-hydrogen': { input: 500_000, cacheRead: 400_000, cacheWrite: 0, output: 100_000, costUsd: 0 },
        },
      },
    ],
    hours: [],
  }
  const catalogPricing = {
    rate: 7,
    catalog: [
      { key: 'gemini-4-hydrogen', price: { currency: 'USD', input: 1.5, cacheHit: 0.075, output: 7.5 } },
      { key: 'gemini-flash', price: { currency: 'USD', input: 1.5, cacheHit: 0.15, output: 7.5 } },
      { key: 'flash', price: { currency: 'CNY', input: 1, cacheHit: 0.1, output: 2 } },
    ],
    aliases: { 'gemini-3.6-flash': 'gemini-flash' },
  }
  const geminiWithCatalog = enrichUsageView(geminiUsage, catalogPricing)
  assert.equal(geminiWithCatalog.symbol, '¥')
  // (0.5*1.5 + 0.4*0.075 + 0.1*7.5) * 7 = (0.75 + 0.03 + 0.75) * 7 = 1.53 * 7 = 10.71
  assert.ok(Math.abs(geminiWithCatalog.total7dCost - 10.71) < 1e-9, `Expected ¥10.71, got ${geminiWithCatalog.total7dCost}`)
  const geminiFallback = enrichUsageView(geminiUsage, null)
  assert.equal(geminiFallback.symbol, '$')
  assert.ok(Math.abs(geminiFallback.total7dCost - 1.53) < 1e-9, `Expected $1.53 without pricingDoc, got ${geminiFallback.total7dCost}`)
  const cnyItem = enrichUsageView({
    providerId: 'deepseek-account',
    hasAnyUsage: true,
    days: [{ key: '2026-12-15', label: '12/15', tokens: 1_000_000, costUsd: 0, models: { flash: { input: 1_000_000, cacheRead: 0, cacheWrite: 0, output: 0, costUsd: 0 } } }],
    hours: [],
  }, catalogPricing)
  assert.ok(Math.abs(cnyItem.total7dCost - 1) < 1e-9, 'CNY catalog price must not be multiplied by USD/CNY rate')
}

// 10. Header ZH/EN toggle, square price-editor button, model list price row, and user price overrides
{
  const {
    formatModelPriceLine,
    resolvePriceStorageKey,
    readUserPrices,
    writeUserPrices,
    enrichUsageView,
    ModelPriceEditor,
    CSS_TEXT,
    dictionaries,
    createHubSeat,
  } = mod.__internals

  assert.match(CSS_TEXT, /\.dmh-dialog \.dmh-square-btn\{[^}]*width:24px;[^}]*height:24px/)
  assert.match(CSS_TEXT, /\.dmh-model-price\{[^}]*font-size:10px;[^}]*color:var\(--dsw-alias-label-caption\)/)

  const zhFlat = formatModelPriceLine({ currency: 'USD', input: 1.5, cacheHit: 0.075, output: 7.5 }, k => dictionaries.zh[k] ?? k)
  assert.deepEqual([...zhFlat.lines], ['未命中 $1.5 · 命中 $0.075 · 输出 $7.5'])
  assert.equal(zhFlat.text, '未命中 $1.5 · 命中 $0.075 · 输出 $7.5')
  const enFlat = formatModelPriceLine({ currency: 'USD', input: 1.5, cacheHit: 0.075, output: 7.5 }, k => dictionaries.en[k] ?? k)
  assert.deepEqual([...enFlat.lines], ['In $1.5 · Hit $0.075 · Out $7.5'])
  assert.equal(enFlat.text, 'In $1.5 · Hit $0.075 · Out $7.5')

  const zhPeak = formatModelPriceLine({
    currency: 'CNY',
    input: 2,
    cacheHit: 0.04,
    output: 8,
    offPeak: { input: 1, cacheHit: 0.02, output: 4 },
  }, k => dictionaries.zh[k] ?? k)
  assert.deepEqual([...zhPeak.lines], [
    '峰 · 未命中 ¥2 · 命中 ¥0.04 · 输出 ¥8',
    '谷 · 未命中 ¥1 · 命中 ¥0.02 · 输出 ¥4',
  ])
  const enPeak = formatModelPriceLine({
    currency: 'CNY',
    input: 2,
    cacheHit: 0.04,
    output: 8,
    offPeak: { input: 1, cacheHit: 0.02, output: 4 },
  }, k => dictionaries.en[k] ?? k)
  assert.deepEqual([...enPeak.lines], [
    'Peak · In ¥2 · Hit ¥0.04 · Out ¥8',
    'Off · In ¥1 · Hit ¥0.02 · Out ¥4',
  ])

  // Mock localStorage to verify readUserPrices / writeUserPrices & HubSeat ZH/EN + price edit flow
  const storageMap = new Map()
  const prevStorage = globalThis.localStorage
  globalThis.localStorage = {
    getItem(k) { return storageMap.has(k) ? storageMap.get(k) : null },
    setItem(k, v) { storageMap.set(k, String(v)) },
    removeItem(k) { storageMap.delete(k) },
  }
  try {
    let seatStates = []
    let seatIdx = 0
    const seatReact = {
      Fragment: Symbol('Fragment'),
      createElement(type, props, ...children) { return { type, props: props ?? {}, children } },
      useSyncExternalStore(_sub, getSnap) { return getSnap() },
      useState(init) {
        const i = seatIdx++
        if (!(i in seatStates)) seatStates[i] = typeof init === 'function' ? init() : init
        return [seatStates[i], next => { seatStates[i] = typeof next === 'function' ? next(seatStates[i]) : next }]
      },
      useRef(init) { return { current: init } },
      useEffect() {},
      useCallback(fn) { return fn },
      useId() { return 'dmh-hdr-id' },
    }
    const hdrCtx = vm.createContext({
      window: { __ModuleLoader__: { load(entry) { hdrEntry = entry } } },
      console, setTimeout, clearTimeout, queueMicrotask, AbortController,
      localStorage: globalThis.localStorage,
      Math, Number, String, Boolean, Array, Object, Map, Set, Date, JSON, Promise, Symbol, Intl,
    })
    let hdrEntry = null
    vm.runInContext(source, hdrCtx)
    const hdrMod = hdrEntry.factory(id => {
      if (id === 'react') return seatReact
      throw new Error(`Unexpected require: ${id}`)
    })

    hdrMod.__internals.writeUserPrices([{ key: 'gemini-4-hydrogen', currency: 'USD', input: 2, cacheHit: 0.2, output: 10 }])
    const loaded = hdrMod.__internals.readUserPrices()
    assert.equal(loaded.length, 1)
    assert.equal(loaded[0].output, 10)
    assert.equal(resolvePriceStorageKey('deepseek-flash', new Map([['deepseek-flash', 'flash']]), new Map()), 'flash')

    const customEnriched = enrichUsageView({
      providerId: 'antigravity',
      hasAnyUsage: true,
      days: [{ key: '2026-12-15', label: '12/15', tokens: 1_000_000, costUsd: 0, models: { 'gemini-4-hydrogen': { input: 1_000_000, cacheRead: 0, cacheWrite: 0, output: 0, costUsd: 0 } } }],
      hours: [],
    }, { rate: 7 }, loaded)
    assert.ok(Math.abs(customEnriched.total7dCost - 14) < 1e-9, `Expected custom price ¥14, got ${customEnriched.total7dCost}`)

    storageMap.clear()

    const SeatComp = hdrMod.__internals.createHubSeat({
      activeLocale: () => 'zh-CN',
      fallbackT: k => dictionaries.zh[k] ?? k,
    })
    const dirSnapHdr = {
      status: 'ready',
      failures: [],
      current: { provider: 'antigravity', model: 'gemini-4-hydrogen', reasoningEffort: 'high' },
      groups: [
        { id: 'antigravity', name: 'Antigravity', models: [{ id: 'gemini-4-hydrogen', name: 'Gemini 4 Hydrogen' }] },
        { id: 'deepseek-account', name: 'DeepSeek Account', models: [{ id: 'deepseek-chat', name: 'DeepSeek-V4.1-Flash' }] },
      ],
    }
    const dirHdr = { store: { subscribe: () => () => {}, getSnapshot: () => dirSnapHdr }, load: async () => {}, select: async () => ({ ok: true }) }
    const expandSeat = node => {
      if (!node || typeof node !== 'object') return node
      if (Array.isArray(node)) return node.map(expandSeat)
      if (typeof node.type === 'function') return expandSeat(node.type({ ...(node.props ?? {}), children: node.children }))
      return { ...node, children: (node.children ?? []).map(expandSeat) }
    }
    const renderSeatNow = () => {
      seatIdx = 0
      return expandSeat(SeatComp({ locked: false, sid: 's-hdr', dir: dirHdr, t: k => dictionaries.zh[k] ?? k }))
    }
    const findSeat = (node, pred, acc = []) => {
      if (!node || typeof node !== 'object') return acc
      if (Array.isArray(node)) { node.forEach(c => findSeat(c, pred, acc)); return acc }
      if (pred(node)) acc.push(node)
      if (node.children) findSeat(node.children, pred, acc)
      return acc
    }
    const seatText = node => {
      if (typeof node === 'string' || typeof node === 'number') return String(node)
      if (Array.isArray(node)) return node.map(seatText).join('')
      if (node && typeof node === 'object' && node.children) return node.children.map(seatText).join('')
      return ''
    }

    const closed = renderSeatNow()
    findSeat(closed, n => n.type === 'button' && n.props.className === 'dmh-trigger')[0].props.onClick()
    const openedZh = renderSeatNow()

    const headerActions = findSeat(openedZh, n => n.props?.className === 'dmh-header-actions')[0]
    const btnClasses = headerActions.children.filter(Boolean).map(b => b.props.className)
    assert.deepEqual(btnClasses, ['dmh-btn dmh-currency-btn', 'dmh-btn dmh-lang-btn', 'dmh-icon-btn dmh-square-btn', 'dmh-btn', 'dmh-icon-btn'], 'CNY/USD, ZH/EN and square price-edit buttons must sit left of Refresh')

    // Default display currency is CNY -> USD model prices convert via fallback rate 6.79.
    // Gemini has no official time-of-day peak/off-peak tiers, so it stays single-line.
    const priceRowsZhCny = findSeat(openedZh, n => n.props?.className === 'dmh-model-price')
    assert.equal(priceRowsZhCny.length, 1)
    assert.deepEqual(
      findSeat(priceRowsZhCny[0], n => n.props?.className === 'dmh-model-price-line').map(seatText),
      ['未命中 ¥10.19 · 命中 ¥0.51 · 输出 ¥50.92'],
    )

    // DeepSeek Account model ids are deepseek-chat / deepseek-reasoner; they must resolve to
    // official CNY peak/off-peak prices and render two rows.
    findSeat(openedZh, n => n.type === 'button' && n.props.className === 'dmh-provider')[1].props.onClick()
    const openedDsZh = renderSeatNow()
    assert.deepEqual(
      findSeat(openedDsZh, n => n.props?.className === 'dmh-model-price-line').map(seatText),
      ['峰 · 未命中 ¥2 · 命中 ¥0.04 · 输出 ¥8', '谷 · 未命中 ¥1 · 命中 ¥0.02 · 输出 ¥4'],
    )

    // Back to Antigravity for currency / language toggle checks
    findSeat(openedDsZh, n => n.type === 'button' && n.props.className === 'dmh-provider')[0].props.onClick()
    const openedZh2 = renderSeatNow()

    // Click CNY/USD button -> switches to USD and persists dsh.ui-usage-billing.currency
    findSeat(openedZh2, n => n.props?.className === 'dmh-btn dmh-currency-btn')[0].props.onClick()
    assert.equal(storageMap.get('dsh.ui-usage-billing.currency'), 'usd')
    const openedZhUsd = renderSeatNow()
    assert.deepEqual(
      findSeat(openedZhUsd, n => n.props?.className === 'dmh-model-price-line').map(seatText),
      ['未命中 $1.5 · 命中 $0.075 · 输出 $7.5'],
    )

    // Click ZH/EN button -> switches to EN
    findSeat(openedZhUsd, n => n.props?.className === 'dmh-btn dmh-lang-btn')[0].props.onClick()
    const openedEn = renderSeatNow()
    assert.deepEqual(
      findSeat(openedEn, n => n.props?.className === 'dmh-model-price-line').map(seatText),
      ['In $1.5 · Hit $0.075 · Out $7.5'],
    )
    assert.equal(seatText(findSeat(openedEn, n => n.props?.className === 'dmh-header-actions')[0].children[3]), 'Refresh')

    // Click square button -> opens ModelPriceEditor
    findSeat(openedEn, n => n.props?.className === 'dmh-icon-btn dmh-square-btn')[0].props.onClick()
    const editorOpenTree = renderSeatNow()
    assert.equal(findSeat(editorOpenTree, n => n.props?.className === 'dmh-price-editor').length, 1)
    assert.equal(findSeat(editorOpenTree, n => n.props?.className === 'dmh-panes').length, 0)

    // Test ModelPriceEditor save flow directly
    let edStates = []
    let edIdx = 0
    let savedOut = null
    const edReact = {
      Fragment: Symbol('Fragment'),
      createElement(type, props, ...children) { return { type, props: props ?? {}, children } },
      useState(init) {
        const i = edIdx++
        if (!(i in edStates)) edStates[i] = typeof init === 'function' ? init() : init
        return [edStates[i], next => { edStates[i] = typeof next === 'function' ? next(edStates[i]) : next }]
      },
    }
    let edEntry = null
    const edCtx = vm.createContext({
      window: { __ModuleLoader__: { load(entry) { edEntry = entry } } },
      console, Math, Number, String, Boolean, Array, Object, Map, Set, Date, JSON, Symbol,
    })
    vm.runInContext(source, edCtx)
    const edMod = edEntry.factory(id => {
      if (id === 'react') return edReact
      throw new Error(`Unexpected require: ${id}`)
    })
    const renderEd = () => {
      edIdx = 0
      return expandSeat(edMod.__internals.ModelPriceEditor({
        groups: dirSnapHdr.groups,
        initialProviderId: 'deepseek-account',
        initialModelId: 'deepseek-chat',
        pricingDoc: null,
        userPrices: [],
        onSave: next => { savedOut = next },
        onCancel: () => {},
        t: k => dictionaries.zh[k] ?? k,
      }))
    }
    const edTree1 = renderEd()
    const numInputs = findSeat(edTree1, n => n.type === 'input' && n.props.className === 'dmh-price-input')
    assert.equal(numInputs.length, 6, 'Peak-split model deepseek-flash must render 6 inputs (peak + off-peak)')
    numInputs[2].props.onChange({ target: { value: '9.5' } })
    const edTree2 = renderEd()
    findSeat(edTree2, n => n.type === 'form' && n.props.className === 'dmh-price-editor')[0].props.onSubmit({ preventDefault() {} })
    assert.equal(savedOut.length, 1)
    assert.equal(savedOut[0].key, 'deepseek-chat')
    assert.equal(savedOut[0].origin, 'direct:deepseek-account')
    assert.equal(savedOut[0].output, 9.5)
    assert.deepEqual({ ...savedOut[0].offPeak }, { input: 1, cacheHit: 0.02, output: 4 })
  } finally {
    if (prevStorage === undefined) delete globalThis.localStorage
    else globalThis.localStorage = prevStorage
  }
}

// 13. Official first-party prices are flat except DeepSeek's time-of-day peak/off-peak tiers.
//     Aliased DeepSeek Account ids must still resolve to CNY peak/off-peak prices.
{
  const { resolvePricingLookup, lookupModelPrice, formatModelPriceLine } = mod.__internals
  const officialLookup = resolvePricingLookup(
    {
      source: 'live',
      rate: 6.79,
      catalog: [
        // Stale runtime catalog must not overwrite verified official rates when source === 'live'
        { key: 'gemini-4-carbon', price: { currency: 'USD', input: 2, cacheHit: 0.2, output: 10 } },
      ],
      extraModels: [
        // models.dev entries leaked for aliased DeepSeek keys must not strip CNY peak/off-peak tiers
        { key: 'deepseek-flash', price: { input: 0.15, cacheHit: 0.003, output: 0.6 } },
        { key: 'deepseek-v4.1-flash', price: { input: 0.15, cacheHit: 0.003, output: 0.6 } },
        { key: 'deepseek-v4-pro', price: { input: 0.66, cacheHit: 0.022, output: 1.98 } },
        { key: 'deepseek-chat', price: { input: 0.22, cacheHit: 0.007, output: 0.66 } },
        { key: 'deepseek-reasoner', price: { input: 0.242, cacheHit: 0.0077, output: 0.726 } },
      ],
      prices: {
        // Un-banded OpenRouter hints must not drop verified offPeak tiers or CNY native prices
        flash: { input: 0.09, cacheHit: 0.009, output: 0.18 },
        'claude-opus-5-5': { input: 4, cacheHit: 0.2, output: 20 },
      },
      livePrices: {
        'gpt-6.3-astra': {
          currency: 'USD',
          input: 2.5,
          cacheHit: 0.25,
          output: 15,
          offPeak: { input: 1.25, cacheHit: 0.125, output: 7.5 },
        },
      },
    },
    [],
  )

  const carbon = lookupModelPrice(officialLookup.map, 'gemini-4-carbon', officialLookup.aliases)
  assert.equal(carbon?.currency, 'USD')
  assert.equal(carbon?.input, 4)
  assert.equal(carbon?.cacheHit, 0.2)
  assert.equal(carbon?.output, 20)
  assert.equal(carbon?.offPeak, undefined, 'Gemini has no time-of-day peak pricing')

  const opus55 = lookupModelPrice(officialLookup.map, 'claude-opus-5-5', officialLookup.aliases)
  assert.equal(opus55?.currency, 'USD')
  assert.equal(opus55?.input, 4)
  assert.equal(opus55?.output, 20)
  assert.equal(opus55?.offPeak, undefined, 'Claude has no time-of-day peak pricing')

  const astra = lookupModelPrice(officialLookup.map, 'gpt-6.3-astra', officialLookup.aliases)
  assert.equal(astra?.input, 2.5)
  assert.equal(astra?.output, 15)
  assert.equal(astra?.offPeak, undefined, 'GPT has no time-of-day peak pricing')

  const grok47 = lookupModelPrice(officialLookup.map, 'grok-4.7', officialLookup.aliases)
  assert.equal(grok47?.input, 2)
  assert.equal(grok47?.output, 6)
  assert.equal(grok47?.offPeak, undefined, 'Grok has no time-of-day peak pricing')

  const dsChat = lookupModelPrice(officialLookup.map, 'deepseek-chat', officialLookup.aliases)
  assert.equal(dsChat?.currency, 'CNY')
  assert.equal(dsChat?.input, 2)
  assert.equal(dsChat?.output, 8)
  assert.deepEqual({ ...dsChat?.offPeak }, { input: 1, cacheHit: 0.02, output: 4 })

  const dsReasoner = lookupModelPrice(officialLookup.map, 'deepseek-reasoner', officialLookup.aliases)
  assert.equal(dsReasoner?.currency, 'CNY')
  assert.equal(dsReasoner?.input, 9)
  assert.equal(dsReasoner?.output, 27)
  assert.deepEqual({ ...dsReasoner?.offPeak }, { input: 4.5, cacheHit: 0.15, output: 13.5 })

  const dsChatLines = formatModelPriceLine(dsChat, k => dictionaries.zh[k] ?? k, 'CNY', 6.79)
  assert.deepEqual([...dsChatLines.lines], [
    '峰 · 未命中 ¥2 · 命中 ¥0.04 · 输出 ¥8',
    '谷 · 未命中 ¥1 · 命中 ¥0.02 · 输出 ¥4',
  ])
  const geminiLines = formatModelPriceLine(carbon, k => dictionaries.zh[k] ?? k, 'CNY', 6.79)
  assert.equal(geminiLines.lines.length, 1, 'Non-DeepSeek models must render a single price line')

  // Non-live catalog may still carry Gemini's Flex "offPeak" tier; it must be stripped.
  const flexLookup = resolvePricingLookup({
    source: 'builtin',
    rate: 6.79,
    catalog: [{
      key: 'gemini-4-neon',
      price: { currency: 'USD', input: 3, cacheHit: 0.15, output: 15, offPeak: { input: 1.5, cacheHit: 0.075, output: 7.5 } },
    }],
  }, [])
  const flexNeon = lookupModelPrice(flexLookup.map, 'gemini-4-neon', flexLookup.aliases)
  assert.equal(flexNeon?.input, 3)
  assert.equal(flexNeon?.offPeak, undefined)

  for (const dsFlashId of ['flash', 'deepseek-flash', 'deepseek-v4.1-flash']) {
    const p = lookupModelPrice(officialLookup.map, dsFlashId, officialLookup.aliases)
    assert.equal(p?.currency, 'CNY', `${dsFlashId} must keep CNY currency despite extraModels`)
    assert.equal(p?.input, 2)
    assert.deepEqual({ ...p?.offPeak }, { input: 1, cacheHit: 0.02, output: 4 }, `${dsFlashId} must keep offPeak`)
  }
  for (const dsProId of ['pro', 'deepseek-v4-pro']) {
    const p = lookupModelPrice(officialLookup.map, dsProId, officialLookup.aliases)
    assert.equal(p?.currency, 'CNY', `${dsProId} must keep CNY currency despite extraModels`)
    assert.equal(p?.input, 9)
    assert.deepEqual({ ...p?.offPeak }, { input: 4.5, cacheHit: 0.15, output: 13.5 }, `${dsProId} must keep offPeak`)
  }

  const dsSg = lookupModelPrice(officialLookup.map, 'deepseek-v4.1-flash-sg', officialLookup.aliases)
  assert.equal(dsSg?.currency, 'CNY')
  assert.equal(dsSg?.input, 2)

  const glm54 = lookupModelPrice(officialLookup.map, 'glm-5-4', officialLookup.aliases)
  assert.equal(glm54?.currency, 'CNY')
  assert.equal(glm54?.input, 8)
  assert.equal(glm54?.output, 28)

  const minimaxM4 = lookupModelPrice(officialLookup.map, 'minimax/m4', officialLookup.aliases)
  assert.equal(minimaxM4?.currency, 'USD')
  assert.equal(minimaxM4?.input, 0.8)

  const kimiK31 = lookupModelPrice(officialLookup.map, 'kimi-k3-1', officialLookup.aliases)
  assert.equal(kimiK31?.currency, 'CNY')
  assert.equal(kimiK31?.input, 13)

  const hy4std = lookupModelPrice(officialLookup.map, 'hy4std', officialLookup.aliases)
  assert.equal(hy4std?.currency, 'CNY')
  assert.equal(hy4std?.input, 6)

  const hy4free = lookupModelPrice(officialLookup.map, 'hy4flash-free', officialLookup.aliases)
  assert.equal(hy4free?.input, 0)
  assert.equal(hy4free?.output, 0)
}

{
  const { resolvePricingLookup, providerPrice, enrichUsageView } = mod.__internals
  const model = {id: 'deepseek-chat'}
  const doc = {providerPrices: {openrouter: {'deepseek-chat': {input: 3, output: 8, cacheHit: 1}},
    'opencode-go': {'deepseek-chat': {input: 0, output: 0, cacheHit: 0}}}}
  const lookup = resolvePricingLookup(doc, [])
  assert.equal(providerPrice(lookup, 'openrouter', model).input, 3)
  assert.equal(providerPrice(lookup, 'openrouter', model).offPeak, undefined)
  assert.equal(providerPrice(lookup, 'opencode-go', model).input, 0)
  assert.equal(providerPrice(lookup, 'deepseek-account', model).offPeak.input, 1)
  assert.equal(providerPrice(lookup, 'openrouter', {...model, cost: {input: 7, output: 9}}).input, 7)
  const custom = resolvePricingLookup(doc, [{origin:'direct:openrouter', key:model.id, input: 4}])
  assert.equal(providerPrice(custom, 'openrouter', model).input, 4)
  assert.equal(providerPrice(custom, 'opencode-go', model).input, 0)
  const view = enrichUsageView({providerId:'openrouter', days:[{models:{'deepseek-chat':{input:1e6}}}]}, doc, [], 'USD')
  assert.equal(view.days[0].cost, 3)
}
console.log('client.test.mjs: all assertions passed')
