/**
 * After Vite copies public/, attach language links to static editorial HTML.
 * Authentication and client portal files are not touched.
 */
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const site = 'https://helm-protal.vercel.app'
const distSeo = join(process.cwd(), 'dist', 'seo')
const pairs = JSON.parse(readFileSync(join(process.cwd(), 'public', 'seo', 'bilingual-routes.json'), 'utf8')).pairs
const inverse = Object.fromEntries(Object.entries(pairs).map(([ar, en]) => [en, ar]))

if (!existsSync(distSeo)) throw new Error('Vite did not copy the SEO folder')
const files = readdirSync(distSeo).filter((name) => name.endsWith('.html'))
let paired = 0
let unpaired = 0

for (const file of files) {
  const pathname = join(distSeo, file)
  let html = readFileSync(pathname, 'utf8')
  if (!html.includes('</head>')) throw new Error('Missing head in ' + file)
  const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i)?.[1]
  const slug = canonical?.startsWith(site) ? canonical.slice(site.length).replace(/\/$/, '') || '/' : null
  if (!slug) console.warn('HELM bilingual: canonical not found, language bar only: ' + file)
  const ar = inverse[slug] || (pairs[slug] ? slug : null)
  const en = pairs[slug] || (inverse[slug] ? slug : null)
  if (ar && en) {
    // Keep one reciprocal set of alternates and preserve self-canonical URLs.
    html = html.replace(/<link\s+rel=["']alternate["']\s+hreflang=["'][^"']+["']\s+href=["'][^"']+["']\s*\/?\s*>/gi, '')
    const alternate = '<link rel="alternate" hreflang="ar-AE" href="' + site + (ar === '/' ? '/' : ar) + '">\n'
      + '<link rel="alternate" hreflang="en" href="' + site + en + '">\n'
    html = html.replace('</head>', alternate + '</head>')
    paired++
  } else {
    unpaired++
  }

  // Social metadata: fill missing Open Graph / Twitter tags from title,
  // description and canonical so every public page shares correctly.
  const escAttr = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim()
  const description = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)?.[1]
  const isEn = /<html[^>]*\blang=["']en/i.test(html)
  if (title && canonical) {
    const social = []
    const add = (present, tag) => { if (!present) social.push(tag) }
    add(/property=["']og:type["']/i.test(html), '<meta property="og:type" content="website">')
    add(/property=["']og:site_name["']/i.test(html), '<meta property="og:site_name" content="HELM Legal">')
    add(/property=["']og:locale["']/i.test(html), '<meta property="og:locale" content="' + (isEn ? 'en_US' : 'ar_AE') + '">')
    add(/property=["']og:title["']/i.test(html), '<meta property="og:title" content="' + escAttr(title) + '">')
    add(/property=["']og:url["']/i.test(html), '<meta property="og:url" content="' + escAttr(canonical) + '">')
    if (description) add(/property=["']og:description["']/i.test(html), '<meta property="og:description" content="' + escAttr(description) + '">')
    add(/property=["']og:image["']/i.test(html), '<meta property="og:image" content="' + site + '/icon-512.png">')
    add(/name=["']twitter:card["']/i.test(html), '<meta name="twitter:card" content="summary_large_image">')
    add(/name=["']twitter:title["']/i.test(html), '<meta name="twitter:title" content="' + escAttr(title) + '">')
    if (description) add(/name=["']twitter:description["']/i.test(html), '<meta name="twitter:description" content="' + escAttr(description) + '">')
    add(/name=["']twitter:image["']/i.test(html), '<meta name="twitter:image" content="' + site + '/icon-512.png">')
    if (social.length) html = html.replace('</head>', social.join('\n') + '\n</head>')
  }
  if (!html.includes('src="/seo/language-switch.js"')) {
    html = html.replace('</head>', '<script defer src="/seo/language-switch.js"></script>\n</head>')
  }
  writeFileSync(pathname, html, 'utf8')
}

console.log('HELM bilingual postbuild: ' + files.length + ' public HTML pages, '
  + paired + ' with verified English/Arabic counterparts, '
  + unpaired + ' linked to the English directory without false translation claims.')
