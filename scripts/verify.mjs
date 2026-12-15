import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)))
const pkg = 'dsh-model-hub'
const files = ['index.js', 'host', 'client.js', 'client', 'cordis.patch.yml', 'locale/*.json', 'docs', 'icon.svg', 'screenshots.json', 'scripts', 'README.md', 'LICENSE']
const repoFiles = new Set(['.gitignore'])
const sources = []
let checking = 'package.json'

function pathOf(name) {
  checking = name
  assert.match(name, /^[\w.-]+(?:\/[\w.-]+)*$/, 'Invalid package path')
  let path = root
  for (const part of name.split('/')) {
    assert(part !== '..' && part !== '.', 'Path traversal')
    path = join(path, part)
    assert(!lstatSync(path).isSymbolicLink(), 'Linked resources are not allowed')
  }
  return path
}

function text(name, maxBytes = Infinity) {
  const data = readFileSync(pathOf(name))
  assert(data.length > 0 && data.length <= maxBytes, `Unexpected file size: ${data.length}`)
  return new TextDecoder('utf8', { fatal: true }).decode(data).replaceAll('\r\n', '\n')
}

function walk(dir = '') {
  for (const entry of readdirSync(dir ? pathOf(dir) : root)) {
    if (!dir && ['node_modules', '.git'].includes(entry)) continue
    const name = dir ? `${dir}/${entry}` : entry
    const stat = lstatSync(pathOf(name))
    if (stat.isDirectory()) {
      walk(name)
      continue
    }
    assert(stat.isFile(), 'Not a regular file')
    if (name === 'package.json' || repoFiles.has(name)) continue
    assert(files.some(pattern => pattern === 'locale/*.json' ? /^locale\/[^/]+\.json$/.test(name)
      : name === pattern || name.startsWith(`${pattern}/`)), 'Not covered by package.json files')
    if (/\.[cm]?js$/i.test(name)) sources.push(name)
  }
}

// This bundle uses a deliberately small, geometry-only SVG subset.
function svg(name, width, height, limit) {
  const source = text(name, limit).trim()
  const start = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`
  assert(source.startsWith(start) && source.endsWith('</svg>'), 'Invalid SVG root or dimensions')
  const body = source.slice(start.length, -6).trim()
  assert(body && !body.replace(/<(?:path|rect|circle)(?:\s+(?:x|y|width|height|rx|cx|cy|r|d|stroke|stroke-width|stroke-linecap|stroke-linejoin|fill)="[\w .,#-]+")+\s*\/>/g, '')
    .replace(/<g(?:\s+(?:fill|stroke-width|stroke-linecap)="[\w.#-]+")+>/g, '').replaceAll('</g>', '').trim(), 'Unsupported SVG markup')
  let depth = 0
  for (const tag of body.match(/<\/?g\b/g) ?? []) {
    depth += tag === '<g' ? 1 : -1
    assert(depth >= 0, 'Unmatched group')
  }
  assert.equal(depth, 0, 'Unclosed group')
}

try {
  const manifest = JSON.parse(text('package.json'))
  assert.equal(manifest.name, pkg)
  assert.equal(manifest.version, '1.0.0')
  assert.equal(manifest.private, undefined)
  assert.equal(manifest.type, 'module')
  assert.equal(manifest.main, './index.js')
  assert.equal(manifest.icon, './icon.svg')
  assert.equal(manifest.license, 'MIT')
  assert.equal(typeof manifest.description, 'string')
  assert(manifest.description.trim().length > 0, 'Empty package.json description')
  assert.deepEqual(manifest.exports, {
    '.': './index.js',
    './client': './client.js',
    './cordis.patch.yml': './cordis.patch.yml',
    './package.json': './package.json',
    './locale/*.json': './locale/*.json',
    './icon': './icon.svg',
    './icon.svg': './icon.svg',
  })
  assert.deepEqual(manifest.files, files)
  assert.deepEqual(manifest.dsh, {
    bundle: { patch: './cordis.patch.yml' },
    client: { platform: 'web', immediately: true, inject: ['@deepseek-ai/dsh-client-ui-conversation', '@deepseek-ai/dsh-client-ui-model-selection'] },
  })
  assert.equal(text('cordis.patch.yml').trimEnd(), `- insert:\n    - id: ${pkg}\n      name: ${pkg}\n      config: {}`)
  walk()
  for (const path of ['index.js', 'host/quota.js', 'scripts/verify.mjs']) text(path)
  for (const [lang, doc] of [['en', 'docs/DETAIL.md'], ['zh', 'docs/DETAIL.zh.md']]) {
    const { meta } = JSON.parse(text(`locale/${lang}.json`))
    assert.equal(typeof meta.title, 'string')
    assert(meta.title.trim().length > 0, `Empty meta.title in ${lang}`)
    assert.equal(meta.detail, doc)
    assert.equal(typeof meta.description, 'string')
    for (const phrase of lang === 'zh' ? ['立即生效', '点击窗外'] : ['take effect immediately', 'Click outside to close']) {
      assert(meta.description.includes(phrase), `Missing picker interaction: ${phrase}`)
    }
    const detailText = text(doc, 1024 ** 2)
    const imageRefs = [...detailText.matchAll(/!\[[^\]\n]+\]\(([^)\n]+)\)/g)].map(m => m[1])
    assert(imageRefs.length > 0, `Missing preview image in ${doc}`)
    for (const img of imageRefs) {
      const target = img.startsWith('docs/') ? img : `docs/${img}`
      const bytes = readFileSync(pathOf(target))
      assert(bytes.length > 0 && bytes.length <= 2 * 1024 ** 2, `Invalid image size for ${target}: ${bytes.length}`)
    }
  }
  svg('icon.svg', 36, 36, 256 * 1024)
  svg('docs/preview.svg', 640, 300, 1024 ** 2)
  assert(/window\.__ModuleLoader__\.load\(\s*\{\s*id\s*:\s*(['"])dsh-model-hub\1\s*,/.test(text('client.js')), 'Missing client loader registration')
  for (const source of sources.sort()) {
    const result = spawnSync(process.execPath, ['--check', pathOf(source)], { stdio: 'inherit' })
    if (result.error) throw result.error
    assert.equal(result.status, 0, 'Syntax check failed')
  }
  console.log(`${pkg}: manifest, exports, patch, files, locales, details, SVG and client loader OK; node --check OK: ${sources.join(', ')}`)
} catch (error) {
  console.error(`${checking}: ${error.message}`)
  process.exitCode = 1
}
