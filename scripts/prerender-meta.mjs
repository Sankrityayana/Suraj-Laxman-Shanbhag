/**
 * Writes a static HTML file per route, with that route's meta tags in the head.
 *
 * Why: this is a client-side SPA. Social crawlers (LinkedIn, Slack, WhatsApp)
 * never run JavaScript, so they only see the raw HTML of whatever URL you paste.
 * Without this step every URL would share the homepage's preview card.
 *
 * The body is untouched — React still renders the page in the browser. Only the
 * head differs, which is all a crawler reads.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'

const SITE = 'https://suraj-laxman-shanbhag.vercel.app'
const DIST = 'dist'
const base = readFileSync(join(DIST, 'index.html'), 'utf8')
const routes = JSON.parse(readFileSync('seo-routes.json', 'utf8'))

// Guard: every slug in content.ts — project or blog post — must have a route
// entry, or it would silently ship with the homepage's preview card.
const slugs = [...readFileSync('src/content.ts', 'utf8').matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])
const paths = new Set(routes.map((r) => r.path))
const missing = slugs.filter((s) => !paths.has(`/work/${s}`) && !paths.has(`/blog/${s}`))
if (missing.length) {
  console.error(`prerender: no meta for project slug(s): ${missing.join(', ')}`)
  process.exit(1)
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function setMeta(html, attr, key, content) {
  // Tags in the source span multiple lines, so the match must cross newlines.
  const re = new RegExp(`<meta\\s+${attr}="${key}"[\\s\\S]*?/>`)
  const tag = `<meta ${attr}="${key}" content="${esc(content)}" />`
  if (!re.test(html)) {
    console.error(`prerender: no existing ${attr}="${key}" tag to replace`)
    process.exit(1)
  }
  return html.replace(re, tag)
}

for (const route of routes) {
  const url = `${SITE}${route.path === '/' ? '/' : route.path}`
  const image = `${SITE}${route.image}`
  let html = base

  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`)
  html = setMeta(html, 'name', 'description', route.description)
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)

  html = setMeta(html, 'property', 'og:title', route.title)
  html = setMeta(html, 'property', 'og:description', route.description)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'property', 'og:image', image)
  html = setMeta(html, 'property', 'og:image:alt', route.title)

  html = setMeta(html, 'name', 'twitter:title', route.title)
  html = setMeta(html, 'name', 'twitter:description', route.description)
  html = setMeta(html, 'name', 'twitter:image', image)
  html = setMeta(html, 'name', 'twitter:image:alt', route.title)

  const out = route.path === '/' ? join(DIST, 'index.html') : join(DIST, route.path, 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
  console.log(`  ${route.path}`)
}

console.log(`prerender: wrote ${routes.length} route heads`)
