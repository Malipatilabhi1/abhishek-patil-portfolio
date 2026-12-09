import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { defineConfig } from 'vite'
import { StartupSkeleton } from './src/components/RouteSkeleton.tsx'
import { profile, site } from './src/content.ts'
import { getPageMetadata, publicPaths } from './src/metadata.ts'

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function preparePage(html: string, path: string) {
  const { title, canonical, names, properties } = getPageMetadata(path)
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    ...Object.entries(names).map(([name, content]) => `<meta name="${name}" content="${escapeHtml(content)}" />`),
    ...Object.entries(properties).flatMap(([property, content]) => content === null ? [] : [`<meta property="${property}" content="${escapeHtml(content)}" />`]),
    ...(canonical ? [`<link rel="canonical" href="${escapeHtml(canonical)}" />`] : []),
  ]
  return html
    .replace('<!-- page-metadata -->', () => tags.join('\n    '))
    .replace('<!-- app-startup -->', () => renderToStaticMarkup(createElement(StartupSkeleton, { pathname: path })))
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicPaths.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n')}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-metadata',
      transformIndexHtml(html, context) {
        const template = html.replaceAll('%PORTFOLIO_ROLE%', profile.role).replaceAll('%SITE_URL%', site.url)
        const path = context.originalUrl?.split(/[?#]/, 1)[0] ?? '/'
        return context.server ? preparePage(template, path) : template
      },
      generateBundle: {
        order: 'post',
        handler(_options, bundle) {
          const index = bundle['index.html']
          if (index?.type !== 'asset' || typeof index.source !== 'string') {
            this.error('Expected Vite to generate index.html before adding page metadata.')
          }
          const template = index.source
          index.source = preparePage(template, '/')
          for (const path of [...publicPaths.filter((path) => path !== '/'), '/404']) {
            this.emitFile({ type: 'asset', fileName: `${path.slice(1)}.html`, source: preparePage(template, path) })
          }
          this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
          this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
        },
      },
    },
  ],
})
