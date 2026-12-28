import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')

const FORBIDDEN = [
  /strictly profitable/i,
  /strikt profitables/i,
  /Your Profit Engine/i,
  /Profit-Maschine/i,
  /guaranteed recurring revenue/i,
  /garantierte, wiederkehrende Umsätze/i,
  /cash flow already secured/i,
  /gesichertem Cashflow/i,
  /We eliminated this risk/i,
  /Risiko eliminiert/i,
  /medical-grade technology/i,
  /medizinischem Niveau/i,
  /guarantee that every cup/i,
  /garantieren wir, dass jede Tasse/i,
  /0% Human Error/i,
  /0 % menschlicher Fehler/i,
  /high-performance CEOs/i,
  /High-Performance CEOs/i,
  /original spices/i,
  /Originalgewürze/i,
  /3,500\+/,
  /65\+/,
  /unbeatable unit/i,
  /unschlagbaren? Einheit/i,
  /costs thousands/i,
  /Tausende von Euro/i,
  /no competitor .* replicate/i,
  /reduces toxins/i,
  /tastes the same in/i,
  /Meteo-Marketing/i,
  /controlled by the cloud/i,
  /€195\/month/i,
  /automated consistency in every cup/i,
  /higher average ticket/i,
  /maximize revenue per square meter/i,
  /for key ingredients/i,
  /dominate the global market/i,
  /guarantees absolute loyalty/i,
  /safe haven for the body/i,
  /garantiert absolut/i,
  /synced machine profiles/i,
  /Regelmäßige Runden/i,
  /Star Chefs/i,
  /any kitchen staff, anywhere/i,
  /zero downtime/i,
  /unlike competitors/i,
  /100% ownership of customer data/i,
  /most successful global FMCG/i,
  /globally recognized brand/i,
  /for their health/i,
  /focus, balance/i,
  /Fokus, Balance/i,
  /experienced partners prevents/i,
  /erfahrenen Partnern verhindert/i,
  /phone is the POS/i,
  /Smartphone des Kunden ist die Kasse/i,
  /De-Skilling the Bar/i,
  /Perfectly Replicated/i,
  /Perfekt reproduziert/i,
]

const EXPECTED_FILES = [
  'index.html',
  'de.html',
  'de/index.html',
  'about.html',
  'about/index.html',
  'contact.html',
  'contact/index.html',
  'imprint.html',
  'imprint/index.html',
  'de/about.html',
  'de/contact.html',
  'de/impressum.html',
  'errors/404.html',
  'llms.txt',
  'robots.txt',
  'sitemap.xml',
  'b8c4e91f2a7d40e593c168f0d7a2b54e.txt',
]

for (const rel of EXPECTED_FILES) {
  const full = path.join(DIST, rel)
  if (!fs.existsSync(full)) throw new Error(`Missing built artifact: ${rel}`)
  const text = fs.readFileSync(full, 'utf8')
  for (const pat of FORBIDDEN) {
    if (pat.test(text)) {
      throw new Error(`Forbidden claims.md pattern ${pat} found in dist/${rel}`)
    }
  }
}

for (const [rel, expectedLang, expectedCanonical, expectedH1] of [
  ['index.html', 'lang="en"', 'https://rasagroup.global/', '<h1'],
  ['de.html', 'lang="de"', 'https://rasagroup.global/de', '<h1'],
  ['about.html', 'lang="en"', 'https://rasagroup.global/about', '<h1'],
  ['de/impressum.html', 'lang="de"', 'https://rasagroup.global/de/impressum', '<h1'],
  ['errors/404.html', 'lang="en"', 'https://rasagroup.global/404', '404'],
]) {
  const html = fs.readFileSync(path.join(DIST, rel), 'utf8')
  if (!html.includes(expectedLang)) throw new Error(`Wrong lang in ${rel}`)
  if (!html.includes(`<link rel="canonical" href="${expectedCanonical}" />`)) throw new Error(`Wrong canonical in ${rel}`)
  if (!html.includes(expectedH1)) throw new Error(`Missing rendered body in ${rel}`)
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  if (!ld) throw new Error(`Missing JSON-LD in ${rel}`)
  JSON.parse(ld[1])
}

for (const bundle of fs.readdirSync(path.join(DIST, 'assets'))) {
  if (!bundle.endsWith('.js')) continue
  const text = fs.readFileSync(path.join(DIST, 'assets', bundle), 'utf8')
  for (const pat of FORBIDDEN) {
    if (pat.test(text)) {
      throw new Error(`Forbidden claims.md pattern ${pat} found in dist/assets/${bundle}`)
    }
  }
}

const nginx = fs.readFileSync(path.join(ROOT, 'nginx.conf'), 'utf8')
if (!nginx.includes('=404;') || !nginx.includes('error_page 404 /errors/404.html;')) {
  throw new Error('nginx.conf must return real HTTP 404 for unknown routes')
}

console.log('group-website SEO, prerender, and claims verification passed.')
