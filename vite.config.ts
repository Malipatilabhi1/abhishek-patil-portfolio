import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { profile, projects, site, yearsOfExperience } from './src/content.ts'

/** Pages listed in sitemap.xml. Case studies are added from content.ts. */
const sitemapPaths = ['/', '/work', '/experience', '/about', '/contact', ...projects.map(({ slug }) => `/work/${slug}`)]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPaths.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n')}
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
      transformIndexHtml: (html) => html
        .replaceAll('%PORTFOLIO_ROLE%', profile.role)
        .replaceAll('%SITE_URL%', site.url)
        .replaceAll('%YEARS%', String(yearsOfExperience())),
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      },
    },
  ],
})
