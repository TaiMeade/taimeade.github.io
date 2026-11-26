// Writes dist/sitemap.xml after `vite build`. Blog posts come from
// src/data/blog.js, so a new post is listed automatically on the next deploy.
// /review is a private link for clients and is deliberately left out.
import { writeFileSync } from 'node:fs'
import { posts } from '../src/data/blog.js'

const SITE = 'https://taimeade.com'

const newestPost = posts.map((p) => p.date).sort().at(-1)

const pages = [
  { path: '/' },
  { path: '/services' },
  { path: '/blog', lastmod: newestPost },
  ...posts.map((p) => ({ path: `/blog/${p.slug}`, lastmod: p.date })),
  { path: '/docs/TaiMeade-Resume.pdf' },
]

const urls = pages
  .map(({ path, lastmod }) =>
    [
      '  <url>',
      `    <loc>${SITE}${path}</loc>`,
      lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n'),
  )
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

writeFileSync(new URL('../dist/sitemap.xml', import.meta.url), xml)
console.log(`sitemap.xml: ${pages.length} URLs`)
