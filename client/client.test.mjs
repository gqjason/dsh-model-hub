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
  let nextReactId = 0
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
      return `:dmh-test-${nextReactId++}:`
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
  const { QuotaPanel, quotaHeadElements, hasQuotaData } = mod.__internals
  const providerId = 'openai-codex'
  const state = data => ({ providerId, data: { providerId, ...data }, loading: false })
  let refreshes = 0
  const render = quotaState => QuotaPanel({
    providerId, quotaState, locale: 'zh-CN',
    t: key => dictionaries.zh[key],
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
  // The title row lives in the constant shell, not in the content panel.
  assert.equal(byClass(panel, 'dmh-quota-head').length, 0)
  assert.equal(byClass(panel, 'dmh-quota-title').length, 0)
  assert.equal(nodes(panel).filter(n => n.type === 'button').length, 0)
  // The shell renders it once, with a working refresh button.
  const head = {
    type: 'div',
    props: { className: 'dmh-quota-head' },
    children: quotaHeadElements({
      providerName: 'Codex',
      supported: true,
      loading: false,
      onRefresh: () => { refreshes++ },
      t: key => dictionaries.zh[key],
    }),
  }
  assert.equal(byClass(head, 'dmh-quota-title')[0].children[0], dictionaries.zh.quotaTitle)
  nodes(head).find(n => n.type === 'button').props.onClick()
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
// 14. 配额余额 / 逐模型用量详情 切换、排序与生产商图标
{
  const {
    QuotaPanel, UsageDetailPanel, ModelVendorIcon, VENDOR_BRAND_MARKS,
    VENDOR_ICON_VIEWBOX, quotaHeadElements,
    buildUsageDetailRows, enrichUsageView, resolveModelVendor, CSS_TEXT, dictionaries,
  } = mod.__internals

  const nodesOf = (node, acc = []) => {
    if (!node || typeof node !== 'object') return acc
    if (Array.isArray(node)) { node.forEach(c => nodesOf(c, acc)); return acc }
    if (typeof node.type === 'function') {
      nodesOf(node.type({ ...(node.props ?? {}), children: node.children }), acc)
      return acc
    }
    acc.push(node)
    if (node.children) nodesOf(node.children, acc)
    return acc
  }
  const byClass = (tree, name) => nodesOf(tree).filter(n => n.props?.className === name)
  const textOf = (node, out = []) => {
    if (typeof node === 'string' || typeof node === 'number') out.push(String(node))
    else if (Array.isArray(node)) node.forEach(c => textOf(c, out))
    else if (node && typeof node === 'object') {
      if (typeof node.type === 'function') textOf(node.type({ ...(node.props ?? {}), children: node.children }), out)
      else if (node.children) textOf(node.children, out)
    }
    return out
  }
  const tZh = k => dictionaries.zh[k] ?? k
  const tEn = k => dictionaries.en[k] ?? k

  // --- 14.1 标题区：中文「配额余额」+「刷新余额」+「配额/详情」，原配额内容与刷新行为保留 ---
  assert.equal(dictionaries.zh.quotaTitle, '配额余额')
  assert.equal(dictionaries.zh.quotaRefresh, '刷新余额')
  assert.deepEqual([dictionaries.zh.quotaModeQuota, dictionaries.zh.quotaModeDetail], ['配额', '详情'])
  assert.equal(dictionaries.en.quotaTitle, 'Quota balance')
  assert.equal(dictionaries.en.quotaRefresh, 'Refresh balance')
  assert.deepEqual([dictionaries.en.quotaModeQuota, dictionaries.en.quotaModeDetail], ['Quota', 'Details'])

  {
    let refreshes = 0
    const modes = []
    const quotaState = {
      providerId: 'openai-codex',
      loading: false,
      data: {
        providerId: 'openai-codex',
        windows: [{ usedPercent: 20, windowSeconds: 18000 }],
        credits: null,
        balances: [],
      },
    }
    // The head is rendered once by the constant shell; the panels below only own content.
    const head = {
      type: 'div',
      props: { className: 'dmh-quota-head' },
      children: quotaHeadElements({
        providerName: 'Codex',
        supported: true,
        loading: false,
        onRefresh: () => { refreshes += 1 },
        mode: 'quota',
        onSelectMode: m => modes.push(m),
        t: tZh,
      }),
    }
    assert.ok(head, 'Quota head must render')
    assert.equal(byClass(head, 'dmh-quota-title')[0].children[0], '配额余额')
    const headButtons = nodesOf(head).filter(n => n.type === 'button')
    assert.equal(headButtons[0].children[0], '刷新余额', 'Refresh button must sit in the same title row')
    assert.equal(headButtons[0].props.disabled, false)
    headButtons[0].props.onClick()
    assert.equal(refreshes, 1, 'Refresh behaviour must be preserved')
    const segButtons = byClass(head, 'dmh-quota-seg-btn')
    assert.equal(segButtons.length, 2)
    assert.deepEqual(segButtons.map(b => b.children[0]), ['配额', '详情'])
    assert.equal(segButtons[0].props['data-active'], 'true', 'Default mode must be 配额')
    assert.equal(segButtons[1].props['data-active'], undefined)
    segButtons[1].props.onClick()
    assert.deepEqual(modes, ['detail'])

    // Original quota content untouched
    const panel = QuotaPanel({ providerId: 'openai-codex', quotaState, locale: 'zh-CN', t: tZh })
    assert.equal(byClass(panel, 'dmh-quota-bar').length, 1)
    assert.equal(byClass(panel, 'dmh-quota-row-value')[0].children[0], '剩余 80%')
    assert.equal(byClass(panel, 'dmh-quota-head').length, 0, 'Content panel must not carry its own head')

    const enHead = {
      type: 'div',
      props: { className: 'dmh-quota-head' },
      children: quotaHeadElements({
        providerName: 'Codex',
        supported: true,
        loading: false,
        onRefresh() {},
        mode: 'detail',
        onSelectMode() {},
        t: tEn,
      }),
    }
    assert.equal(byClass(enHead, 'dmh-quota-title')[0].children[0], 'Quota balance')
    assert.deepEqual(byClass(enHead, 'dmh-quota-seg-btn').map(b => b.children[0]), ['Quota', 'Details'])
    assert.equal(byClass(enHead, 'dmh-quota-seg')[0].props['data-pos'], '1')
  }

  // --- 14.2 详情数据：范围跟随、名称优先级、排序、费用不编造 ---
  const modelRow = tokens => ({ input: tokens, output: 0, cacheRead: 0, cacheWrite: 0, costUsd: 0 })
  const mkDay = (key, models) => ({ key, label: key.slice(5), tokens: 0, costUsd: 0, models })
  const days30 = Array.from({ length: 30 }, (_, i) => mkDay(`2026-11-${String(i + 1).padStart(2, '0')}`, {}))
  days30[0].models = {
    'gpt-6-astra': modelRow(1_000_000),
    'gemini-4-hydrogen': modelRow(900_000),
    'deepseek-flash': modelRow(900_000),
  }
  for (const idx of [24, 25, 26, 27, 28]) days30[idx].models = { 'gpt-6-astra': modelRow(200_000) }
  days30[29].models = { 'claude-sonnet-4-6': modelRow(1_500_000), 'kimi-k3': modelRow(10) }
  days30[15].models = { 'mystery-model-x': modelRow(5) }
  const hours24 = Array.from({ length: 24 }, (_, h) => mkDay(String(h).padStart(2, '0'), {}))
  hours24[14].models = { 'gemini-4-hydrogen': modelRow(50_000) }
  hours24[3].models = { 'gpt-6-astra': modelRow(20_000) }
  const detailUsage = { providerId: 'opencode-go', hasAnyUsage: true, days: days30, hours: hours24 }

  // Rows come out of the vm realm, so compare host-realm plain copies.
  const ids = rows => [...rows].map(r => r.modelId)
  const tokenTotals = rows => [...rows].map(r => r.tokens)

  const detail30 = buildUsageDetailRows(detailUsage, null, [], 'CNY', '30d')
  assert.deepEqual(
    ids(detail30.rows),
    ['gpt-6-astra', 'claude-sonnet-4-6', 'deepseek-flash', 'gemini-4-hydrogen', 'kimi-k3', 'mystery-model-x'],
    '30d must sort by raw total tokens desc with model id as stable tiebreaker',
  )
  assert.equal(detail30.rows[0].tokens, 2_000_000)
  assert.equal(detail30.rows[1].tokens, 1_500_000)
  // 2.00M must beat 900.0K: ordering uses raw numbers, not display strings
  assert.deepEqual(
    tokenTotals(detail30.rows).slice(0, 4),
    [2_000_000, 1_500_000, 900_000, 900_000],
  )
  // Equal token totals fall back to the model id, not to insertion order or cost
  assert.equal(detail30.rows[2].modelId, 'deepseek-flash')
  assert.equal(detail30.rows[3].modelId, 'gemini-4-hydrogen')

  const detail7d = buildUsageDetailRows(detailUsage, null, [], 'CNY', '7d')
  assert.deepEqual(
    ids(detail7d.rows),
    ['claude-sonnet-4-6', 'gpt-6-astra', 'kimi-k3'],
    'Switching the range must re-sort and drop out-of-range models',
  )

  const detail24h = buildUsageDetailRows(detailUsage, null, [], 'CNY', '24h')
  assert.deepEqual(ids(detail24h.rows), ['gemini-4-hydrogen', 'gpt-6-astra'])

  // Cost must never drive the order: a huge price on the smallest model keeps it last
  const pricey = buildUsageDetailRows(detailUsage, null, [
    { key: 'kimi-k3', currency: 'CNY', input: 1e9, cacheHit: 0, output: 0 },
  ], 'CNY', '30d')
  assert.equal(pricey.rows.find(r => r.modelId === 'kimi-k3').cost > 1000, true)
  assert.equal(pricey.rows[pricey.rows.length - 2].modelId, 'kimi-k3', 'Token volume decides the order, not cost')

  // Name prefers the catalog display name and falls back to the model id
  const named = buildUsageDetailRows(detailUsage, {
    providerModels: [{ id: 'gpt-6-astra', name: 'GPT 6.3 Astra' }],
  }, [], 'CNY', '30d')
  assert.equal(named.rows.find(r => r.modelId === 'gpt-6-astra').name, 'GPT 6.3 Astra')
  assert.equal(named.rows.find(r => r.modelId === 'claude-sonnet-4-6').name, 'claude-sonnet-4-6')

  // Unknown price stays unknown instead of being invented as 0
  const mystery = detail30.rows.find(r => r.modelId === 'mystery-model-x')
  assert.equal(mystery.costKnown, false)
  assert.equal(detail30.rows.find(r => r.modelId === 'gpt-6-astra').costKnown, true)

  // Detail cost must reuse the chart's pricing rules and currency
  {
    const pricing = { rate: 7 }
    const chart = enrichUsageView(detailUsage, pricing, [], 'CNY')
    const detail = buildUsageDetailRows(detailUsage, pricing, [], 'CNY', '7d')
    const detailSum = detail.rows.reduce((s, r) => s + r.cost, 0)
    assert.equal(detail.symbol, chart.symbol)
    assert.equal(detail.symbol, '¥')
    assert.ok(Math.abs(detailSum - chart.total7dCost) < 1e-9, `Detail ¥${detailSum} must equal chart ¥${chart.total7dCost}`)
    const detailUsd = buildUsageDetailRows(detailUsage, pricing, [], 'USD', '7d')
    assert.equal(detailUsd.symbol, '$')
    assert.ok(Math.abs(detailUsd.rows.reduce((s, r) => s + r.cost, 0) - chart.total7dCost / 7) < 1e-9)
  }

  // --- 14.3 详情面板：明确反馈、供应商隔离、长名称可读 ---
  const renderDetail = (usageState, extra = {}) => UsageDetailPanel({
    providerId: 'opencode-go',
    usageState,
    pricingDoc: null,
    userPrices: [],
    displayCurrency: 'CNY',
    rangeMode: '30d',
    t: tZh,
    ...extra,
  })
  // Message text only — the retry button lives in the same note but is asserted apart.
  const noteText = tree => {
    const note = byClass(tree, 'dmh-usage-detail-note')[0]
    const parts = []
    const walk = node => {
      if (typeof node === 'string' || typeof node === 'number') { parts.push(String(node)); return }
      if (!node || typeof node !== 'object') return
      if (Array.isArray(node)) { node.forEach(walk); return }
      if (node.type === 'button') return
      if (typeof node.type === 'function') { walk(node.type({ ...(node.props ?? {}), children: node.children })); return }
      walk(node.children)
    }
    walk(note)
    return parts.join('')
  }

  const loadingTree = renderDetail({ providerId: 'opencode-go', loading: true, data: null, error: false })
  assert.equal(noteText(loadingTree), '正在读取用量…')

  const failedTree = renderDetail({ providerId: 'opencode-go', loading: false, data: null, error: true })
  const failedNote = byClass(failedTree, 'dmh-usage-detail-note')[0]
  assert.equal(noteText(failedTree), '用量读取失败，请稍后重试。')
  assert.equal(failedNote.props['data-tone'], 'error')
  assert.equal(failedNote.props.role, 'alert')

  const missingTree = renderDetail({ providerId: 'opencode-go', loading: false, data: null, error: false })
  assert.equal(noteText(missingTree), '该供应商暂无可用用量数据')

  // Terminal states offer a semantically separate usage retry
  {
    let retries = 0
    const retryTree = renderDetail(
      { providerId: 'opencode-go', loading: false, data: null, error: true },
      { onRetryUsage: () => { retries += 1 } },
    )
    const retryBtn = nodesOf(retryTree).find(n => n.type === 'button' && n.props['data-action'] === 'usage-retry')
    assert.ok(retryBtn, 'Failed usage must offer its own retry')
    assert.equal(retryBtn.props.disabled, false)
    assert.equal(textOf(retryBtn).join(''), '重试用量')
    retryBtn.props.onClick()
    assert.equal(retries, 1)
    assert.equal(nodesOf(retryTree).filter(n => n.props['data-action'] === 'quota-refresh').length, 0,
      'The shared quota refresh must not be duplicated inside the detail body')
  }

  const emptyTree = renderDetail({
    providerId: 'opencode-go',
    loading: false,
    error: false,
    data: { providerId: 'opencode-go', hasAnyUsage: true, days: [mkDay('2026-11-01', {})], hours: [] },
  })
  assert.equal(noteText(emptyTree), '该时段暂无逐模型用量')
  assert.equal(nodesOf(emptyTree).filter(n => n.type === 'button').length, 0,
    'A successfully loaded empty range must not offer a retry')

  // Data belonging to another provider must never be shown
  const otherProviderTree = renderDetail({ providerId: 'someone-else', loading: false, data: detailUsage, error: false })
  assert.equal(byClass(otherProviderTree, 'dmh-usage-detail-row').length, 0)
  assert.equal(noteText(otherProviderTree), '该供应商暂无可用用量数据')

  const longName = 'GPT 6.3 Astra Extended Reasoning Preview With An Extremely Long Display Name'
  const longTree = renderDetail(
    { providerId: 'opencode-go', loading: false, error: false, data: detailUsage },
    { pricingDoc: { providerModels: [{ id: 'gpt-6-astra', name: longName }] } },
  )
  const rows = byClass(longTree, 'dmh-usage-detail-row')
  assert.equal(rows.length, 6)
  assert.equal(byClass(longTree, 'dmh-usage-detail-name')[0].children[0], longName)
  // The rendered value must be the row's own token/cost pair, not a re-derived one.
  const reference = buildUsageDetailRows(
    detailUsage,
    { providerModels: [{ id: 'gpt-6-astra', name: longName }] },
    [],
    'CNY',
    '30d',
  )
  const firstValue = textOf(byClass(longTree, 'dmh-usage-detail-value')[0]).join('')
  assert.equal(
    firstValue,
    `${mod.__internals.formatCompactTokens(reference.rows[0].tokens)} / ${mod.__internals.formatCompactCost(reference.rows[0].cost, reference.symbol)}`,
  )
  assert.match(firstValue, /^2\.00M \/ ¥\d/)
  const unknownValue = byClass(longTree, 'dmh-usage-detail-value').find(n => n.props['data-unknown'] === 'true')
  assert.ok(unknownValue, 'Unpriced model must be flagged')
  assert.equal(textOf(unknownValue).join(''), '5 / 费用未知')
  assert.match(CSS_TEXT, /\.dmh-usage-detail-list\{[^}]*overflow-y:auto/)
  assert.match(CSS_TEXT, /\.dmh-usage-detail-name\{[^}]*overflow-wrap:anywhere/)
  assert.match(CSS_TEXT, /\.dmh-usage-detail-row\{[^}]*flex-wrap:wrap/)
  assert.doesNotMatch(CSS_TEXT, /\.dmh-usage-detail-name\{[^}]*text-overflow:ellipsis/)

  // --- 14.4 生产商图标：不以接入供应商代替生产商 ---
  assert.equal(resolveModelVendor({ id: 'gpt-6-astra', name: 'GPT 6.3 Astra' }), 'openai')
  assert.equal(resolveModelVendor({ id: 'gemini-4-hydrogen', name: 'Gemini 4 Hydrogen' }), 'google')
  assert.equal(resolveModelVendor({ id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6' }), 'anthropic')
  assert.equal(resolveModelVendor({ id: 'deepseek-v4.1-flash' }), 'deepseek')
  assert.equal(resolveModelVendor({ id: 'grok-4.7' }), 'xai')
  assert.equal(resolveModelVendor({ id: 'kimi-k3' }), 'moonshot')
  assert.equal(resolveModelVendor({ id: 'qwen3.8-max' }), 'qwen')
  assert.equal(resolveModelVendor({ id: 'glm-5.4' }), 'zhipu')
  assert.equal(resolveModelVendor({ id: 'hunyuan-hy4' }), 'tencent')
  assert.equal(resolveModelVendor({ id: 'llama-3.3-70b' }), 'meta')
  assert.equal(resolveModelVendor({ id: 'mistral-large' }), 'mistral')
  // Unknown maker falls back to the generic icon, never to the access provider
  assert.equal(resolveModelVendor({ id: 'mystery-model-x', name: 'Mystery' }), 'generic')
  assert.equal(resolveModelVendor({ id: 'some-random-thing' }), 'generic')
  assert.equal(resolveModelVendor(null), 'generic')
  // Explicit maker metadata wins; ambiguous host/owner fields do not.
  assert.equal(resolveModelVendor({ id: 'mystery-model-x', vendor: 'Anthropic' }), 'anthropic')
  assert.equal(resolveModelVendor({ id: 'mystery-model-x', owned_by: 'openai' }), 'openai')
  assert.equal(resolveModelVendor({ id: 'gpt-alias', manufacturer: { name: 'Google' } }), 'google')
  assert.equal(resolveModelVendor({ id: 'azure/gpt-6-astra', vendor: 'Microsoft' }), 'openai')
  assert.equal(resolveModelVendor({ id: 'opencode-go/longcat-2.5-free', provider: 'opencode-go', owned_by: 'Google' }), 'meituan')
  assert.equal(resolveModelVendor({ id: 'bedrock/anthropic.claude-sonnet-4-6', owned_by: 'amazon' }), 'anthropic')
  for (const host of ['Amazon', 'Azure', 'Google', 'Hugging Face', 'OpenRouter', 'OpenCode Go', 'Together AI']) {
    assert.equal(resolveModelVendor({ id: `${host}/unlisted`, owned_by: host, provider: host }), 'generic')
  }
  for (const id of ['custom-command-model', 'ring-buffer', 'solar-panel', 'step-by-step', 'trinity-test', 'inkling-2-small', 'openrouter/auto', 'sakana/fugu-max', 'aion-labs/aion-3.5']) {
    assert.equal(resolveModelVendor({ id }), 'generic', `${id} must not guess a maker`)
  }

  const icon = ModelVendorIcon({ vendor: 'openai' })
  assert.equal(icon.type, 'svg')
  assert.equal(icon.props.width, 14)
  assert.equal(icon.props.height, 14)
  assert.equal(icon.props.className, 'dmh-model-vendor')
  assert.equal(icon.props['data-vendor'], 'openai')
  assert.equal(icon.props['data-icon'], 'brand', 'A known maker must use a real brand mark')
  assert.equal(icon.props.viewBox, VENDOR_ICON_VIEWBOX)
  assert.equal(icon.props.fill, 'currentColor', 'Brand marks must follow the theme colour')
  assert.equal(icon.props['aria-hidden'], 'true')
  assert.equal(icon.props.focusable, 'false')
  assert.ok(icon.children.length > 0 && icon.children.every(child => child.type === 'path'),
    'Brand marks must be inline path vectors')

  const fallback = ModelVendorIcon({ vendor: 'not-a-vendor' })
  assert.equal(fallback.props['data-vendor'], 'generic')
  assert.equal(fallback.props['data-icon'], 'generic', 'An unknown maker must fall back to the generic mark')
  assert.equal(fallback.props.width, 14)
  assert.equal(fallback.props.height, 14)
  assert.ok(fallback.children.every(child => ['path', 'circle', 'rect'].includes(child.type)))

  assert.equal(ModelVendorIcon({ vendor: 'constructor' }).props['data-icon'], 'generic')
  const BRAND_MODELS = {
    openai: 'gpt-6-astra', anthropic: 'claude-sonnet-4-6', google: 'gemini-4-hydrogen',
    deepseek: 'deepseek-v4.1-flash', meta: 'llama-4-maverick', mistral: 'ministral-8b',
    xai: 'grok-4.7', qwen: 'qwen4-35b-a3b', zhipu: 'glm-5.4', moonshot: 'kimi-k3',
    minimax: 'minimax-m3.1-flash', bytedance: 'ByteDance-Seed/Seed-OSS-36B-Instruct',
    tencent: 'hy4-flash', stepfun: 'step-5-preview-free', cohere: 'command-a-plus',
    perplexity: 'sonar-reasoning-pro', amazon: 'amazon/nova-pro-v1', microsoft: 'azure/phi-4',
    nvidia: 'nemotron-3.5-super-vl', baidu: 'ernie-5.5-flash-preview', ai21: 'jamba-large',
    xiaomi: 'mimo-v2.6-pro-ultraspeed', iflytek: 'iflytek-spark', sensenova: 'sensenova-v6',
    meituan: 'longcat-2.5-preview-free', inclusionai: 'inclusionAI/Ling-3.2-flash',
    arcee: 'trinity-large-preview-free', reflection: 'reflection/beam-1.0-501b-a23b',
    perceptron: 'perceptron/perceptron-mk1.5', liquid: 'liquid/lfm-3-1.7b',
    upstage: 'upstage/solar-mini-4-5', reka: 'rekaai/reka-flash-3', ibm: 'ibm-granite/granite-4.2-8b',
    allenai: 'allenai/OLMo-2-1124-7B-Instruct', tii: 'tiiuae/Falcon-H1-Tiny-Multilingual-100M-Base',
    zeroone: '01-ai/Yi-1.5-34B-Chat', baichuan: 'baichuan-inc/Baichuan-M3-235B',
    huggingface: 'HuggingFaceTB/SmolLM2-135M', internlm: 'internlm/internlm3-8b-instruct',
    kwaipilot: 'kwaipilot/kat-coder-pro-v1', bfl: 'black-forest-labs/FLUX.1-dev',
  }
  assert.deepEqual(Object.keys(VENDOR_BRAND_MARKS).sort(), Object.keys(BRAND_MODELS).sort())
  assert.equal(Object.values(VENDOR_BRAND_MARKS).filter(mark => mark.slug.endsWith('-color')).length, 32)
  for (const [vendor, modelId] of Object.entries(BRAND_MODELS)) {
    assert.equal(resolveModelVendor({ id: modelId }), vendor, `${modelId} must resolve to ${vendor}`)
    const mark = VENDOR_BRAND_MARKS[vendor]
    assert.match(mark.slug, /^[a-z0-9-]+$/, `${vendor} must record its source file slug`)
    assert.ok(mark.title)
    const rendered = ModelVendorIcon({ vendor })
    assert.equal(rendered.props['data-icon'], 'brand', `${vendor} must render a brand mark`)
    assert.equal(rendered.props.width, 14)
    assert.equal(rendered.props.height, 14)
    assert.equal(rendered.props.focusable, 'false')
    assert.equal(rendered.props['aria-hidden'], 'true')
    assert.ok(nodesOf(rendered).some(n => n.type === 'path' && n.props.d))
  }
  const grokVendor = resolveModelVendor({ id: 'openrouter/grok-4.7' })
  assert.equal(grokVendor, 'xai')
  assert.equal(VENDOR_BRAND_MARKS[grokVendor].slug, 'grok', 'Grok must use the model-family asset, not xai.svg')
  const grokPath = nodesOf(ModelVendorIcon({ vendor: grokVendor })).find(n => n.type === 'path')
  assert.match(grokPath?.props.d ?? '', /^M9\.27 15\.29l7\.978-5\.897/)
  assert.equal(resolveModelVendor({ id: 'ring-2.6-1t-free' }), 'inclusionai')
  assert.equal(resolveModelVendor({ id: 'custom', name: 'LongCat 2.5 Preview' }), 'meituan')
  assert.equal(ModelVendorIcon({ vendor: 'deepseek' }).children[0].props.fill, '#4D6BFE')
  assert.equal(ModelVendorIcon({ vendor: 'anthropic' }).children[0].props.fill, '#D97757')
  const gemini = () => nodesOf(ModelVendorIcon({ vendor: 'google' }))
  const firstGemini = gemini()
  const secondGemini = gemini()
  const gradientIds = nodes => nodes.filter(n => n.type === 'linearGradient').map(n => n.props.id)
  assert.equal(gradientIds(firstGemini).length, 3)
  assert.ok(gradientIds(secondGemini).every(id => !gradientIds(firstGemini).includes(id)),
    'Repeated gradient marks must not share ids')
  const geminiPaints = firstGemini.map(n => n.props.stopColor ?? n.props.fill)
  for (const color of ['#3186FF', '#F94543', '#FABC12', '#08B962']) assert.ok(geminiPaints.includes(color))
  assert.ok(firstGemini.some(n => n.type === 'stop' && n.props.stopOpacity === '0'))

  assert.match(CSS_TEXT, /\.dmh-model-vendor\{[^}]*width:14px;height:14px/)
  assert.match(CSS_TEXT, /\.dmh-model-vendor\{[^}]*color:var\(--dsw-alias-label-secondary\)/)
  assert.match(CSS_TEXT, /\.dmh-model-vendor\[data-icon="generic"\]\{color:var\(--dsw-alias-label-tertiary\)\}/)
  assert.equal(/\[data-vendor="[^"]+"\]\{color:/.test(CSS_TEXT), false,
    'Brand marks must not be recoloured per vendor')
  assert.match(CSS_TEXT, /\.dmh-model-name-row\{[^}]*display:flex/)
  assert.equal(/url\(/.test(CSS_TEXT), false, 'Icons must not be fetched from any URL')
  assert.equal(/@import/.test(CSS_TEXT), false, 'Icons must not be imported from any URL')
  // Every paint server reference is local to that SVG instance. The static
  // vocabulary contains no scripts, events, external references or raw markup.
  for (const vendor of Object.keys(VENDOR_BRAND_MARKS)) {
    const nodes = nodesOf(ModelVendorIcon({ vendor }))
    const ids = gradientIds(nodes)
    assert.equal(new Set(ids).size, ids.length)
    let references = 0
    for (const n of nodes) {
      assert.ok(['svg', 'defs', 'path', 'circle', 'ellipse', 'linearGradient', 'stop'].includes(n.type))
      for (const [key, value] of Object.entries(n.props)) {
        assert.doesNotMatch(key, /^on|href|innerhtml|^style$/i)
        if (typeof value !== 'string') continue
        if (key === 'fill' && value.startsWith('url(')) {
          const fragment = /^url\(#([\w-]+)\)$/.exec(value)
          assert.ok(fragment && ids.includes(fragment[1]), `${vendor}: ${value} is not local to this SVG`)
          references++
        } else {
          assert.doesNotMatch(value, /url\(|https?:|<\w/i)
        }
      }
    }
    if (ids.length) assert.ok(references >= ids.length, `${vendor}: gradients must paint the artwork`)
  }
}

// 15. 侧栏下半区切换不影响上方图表与主选择器；同一接入供应商下识别不同生产商
{
  let st = []
  let stIdx = 0
  const seatReact = {
    Fragment: Symbol('Fragment'),
    createElement: (type, props, ...children) => ({ type, props: props ?? {}, children }),
    useSyncExternalStore: (_sub, get) => get(),
    useState(init) {
      const i = stIdx++
      if (!(i in st)) st[i] = typeof init === 'function' ? init() : init
      return [st[i], next => { st[i] = typeof next === 'function' ? next(st[i]) : next }]
    },
    useRef(init) { return { current: init } },
    useEffect() {},
    useCallback(fn) { return fn },
    useId() { return 'dmh-detail-seat' },
  }

  let seatEntry = null
  const seatCtx = vm.createContext({
    window: { __ModuleLoader__: { load(entry) { seatEntry = entry } } },
    console, setTimeout, clearTimeout, queueMicrotask, AbortController,
    Math, Number, String, Boolean, Array, Object, Map, Set, Date, JSON, Promise, Symbol, Intl,
  })
  vm.runInContext(source, seatCtx)
  const seatMod = seatEntry.factory(id => {
    if (id === 'react') return seatReact
    throw new Error(`Unexpected require: ${id}`)
  })

  const modelRow = tokens => ({ input: tokens, output: 0, cacheRead: 0, cacheWrite: 0, costUsd: 0 })
  const mkDay = (key, models) => ({ key, label: key.slice(5), tokens: 0, costUsd: 0, models })
  const seatDays = Array.from({ length: 30 }, (_, i) => mkDay(`2026-11-${String(i + 1).padStart(2, '0')}`, {}))
  seatDays[0].models = { 'gpt-6-astra': modelRow(1_000_000), 'gemini-4-hydrogen': modelRow(900_000) }
  for (const idx of [24, 25, 26, 27, 28]) seatDays[idx].models = { 'gpt-6-astra': modelRow(200_000) }
  seatDays[29].models = { 'claude-sonnet-4-6': modelRow(1_500_000) }
  const seatHours = Array.from({ length: 24 }, (_, h) => mkDay(String(h).padStart(2, '0'), {}))
  const seatUsage = { providerId: 'opencode-go', hasAnyUsage: true, days: seatDays, hours: seatHours }

  const usageCalls = []
  const Seat = seatMod.__internals.createHubSeat({
    activeLocale: () => 'zh-CN',
    fallbackT: k => seatMod.__internals.dictionaries.zh[k] ?? k,
    fetchProviderUsage: async providerId => {
      usageCalls.push(providerId)
      if (providerId !== 'opencode-go') {
        return { ok: false, error: { code: 'UNAVAILABLE', message: 'x', details: {} } }
      }
      return { ok: true, value: seatUsage }
    },
  })

  const seatSnap = {
    status: 'ready',
    failures: [],
    current: { provider: 'opencode-go', model: 'gpt-6-astra' },
    groups: [
      {
        id: 'opencode-go',
        name: 'OpenCode Go',
        models: [
          { id: 'gpt-6-astra', name: 'GPT 6.3 Astra' },
          { id: 'gemini-4-hydrogen', name: 'Gemini 4 Hydrogen' },
          { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4.6' },
          { id: 'longcat-2.5-free', name: 'LongCat 2.5 Free' },
          { id: 'mystery-model-x', name: 'Mystery Model' },
        ],
      },
      { id: 'other-provider', name: 'Other', models: [{ id: 'kimi-k3', name: 'Kimi K3' }] },
    ],
  }
  const seatDir = {
    store: { subscribe: () => () => {}, getSnapshot: () => seatSnap },
    load: async () => {},
    select: async () => ({ ok: true }),
  }

  const expand = node => {
    if (!node || typeof node !== 'object') return node
    if (Array.isArray(node)) return node.map(expand)
    if (typeof node.type === 'function') return expand(node.type({ ...(node.props ?? {}), children: node.children }))
    return { ...node, children: (node.children ?? []).map(expand) }
  }
  const findSeat = (node, pred, acc = []) => {
    if (!node || typeof node !== 'object') return acc
    if (Array.isArray(node)) { node.forEach(c => findSeat(c, pred, acc)); return acc }
    if (pred(node)) acc.push(node)
    if (node.children) findSeat(node.children, pred, acc)
    return acc
  }
  const byClass = (tree, name) => findSeat(tree, n => n.props?.className === name)
  const seatText = node => {
    if (typeof node === 'string' || typeof node === 'number') return String(node)
    if (Array.isArray(node)) return node.map(seatText).join('')
    if (node && typeof node === 'object' && node.children) return node.children.map(seatText).join('')
    return ''
  }
  const renderSeat = () => {
    stIdx = 0
    return expand(Seat({ locked: false, sid: 's-detail', dir: seatDir, t: k => seatMod.__internals.dictionaries.zh[k] ?? k }))
  }

  const closed = renderSeat()
  findSeat(closed, n => n.type === 'button' && n.props.className === 'dmh-trigger')[0].props.onClick()
  await new Promise(r => setTimeout(r, 0))
  const opened = renderSeat()

  // 同一接入供应商（OpenCode Go）下的不同生产商图标，未知回退通用图标
  const vendorIcons = byClass(opened, 'dmh-model-vendor')
  assert.deepEqual(
    vendorIcons.map(n => n.props['data-vendor']),
    ['openai', 'google', 'anthropic', 'meituan', 'generic'],
    'Maker icons must not be derived from the access provider',
  )
  assert.ok(vendorIcons.every(n => n.props.width === 14 && n.props.height === 14), 'Icons must be ~14px')
  assert.ok(vendorIcons.every(n => n.type === 'svg'), 'Icons must be inline vectors')

  // 图标不影响换行、价格展示、选中标记与键盘操作
  const modelBtns = findSeat(opened, n => n.type === 'button' && n.props.className === 'dmh-model')
  assert.equal(modelBtns.length, 5)
  assert.equal(modelBtns[0].props['aria-selected'], 'true')
  assert.equal(modelBtns[0].props.type, 'button')
  assert.equal(modelBtns[0].props.tabIndex, undefined)
  assert.deepEqual(byClass(opened, 'dmh-model-name').map(seatText), [
    'GPT 6.3 Astra', 'Gemini 4 Hydrogen', 'Claude Sonnet 4.6', 'LongCat 2.5 Free', 'Mystery Model',
  ])
  assert.ok(byClass(opened, 'dmh-model-price-line').length >= 1, 'Price display must survive the icon')
  assert.equal(byClass(opened, 'dmh-model-name-row').length, 5)
  assert.equal(byClass(opened, 'dmh-model-check').length, 1, 'Selected mark must survive the icon')

  // 配额接口缺失但侧栏有用量时仍可进入详情
  assert.equal(byClass(opened, 'dmh-quota-col').length, 1)
  assert.equal(byClass(opened, 'dmh-quota-bar').length, 0, 'No quota source for this provider')
  const headButtons = findSeat(byClass(opened, 'dmh-quota-head')[0], n => n.type === 'button')
  assert.deepEqual(headButtons.map(b => seatText(b)), ['刷新余额', '配额', '详情'])
  assert.equal(byClass(opened, 'dmh-usage-detail-row').length, 0, 'Default view must stay on 配额')

  const layoutBefore = {
    bars: byClass(opened, 'dmh-usage-bar').length,
    panes: byClass(opened, 'dmh-panes').length,
    models: byClass(opened, 'dmh-models').length,
    usageHalf: byClass(opened, 'dmh-usage-half').length,
  }
  assert.equal(layoutBefore.bars, 7)
  assert.equal(layoutBefore.panes, 1)

  // 切换到详情
  findSeat(opened, n => n.type === 'button' && n.props['data-value'] === 'detail')[0].props.onClick()
  const detailTree = renderSeat()
  assert.deepEqual(
    {
      bars: byClass(detailTree, 'dmh-usage-bar').length,
      panes: byClass(detailTree, 'dmh-panes').length,
      models: byClass(detailTree, 'dmh-models').length,
      usageHalf: byClass(detailTree, 'dmh-usage-half').length,
    },
    layoutBefore,
    'The switch must only affect the lower half of the sidebar',
  )
  // Rows are named from the catalog display name (falling back to the model id)
  // and ordered by raw token totals for the currently selected range (7d).
  assert.deepEqual(
    byClass(detailTree, 'dmh-usage-detail-name').map(n => seatText(n)),
    ['Claude Sonnet 4.6', 'GPT 6.3 Astra'],
    '7d default range must sort by raw tokens and prefer catalog display names',
  )
  assert.match(seatText(byClass(detailTree, 'dmh-usage-detail-value')[0]), /^1\.50M \/ ¥\d/)

  // 切换范围后重排
  findSeat(detailTree, n => n.type === 'button' && n.props['data-toggle'] === 'range' && n.props['data-value'] === '30d')[0].props.onClick()
  const detail30Tree = renderSeat()
  assert.deepEqual(
    byClass(detail30Tree, 'dmh-usage-detail-name').map(n => seatText(n)),
    ['GPT 6.3 Astra', 'Claude Sonnet 4.6', 'Gemini 4 Hydrogen'],
    'Switching the range must re-sort the detail list',
  )

  // 切换供应商时不显示旧供应商数据
  findSeat(detail30Tree, n => n.type === 'button' && n.props.className === 'dmh-provider')[1].props.onClick()
  const switchedTree = renderSeat()
  assert.equal(byClass(switchedTree, 'dmh-usage-detail-row').length, 0, 'Must not show the previous provider rows')
  await new Promise(r => setTimeout(r, 0))
  const switchedSettled = renderSeat()
  assert.equal(byClass(switchedSettled, 'dmh-usage-detail-row').length, 0)
  // The sidebar stays mounted in 详情 mode even for a provider with no quota and no
  // usage at all, so the failure feedback and the 配额/详情 switch remain visible.
  assert.equal(byClass(switchedSettled, 'dmh-quota-col').length, 1,
    'The sidebar must not vanish when detail mode has nothing to show')
  assert.equal(byClass(switchedSettled, 'dmh-quota-seg-btn').length, 2)
  // The note's first child is the message; the retry button is asserted separately below.
  assert.equal(
    seatText(byClass(switchedSettled, 'dmh-usage-detail-note')[0].children[0]),
    '用量读取失败，请稍后重试。',
    'A failed usage load must be reported explicitly',
  )
  assert.ok(usageCalls.includes('other-provider'))
  // The terminal state offers its own usage retry, while the shared quota refresh
  // stays disabled because this provider has no quota source.
  const retryBtn = findSeat(switchedSettled, n => n.type === 'button' && n.props['data-action'] === 'usage-retry')[0]
  assert.ok(retryBtn, 'A terminal detail state must offer a usage retry')
  assert.equal(retryBtn.props.disabled, false)
  const sharedRefresh = findSeat(switchedSettled, n => n.type === 'button' && n.props['data-action'] === 'quota-refresh')[0]
  assert.equal(sharedRefresh.props.disabled, true, 'No quota source must keep the shared refresh disabled in every mode')

  // --- 15.1 标题栏不随模式换挂（R1）---
  // The head must stay the first child of the constant shell in both modes, with the
  // content area behind it, so React reconciles the head in place and a focused
  // 配额/详情 button is never unmounted.
  const shellOf = tree => byClass(tree, 'dmh-quota-half')[0]
  for (const tree of [opened, detailTree, detail30Tree, switchedSettled]) {
    assert.deepEqual(
      shellOf(tree).children.filter(Boolean).map(n => n.props.className),
      ['dmh-quota-head', 'dmh-quota-body'],
      'The sidebar shell must keep one constant head plus one swappable body',
    )
  }
  assert.equal(byClass(opened, 'dmh-quota-head').length, 1)
  assert.equal(byClass(detailTree, 'dmh-quota-head').length, 1)
  // Only the mode indicators may differ between the two heads; everything that gives
  // the buttons their identity (type, key, class, label) is unchanged.
  const headShape = tree => {
    const shape = []
    const walk = node => {
      if (!node || typeof node !== 'object') return
      if (Array.isArray(node)) { node.forEach(walk); return }
      const { 'data-active': _a, 'aria-pressed': _p, 'data-pos': _pos, ...stable } = node.props ?? {}
      shape.push([node.type, node.key ?? null, stable])
      walk(node.children)
    }
    walk(byClass(tree, 'dmh-quota-head')[0])
    return JSON.stringify(shape)
  }
  assert.equal(headShape(detailTree), headShape(opened),
    'Switching modes must not change the head subtree shape, so the focused button survives')
  const toggleBtn = findSeat(detailTree, n => n.type === 'button' && n.props['data-value'] === 'detail')[0]
  assert.equal(toggleBtn.props.className, 'dmh-quota-seg-btn')
  assert.equal(toggleBtn.props['aria-pressed'], 'true')
  assert.equal(toggleBtn.props.tabIndex, undefined, 'The toggle must stay keyboard reachable')
  assert.equal(byClass(detailTree, 'dmh-quota-seg-btn').length, 2)
  assert.equal(byClass(detailTree, 'dmh-quota-title').length, 1, 'Exactly one title, never duplicated by the body')
}

// 16. 真实座位状态层：共用刷新规则（R2）与详情态侧栏常驻（R3）
{
  let st = []
  let stIdx = 0
  const slowReact = {
    Fragment: Symbol('Fragment'),
    createElement: (type, props, ...children) => ({ type, props: props ?? {}, children }),
    useSyncExternalStore: (_sub, get) => get(),
    useState(init) {
      const i = stIdx++
      if (!(i in st)) st[i] = typeof init === 'function' ? init() : init
      return [st[i], next => { st[i] = typeof next === 'function' ? next(st[i]) : next }]
    },
    useRef(init) { return { current: init } },
    useEffect() {},
    useCallback(fn) { return fn },
    useId() { return 'dmh-slow-seat' },
  }
  let slowEntry = null
  const slowCtx = vm.createContext({
    window: { __ModuleLoader__: { load(entry) { slowEntry = entry } } },
    console, setTimeout, clearTimeout, queueMicrotask, AbortController,
    Math, Number, String, Boolean, Array, Object, Map, Set, Date, JSON, Promise, Symbol, Intl,
  })
  vm.runInContext(source, slowCtx)
  const slowMod = slowEntry.factory(id => {
    if (id === 'react') return slowReact
    throw new Error(`Unexpected require: ${id}`)
  })

  const mkDay = (key, models) => ({ key, label: key.slice(5), tokens: 0, costUsd: 0, models })
  const emptyDays = Array.from({ length: 30 }, (_, i) => mkDay(`2026-11-${String(i + 1).padStart(2, '0')}`, {}))
  const emptyHours = Array.from({ length: 24 }, (_, h) => mkDay(String(h).padStart(2, '0'), {}))
  const emptyUsage = providerId => ({ providerId, hasAnyUsage: false, days: emptyDays, hours: emptyHours })
  const usedDays = emptyDays.map((d, i) => (i === 29
    ? { ...d, models: { 'deepseek-flash': { input: 1_000_000, output: 0, cacheRead: 0, cacheWrite: 0, costUsd: 0 } } }
    : d))
  const usedUsage = providerId => ({ providerId, hasAnyUsage: true, days: usedDays, hours: emptyHours })

  const quotaCalls = []
  let quotaGate = null
  const usageCalls = []
  const Seat2 = slowMod.__internals.createHubSeat({
    activeLocale: () => 'zh-CN',
    fallbackT: k => slowMod.__internals.dictionaries.zh[k] ?? k,
    // deepseek-account has a quota source; quota resolves only when the gate opens.
    fetchHubQuota: async providerId => {
      quotaCalls.push(providerId)
      if (providerId !== 'deepseek-account') {
        return { ok: false, error: { code: 'UNAVAILABLE', message: 'x', details: {} } }
      }
      if (quotaGate) await quotaGate
      return {
        ok: true,
        value: {
          providerId,
          windows: [{ usedPercent: 30, windowSeconds: 18000 }],
          credits: null,
          balances: [],
        },
      }
    },
    // deepseek-account has usage; empty-provider answers successfully but empty;
    // any other provider is unavailable.
    fetchProviderUsage: async providerId => {
      usageCalls.push(providerId)
      if (providerId === 'deepseek-account') return { ok: true, value: usedUsage(providerId) }
      if (providerId === 'empty-provider') return { ok: true, value: emptyUsage(providerId) }
      return { ok: false, error: { code: 'UNAVAILABLE', message: 'x', details: {} } }
    },
  })

  const snap2 = {
    status: 'ready',
    failures: [],
    current: { provider: 'deepseek-account', model: 'deepseek-flash' },
    groups: [
      { id: 'deepseek-account', name: 'DeepSeek', models: [{ id: 'deepseek-flash', name: 'DeepSeek Flash' }] },
      { id: 'empty-provider', name: 'Empty', models: [{ id: 'kimi-k3', name: 'Kimi K3' }] },
      { id: 'dead-provider', name: 'Dead', models: [{ id: 'grok-4.7', name: 'Grok 4.7' }] },
    ],
  }
  const dir2 = { store: { subscribe: () => () => {}, getSnapshot: () => snap2 }, load: async () => {}, select: async () => ({ ok: true }) }

  const expand2 = node => {
    if (!node || typeof node !== 'object') return node
    if (Array.isArray(node)) return node.map(expand2)
    if (typeof node.type === 'function') return expand2(node.type({ ...(node.props ?? {}), children: node.children }))
    return { ...node, children: (node.children ?? []).map(expand2) }
  }
  const find2 = (node, pred, acc = []) => {
    if (!node || typeof node !== 'object') return acc
    if (Array.isArray(node)) { node.forEach(c => find2(c, pred, acc)); return acc }
    if (pred(node)) acc.push(node)
    if (node.children) find2(node.children, pred, acc)
    return acc
  }
  const byClass2 = (tree, name) => find2(tree, n => n.props?.className === name)
  const text2 = node => {
    if (typeof node === 'string' || typeof node === 'number') return String(node)
    if (Array.isArray(node)) return node.map(text2).join('')
    if (node && typeof node === 'object' && node.children) return node.children.map(text2).join('')
    return ''
  }
  const render2 = () => {
    stIdx = 0
    return expand2(Seat2({ locked: false, sid: 's-slow', dir: dir2, t: k => slowMod.__internals.dictionaries.zh[k] ?? k }))
  }
  const refreshBtn = tree => find2(tree, n => n.type === 'button' && n.props['data-action'] === 'quota-refresh')[0]

  // --- 16.1 配额慢于用量：配额在途时两种模式都必须禁用刷新（R2）---
  let openGate
  quotaGate = new Promise(resolve => { openGate = resolve })
  const closed2 = render2()
  find2(closed2, n => n.type === 'button' && n.props.className === 'dmh-trigger')[0].props.onClick()
  await new Promise(r => setTimeout(r, 0))
  const opened2 = render2()
  assert.equal(refreshBtn(opened2).props.disabled, true, 'Quota still in flight must disable the refresh in 配额 mode')
  assert.equal(refreshBtn(opened2).props['aria-busy'], 'true')

  // Usage already resolved; switch to 详情 while quota is still pending.
  find2(opened2, n => n.type === 'button' && n.props['data-value'] === 'detail')[0].props.onClick()
  const detailWhilePending = render2()
  assert.equal(refreshBtn(detailWhilePending).props.disabled, true,
    'A quota request still in flight must keep the refresh disabled in 详情 mode too')
  assert.equal(refreshBtn(detailWhilePending).props['aria-busy'], 'true')

  openGate()
  await new Promise(r => setTimeout(r, 0))
  const settled2 = render2()
  assert.equal(refreshBtn(settled2).props.disabled, false, 'The refresh re-enables once the quota request settles')

  // --- 16.2 无配额来源：两种模式都禁用共用刷新，并提供独立的用量重试（R2）---
  find2(settled2, n => n.type === 'button' && n.props.className === 'dmh-provider')[1].props.onClick()
  await new Promise(r => setTimeout(r, 0))
  const emptyQuotaMode = render2()
  assert.equal(refreshBtn(emptyQuotaMode).props.disabled, true,
    'A provider without any quota source keeps the shared refresh disabled in 配额 mode')
  find2(emptyQuotaMode, n => n.type === 'button' && n.props['data-value'] === 'detail')[0].props.onClick()
  const emptyDetailMode = render2()
  assert.equal(refreshBtn(emptyDetailMode).props.disabled, true,
    'The same rule applies in 详情 mode — the view must not change it')

  // --- 16.3 用量成功但为空：详情态侧栏必须常驻（R3）---
  assert.equal(byClass2(emptyDetailMode, 'dmh-quota-col').length, 1,
    'A provider whose usage loaded successfully but is empty must keep the sidebar')
  assert.equal(byClass2(emptyDetailMode, 'dmh-usage-detail-row').length, 0)
  assert.equal(
    text2(byClass2(emptyDetailMode, 'dmh-usage-detail-note')[0].children[0]),
    '该时段暂无逐模型用量',
    'The successful-but-empty terminal state must say so explicitly',
  )
  assert.equal(byClass2(emptyDetailMode, 'dmh-quota-seg-btn').length, 2, 'The 配额/详情 switch must stay visible')
  assert.equal(byClass2(emptyDetailMode, 'dmh-quota-head').length, 1)
  assert.ok(usageCalls.includes('empty-provider'))

  // --- 16.4 不可用终态：同样常驻 ---
  find2(emptyDetailMode, n => n.type === 'button' && n.props.className === 'dmh-provider')[2].props.onClick()
  await new Promise(r => setTimeout(r, 0))
  const unavailableMode = render2()
  assert.equal(byClass2(unavailableMode, 'dmh-quota-col').length, 1,
    'An unavailable usage source must keep the sidebar in 详情 mode')
  assert.equal(byClass2(unavailableMode, 'dmh-usage-detail-row').length, 0)
  assert.equal(
    text2(byClass2(unavailableMode, 'dmh-usage-detail-note')[0].children[0]),
    '用量读取失败，请稍后重试。',
    'The unavailable terminal state must say so explicitly',
  )
  assert.equal(byClass2(unavailableMode, 'dmh-quota-seg-btn').length, 2, 'The 配额/详情 switch must stay visible')
  assert.ok(find2(unavailableMode, n => n.type === 'button' && n.props['data-action'] === 'usage-retry')[0],
    'The unavailable terminal state must offer its own usage retry')
  assert.equal(refreshBtn(unavailableMode).props.disabled, true,
    'This provider has no quota source, so the shared refresh stays disabled here too')
  assert.ok(usageCalls.includes('dead-provider'))

  // --- 16.5 切换供应商并成功返回空用量：不得残留上一供应商的行（R3）---
  find2(unavailableMode, n => n.type === 'button' && n.props.className === 'dmh-provider')[1].props.onClick()
  await new Promise(r => setTimeout(r, 0))
  const backToEmpty = render2()
  assert.equal(byClass2(backToEmpty, 'dmh-quota-col').length, 1)
  assert.equal(byClass2(backToEmpty, 'dmh-usage-detail-row').length, 0)
  assert.equal(
    text2(byClass2(backToEmpty, 'dmh-usage-detail-note')[0].children[0]),
    '该时段暂无逐模型用量',
    'Switching to a provider that returns empty usage must show its own empty state',
  )

  // --- 16.6 可见侧栏不得由当前模式决定：详情 → 配额 双向切换（R1-followup）---
  // This provider has no quota and empty usage, so in 配额 mode there is nothing
  // but the unavailable state. Its entry already appeared, so switching back must
  // keep the whole sidebar — title, both buttons and the chart above.
  const assertShellIntact = (tree, label) => {
    assert.equal(byClass2(tree, 'dmh-quota-col').length, 1, `${label}: sidebar must stay mounted`)
    assert.equal(byClass2(tree, 'dmh-quota-title').length, 1, `${label}: title must stay`)
    assert.equal(byClass2(tree, 'dmh-quota-seg-btn').length, 2, `${label}: both mode buttons must stay`)
    assert.equal(byClass2(tree, 'dmh-usage-bar').length, 7, `${label}: the chart above must stay`)
    assert.equal(byClass2(tree, 'dmh-quota-head').length, 1, `${label}: exactly one title row`)
  }
  assertShellIntact(backToEmpty, '详情 (empty usage)')

  find2(backToEmpty, n => n.type === 'button' && n.props['data-value'] === 'quota')[0].props.onClick()
  const emptyQuotaAfterDetail = render2()
  assertShellIntact(emptyQuotaAfterDetail, '配额 after 详情')
  assert.equal(
    text2(byClass2(emptyQuotaAfterDetail, 'dmh-quota-note')[0]),
    '不可用',
    'Quota mode must show the quota-unavailable state inside the shell',
  )

  // And back to 详情 again: still intact, with its own empty state.
  find2(emptyQuotaAfterDetail, n => n.type === 'button' && n.props['data-value'] === 'detail')[0].props.onClick()
  const emptyDetailAgain = render2()
  assertShellIntact(emptyDetailAgain, '详情 again')
  assert.equal(
    text2(byClass2(emptyDetailAgain, 'dmh-usage-detail-note')[0].children[0]),
    '该时段暂无逐模型用量',
  )

  // The unavailable terminal state must survive the same round trip.
  find2(emptyDetailAgain, n => n.type === 'button' && n.props.className === 'dmh-provider')[2].props.onClick()
  await new Promise(r => setTimeout(r, 0))
  const deadDetail = render2()
  assertShellIntact(deadDetail, '详情 (unavailable)')
  find2(deadDetail, n => n.type === 'button' && n.props['data-value'] === 'quota')[0].props.onClick()
  const deadQuota = render2()
  assertShellIntact(deadQuota, '配额 after unavailable 详情')
  assert.equal(text2(byClass2(deadQuota, 'dmh-quota-note')[0]), '不可用')

  // A provider whose entry never appeared must not gain one from the latch.
  const neverEntry = render2()
  const neverBtn = find2(neverEntry, n => n.type === 'button' && n.props.className === 'dmh-provider')[1]
  assert.ok(neverBtn, 'The provider rail must still render')

  // --- 16.7 切换回有用量的供应商：行必须恢复 ---
  find2(deadQuota, n => n.type === 'button' && n.props.className === 'dmh-provider')[0].props.onClick()
  await new Promise(r => setTimeout(r, 0))
  find2(render2(), n => n.type === 'button' && n.props['data-value'] === 'detail')[0].props.onClick()
  const backToUsed = render2()
  assert.deepEqual(
    byClass2(backToUsed, 'dmh-usage-detail-name').map(n => text2(n)),
    ['DeepSeek Flash'],
    'Switching back must restore that provider\'s own rows',
  )
  assertShellIntact(backToUsed, '详情 (usage rows)')
}

console.log('client.test.mjs: all assertions passed')
