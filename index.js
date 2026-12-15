import {
  OFFICIAL_PROVIDER_IDS,
  deepSeekAdapter,
  dynamicOfficialLookup,
  failure,
  officialAdapterFor,
  readQuota,
} from './host/quota.js'
import { createUsageReader } from './host/usage.js'
import { createPricingReader } from './host/pricing.js'

// Native modelSelection, session.modelCatalog and session.selectModel stay in charge
// of live groups, advertised efforts and UNSUPPORTED_REASONING_EFFORT validation.
export const inject = ['connection']
const method = 'dsh-model-hub/quota'
const usageMethod = 'dsh-model-hub/usage'
const pricingMethod = 'dsh-model-hub/pricing'

export function apply(ctx) {
  const adapters = new Map()
  let fallbackLookup = null
  const registerAdapter = (scope, createAdapter) => {
    scope.effect(() => {
      const lifetime = new AbortController()
      const adapter = createAdapter()
      adapters.set(adapter.providerId, { adapter, lifetime })
      return () => {
        lifetime.abort()
        if (adapters.get(adapter.providerId)?.adapter === adapter) adapters.delete(adapter.providerId)
      }
    })
  }

  ctx.inject(['deepseekAccount'], scope => {
    registerAdapter(scope, () => deepSeekAdapter(scope.deepseekAccount))
  })
  ctx.inject(['credentials'], scope => {
    for (const providerId of OFFICIAL_PROVIDER_IDS) {
      registerAdapter(scope, () => officialAdapterFor(providerId, scope.credentials, ctx))
    }
    scope.effect(() => {
      const lifetime = new AbortController()
      const lookup = dynamicOfficialLookup(scope.credentials, ctx, lifetime)
      fallbackLookup = lookup
      return () => {
        lifetime.abort()
        if (fallbackLookup === lookup) fallbackLookup = null
      }
    })
  })

  if (typeof ctx.provide === 'function') {
    ctx.provide('dshModelHubQuotas', {
      register(adapter) {
        if (!adapter || typeof adapter.providerId !== 'string' || typeof adapter.read !== 'function') {
          return () => {}
        }
        const lifetime = new AbortController()
        adapters.set(adapter.providerId, { adapter, lifetime })
        return () => {
          lifetime.abort()
          if (adapters.get(adapter.providerId)?.adapter === adapter) adapters.delete(adapter.providerId)
        }
      },
    })
  }

  ctx.effect(() => ctx.connection.fetch.register({
    path: `/api/${method}`,
    methods: ['POST'],
    requestBody: 'buffered',
    async fetch(request) {
      const mime = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
      if (mime !== 'application/json') return new Response(null, { status: 415 })
      const body = await request.json().catch(() => null)
      if (body?.type !== 'client-request' || body.method !== method ||
          typeof body.rpcId !== 'string' || !Object.hasOwn(body, 'payload')) {
        return new Response(null, { status: 400 })
      }
      const result = request.signal.aborted ? failure('ABORTED')
        : await readQuota(adapters, body.payload, request.signal, fallbackLookup)
      return Response.json({ type: 'server-response', rpcId: body.rpcId, result }, {
        headers: { 'Cache-Control': 'no-store' },
      })
    },
  }))

  const registerRpc = (rpcMethod, reader) => {
    ctx.effect(() => ctx.connection.fetch.register({
      path: `/api/${rpcMethod}`,
      methods: ['POST'],
      requestBody: 'buffered',
      async fetch(request) {
        const mime = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
        if (mime !== 'application/json') return new Response(null, { status: 415 })
        const body = await request.json().catch(() => null)
        if (body?.type !== 'client-request' || body.method !== rpcMethod ||
            typeof body.rpcId !== 'string' || !Object.hasOwn(body, 'payload')) {
          return new Response(null, { status: 400 })
        }
        const result = request.signal.aborted ? failure('ABORTED')
          : await reader.read(body.payload, request.signal)
        return Response.json({ type: 'server-response', rpcId: body.rpcId, result }, {
          headers: { 'Cache-Control': 'no-store' },
        })
      },
    }))
  }

  registerRpc(usageMethod, createUsageReader(ctx))
  registerRpc(pricingMethod, createPricingReader())
}
