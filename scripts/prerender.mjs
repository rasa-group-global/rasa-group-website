import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const DIST_SSR = path.join(ROOT, 'dist-ssr')
const ORIGIN = 'https://rasagroup.global'

const ROUTES = [
  { path: '/', out: ['index.html'], base: '/', locale: 'en', key: 'home', index: true },
  { path: '/about', out: ['about.html', 'about/index.html'], base: '/about', locale: 'en', key: 'about', index: true },
  { path: '/contact', out: ['contact.html', 'contact/index.html'], base: '/contact', locale: 'en', key: 'contact', index: true },
  { path: '/imprint', out: ['imprint.html', 'imprint/index.html'], base: '/imprint', locale: 'en', key: 'imprint', index: true },
  { path: '/de', out: ['de.html', 'de/index.html'], base: '/about', locale: 'de', key: 'home', index: true },
  { path: '/de/about', out: ['de/about.html', 'de/about/index.html'], base: '/about', locale: 'de', key: 'about', index: true },
  { path: '/de/contact', out: ['de/contact.html', 'de/contact/index.html'], base: '/contact', locale: 'de', key: 'contact', index: true },
  { path: '/de/impressum', out: ['de/impressum.html', 'de/impressum/index.html'], base: '/imprint', locale: 'de', key: 'imprint', index: true },
  { path: '/404', out: ['errors/404.html'], base: '/404', locale: 'en', key: 'fallback', index: false },
]

// Fix /de base path so alternate hreflang points to / (en) and /de (de)
ROUTES[4].base = '/'

const DE_OVERRIDES = { '/imprint': '/de/impressum' }
const localize = (base, locale) => (locale === 'en' ? base : (DE_OVERRIDES[base] ?? (base === '/' ? '/de' : `/de${base}`)))

function replaceAttr(html, regex, next) {
  if (!regex.test(html)) throw new Error(`Template pattern not found: ${regex}`)
  return html.replace(regex, next)
}

function escapeAttr(val) {
  return String(val)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
const serverMod = await import(pathToFileURL(path.join(DIST_SSR, 'entry-server.js')).href)
const { render, SEO_COPY } = serverMod

for (const route of ROUTES) {
  const dict = SEO_COPY[route.locale]
  const title = dict.titles[route.key]
  const desc = dict.descriptions[route.key]
  const canonicalUrl = `${ORIGIN}${route.path === '/404' ? '/404' : route.path}`
  const enUrl = `${ORIGIN}${route.index ? route.base : '/404'}`
  const deUrl = `${ORIGIN}${route.index ? localize(route.base, 'de') : '/de'}`

  const rendered = render(route.path)
  if (!rendered || rendered.trim().length < 200) {
    throw new Error(`Prerender produced empty HTML for ${route.path}`)
  }

  let html = template
  html = replaceAttr(html, /<html lang="[^"]*">/, `<html lang="${route.locale}">`)
  html = replaceAttr(html, /<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
  html = replaceAttr(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="description" content="${escapeAttr(desc)}" />`,
  )
  html = replaceAttr(
    html,
    /<meta name="robots" content="[^"]*" \/>/,
    `<meta name="robots" content="${route.index ? 'index, follow' : 'noindex, nofollow'}" />`,
  )
  html = replaceAttr(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
  html = replaceAttr(html, /<link rel="alternate" hreflang="en" href="[^"]*" \/>/, `<link rel="alternate" hreflang="en" href="${enUrl}" />`)
  html = replaceAttr(html, /<link rel="alternate" hreflang="de" href="[^"]*" \/>/, `<link rel="alternate" hreflang="de" href="${deUrl}" />`)
  html = replaceAttr(html, /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/, `<link rel="alternate" hreflang="x-default" href="${enUrl}" />`)
  html = replaceAttr(
    html,
    /<meta property="og:locale" content="[^"]*" \/>/,
    `<meta property="og:locale" content="${route.locale === 'de' ? 'de_DE' : 'en_US'}" />`,
  )
  html = replaceAttr(
    html,
    /<meta property="og:locale:alternate" content="[^"]*" \/>/,
    `<meta property="og:locale:alternate" content="${route.locale === 'de' ? 'en_US' : 'de_DE'}" />`,
  )
  html = replaceAttr(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
  html = replaceAttr(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeAttr(title)}" />`)
  html = replaceAttr(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/s,
    `<meta property="og:description" content="${escapeAttr(desc)}" />`,
  )
  html = replaceAttr(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeAttr(title)}" />`)
  html = replaceAttr(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/s,
    `<meta name="twitter:description" content="${escapeAttr(desc)}" />`,
  )
  html = replaceAttr(html, /<div id="root"><\/div>/, `<div id="root">${rendered}</div>`)

  for (const relOut of route.out) {
    const absOut = path.join(DIST, relOut)
    fs.mkdirSync(path.dirname(absOut), { recursive: true })
    fs.writeFileSync(absOut, html, 'utf8')
  }
}

fs.rmSync(DIST_SSR, { recursive: true, force: true })
console.log(`Prerendered ${ROUTES.length} routes into dist/.`)
