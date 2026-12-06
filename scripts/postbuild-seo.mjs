import { readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://docs.bryfo.com').replace(/\/+$/, '');
const CLIENT_DIR = path.resolve('build/client');

async function walkHtmlRoutes(dir, prefix = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  const routes = [];

  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'og' || entry.name === 'llms.mdx') continue;
      routes.push(...(await walkHtmlRoutes(full, rel)));
    } else if (entry.isFile() && entry.name === 'index.html') {
      const urlPath = prefix ? `/${prefix}` : '/';
      if (urlPath !== '/404' && urlPath !== '/__spa-fallback') {
        routes.push(urlPath);
      }
    }
  }
  return routes;
}

const routes = (await walkHtmlRoutes(CLIENT_DIR)).sort();
const lastmod = new Date().toISOString().slice(0, 10);

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (routePath) => `  <url>
    <loc>${SITE_URL}${routePath === '/' ? '' : routePath}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Applebot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
# LLM-friendly documentation indexes:
# ${SITE_URL}/llms.txt
# ${SITE_URL}/llms-full.txt
`;

await writeFile(path.join(CLIENT_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
await writeFile(path.join(CLIENT_DIR, 'robots.txt'), robotsTxt, 'utf8');
console.log(`[postbuild-seo] Generated sitemap.xml (${routes.length} routes) and robots.txt`);
