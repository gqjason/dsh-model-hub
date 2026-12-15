import assert from 'node:assert/strict'
import {
  createPricingReader,
  providerCatalog,
  parseModelsDevPricing,
  parseQtUsdCny,
} from './pricing.js'

// Provider offers are isolated from the vendor fallback, including explicit free offers.
{
  const rows = providerCatalog({ 'opencode-go': { models: {
    'deepseek-chat': { cost: { input: 0, output: 0 } },
    'gpt-5': { cost: { input: null, output: 3 } },
  } } }, {data: [
    {id:'deepseek/deepseek-chat', pricing:{prompt:'0.000001', completion:'0.000003'}},
    {id:'deepseek/deepseek-chat:batch', pricing:{prompt:'0.0000005', completion:'0.0000015'}},
    {id:'a/shared', pricing:{prompt:'0.000001', completion:'0.000002'}},
    {id:'b/shared', pricing:{prompt:'0.000005', completion:'0.000009'}},
  ]})
  assert.equal(rows.openrouter['deepseek-chat'].input, 1)
  assert.equal(rows.openrouter['deepseek-chat'].offPeak, undefined)
  assert.equal(rows.openrouter.shared, undefined)
  assert.equal(rows['opencode-go']['deepseek-chat'].input, 0)
  assert.equal(rows['opencode-go']['gpt-5'], undefined)
}
{
  const mdDoc = {
    google: {
      models: {
        'google/gemini-4-neon': {
          cost: { input: 3, cache_read: 0.15, output: 15 },
        },
        'google/gemini-4-hydrogen': {
          cost: { input: 1.5, cache_read: 0.075, output: 7.5 },
        },
      },
    },
    openai: {
      models: {
        'gpt-6.3-astra': {
          cost: { input: 2.5, cache_read: 0.25, output: 15 },
        },
      },
    },
    deepseek: {
      models: {
        'deepseek-chat': { cost: { input: 0.28, cache_read: 0.028, output: 0.42 } },
      },
    },
  }
  const md = parseModelsDevPricing(mdDoc)
  assert.equal(md['gemini-4-neon']?.offPeak, undefined, 'Gemini Flex is not peak/off-peak pricing')
  assert.equal(md['deepseek-chat'], undefined, 'Non-first-party-USD DeepSeek provider must be ignored')

  assert.deepEqual(md['gpt-6.3-astra'], { currency: 'USD', input: 2.5, cacheHit: 0.25, output: 15 })
}

// 3. parseQtUsdCny: parses Tencent FX quote string and rejects malformed values.
{
  assert.equal(parseQtUsdCny('v_whUSDCNY="100~美元人民币~USDCNY~6.7945~6.7910";'), 6.7945)
  assert.equal(parseQtUsdCny('v_whUSDCNY="100~x~y~bad~1";'), null)
  assert.equal(parseQtUsdCny(null), null)
}

// 4. createPricingReader: fetches live sources, caches until TTL, supports force refresh, and falls back gracefully.
{
  let calls = 0
  let rateValue = '6.8123'
  const reader = createPricingReader({
    ttlMs: 60_000,
    fetchImpl: async url => {
      calls++
      if (url.includes('qt.gtimg.cn')) {
        return { ok: true, text: async () => `v_whUSDCNY="100~美元人民币~USDCNY~${rateValue}~6.80";` }
      }
      if (url.includes('openrouter.ai')) {
        return {
          ok: true,
          json: async () => ({
            data: [
              { id: 'x-ai/grok-4.7', pricing: { prompt: '0.00000125', completion: '0.00000625', input_cache_read: '0.00000025' } },
              { id: 'x-ai/grok-4.7:batch', pricing: { prompt: '0.000001', completion: '0.000005' } },
            ],
          }),
        }
      }
      if (url.includes('models.dev')) {
        return {
          ok: true,
          json: async () => ({
            google: { models: { 'gemini-4-argon': { cost: { input: 4, cache_read: 0.2, output: 20 } } } },
          }),
        }
      }
      return { ok: false }
    },
  })

  const res1 = await reader.read({})
  assert.equal(res1.ok, true)
  assert.equal(res1.value.source, 'live')
  assert.equal(res1.value.rate, 6.8123)
  assert.deepEqual(res1.value.providerPrices.openrouter['grok-4.7'], {
    currency: 'USD',
    input: 1.25,
    cacheHit: 0.25,
    output: 6.25,
  })
  assert.equal(res1.value.providerPrices.openrouter['grok-4.7']?.offPeak, undefined)
  assert.deepEqual(res1.value.prices['gemini-4-argon'], {
    currency: 'USD',
    input: 4,
    cacheHit: 0.2,
    output: 20,
  })
  assert.equal(res1.value.prices['gemini-4-argon']?.offPeak, undefined)
  assert.equal(res1.value.prices['grok-4.7'], undefined)
  const callsAfterFirst = calls

  const resCached = await reader.read({})
  assert.equal(resCached.ok, true)
  assert.equal(calls, callsAfterFirst, 'Cached pricing read must not re-fetch upstream')

  rateValue = '6.8200'
  const resForced = await reader.read({ force: true })
  assert.equal(resForced.ok, true)
  assert.equal(resForced.value.rate, 6.82)
  assert.ok(calls > callsAfterFirst, 'force: true must bypass TTL cache')

  const failingReader = createPricingReader({
    fetchImpl: async () => {
      throw new Error('offline')
    },
  })
  const resOffline = await failingReader.read({})
  assert.equal(resOffline.ok, true)
  assert.equal(resOffline.value.source, 'fallback')
  assert.equal(resOffline.value.rate, null)
  assert.deepEqual(resOffline.value.prices, {})
}

console.log('host/pricing.test.mjs: all assertions passed')
