// Post-processes the single-file build: keeps only the font files the page
// needs (Latin + Arabic, woff2) and inlines the logo images.
import { readFileSync, writeFileSync } from 'node:fs'

const file = 'dist-single/index.html'
let html = readFileSync(file, 'utf8')
html = html.replace(/@font-face\{[^}]*\}/g, (block) => {
  // keep basic Latin (U+0000-00FF…) and Arabic (U+0600…) subsets only
  const range = (block.match(/unicode-range:([^;}]*)/) || [])[1] || ''
  const keep = /^\s*U\+0000-00FF/i.test(range) || /U\+06/i.test(range.split(',')[0])
  if (!keep) return ''
  // drop the woff fallback, keep woff2
  return block.replace(/,\s*url\(data:font\/woff;base64,[^)]*\)\s*format\(["']woff["']\)/, '')
})
for (const name of ['logo.webp', 'logo-256.webp']) {
  const data = readFileSync(`public/brand/${name}`).toString('base64')
  html = html.split(`./brand/${name}`).join(`data:image/webp;base64,${data}`)
}
const fav = readFileSync('public/favicon.svg').toString('base64')
html = html.replace('./favicon.svg', `data:image/svg+xml;base64,${fav}`)
writeFileSync(file, html)
console.log(`dist-single/index.html: ${(html.length / 1024 / 1024).toFixed(2)} MB`)
