/**
 * Add the standard AdSense loader to public, indexable editorial HTML pages.
 * AMP scripts are intentionally not inserted: these are ordinary HTML pages.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const pagesDir = join(process.cwd(), 'dist', 'seo')
const publisher = 'ca-pub-1562512316677578'
const loader = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}" crossorigin="anonymous"></script>`
const excludedPaths = new Set([
  '/', '/about', '/contact', '/privacy', '/terms', '/disclaimer', '/editorial-policy',
  '/en', '/en/about', '/en/contact', '/en/privacy', '/en/terms',
  '/en/disclaimer', '/en/editorial-policy',
])
if (!existsSync(pagesDir)) {
  console.error('AdSense injection skipped: dist/seo was not found.')
  process.exit(1)
}

let injected = 0
let alreadyPresent = 0
let skipped = 0
for (const name of readdirSync(pagesDir).filter((file) => file.endsWith('.html'))) {
  const filePath = join(pagesDir, name)
  const html = readFileSync(filePath, 'utf8')
  const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i)?.[1]
  if (!canonical) { skipped++; continue }

  let pathname
  try { pathname = new URL(canonical).pathname } catch { skipped++; continue }
  const robots = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i)?.[1] || ''
  if (excludedPaths.has(pathname) || /noindex/i.test(robots)) { skipped++; continue }

  if (html.includes('pagead2.googlesyndication.com/pagead/js/adsbygoogle.js')) {
    alreadyPresent++
    continue
  }
  if (!/<\/head>/i.test(html)) {
    console.warn('AdSense injection skipped (missing </head>): ' + name)
    skipped++
    continue
  }

  writeFileSync(filePath, html.replace(/<\/head>/i, `  ${loader}\n</head>`), 'utf8')
  injected++
}

console.log(`AdSense public pages: injected=${injected}, already-present=${alreadyPresent}, skipped=${skipped}`)
