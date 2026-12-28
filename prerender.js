// Writes one real HTML file per page, plus sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { dirname } from 'node:path'
globalThis.location = { pathname: '/', hash: '', search: '' }
globalThis.matchMedia = () => ({ matches: false })
const { render, SITE, SEO, STUDIO } = await import('./dist-ssr/prerender.js')
const template = readFileSync('dist/index.html', 'utf8')
const esc = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const business = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ClothingStore', name: 'Suits by Andrew', url: SITE, image: `${SITE}/images/og.jpg`, telephone: STUDIO.phone, email: STUDIO.email, address: { '@type': 'PostalAddress', streetAddress: 'Equatorial Shopping Mall, Level 2, Room 285, Bombo Road', addressLocality: 'Kampala', addressCountry: 'UG' }, openingHours: ['Mo-Fr 08:30-19:00', 'Sa 10:00-20:00'], sameAs: ['https://www.instagram.com/suits_by_andrew/'] })
for (const [path, [title, text]] of Object.entries(SEO)) {
  globalThis.location.pathname = path
  const url = SITE + (path === '/' ? '/' : path)
  const head = `<title>${esc(title)}</title><meta name="description" content="${esc(text)}"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(text)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/images/og.jpg"><script type="application/ld+json">${business}</script>`
  const html = template.replace(/<title>.*?<\/title>/s, '').replace(/<meta name="description"[^>]*>/, '').replace('</head>', () => head + '</head>').replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(SEO).map(p => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
rmSync('dist-ssr', { recursive: true })
