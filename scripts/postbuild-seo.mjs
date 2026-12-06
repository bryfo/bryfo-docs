import { copyFile, cp, mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://docs.bryfo.com').replace(/\/+$/, '');
const CLIENT_DIR = path.resolve('build/client');
const CF_OUT_ROOT = path.resolve('.cloudflare/output');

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

const spaFallback = path.join(CLIENT_DIR, '__spa-fallback.html');
const hasSpaFallback = await stat(spaFallback)
  .then(() => true)
  .catch(() => false);
if (hasSpaFallback) {
  await copyFile(spaFallback, path.join(CLIENT_DIR, '404.html'));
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

let docsHost = 'docs.bryfo.com';
try {
  docsHost = new URL(SITE_URL).hostname.toLowerCase();
} catch {
  docsHost = 'docs.bryfo.com';
}

const v0Root = path.join(CF_OUT_ROOT, 'v0');
const defaultWorkerDir = path.join(v0Root, 'workers', 'default');
const bundleDir = path.join(defaultWorkerDir, 'bundle');
const assetsDir = path.join(defaultWorkerDir, 'assets');

await rm(CF_OUT_ROOT, { recursive: true, force: true });
await mkdir(bundleDir, { recursive: true });
await cp(CLIENT_DIR, assetsDir, { recursive: true });

const edgeWorker = `export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};
`;

const rootConfig = {
  buildContext: {
    isPreview: false,
  },
};

const workerConfig = {
  name: 'bryfo-docs',
  compatibilityDate: '2026-06-01',
  assets: {
    htmlHandling: 'drop-trailing-slash',
    notFoundHandling: '404-page',
  },
  domains: [docsHost],
  env: {
    ASSETS: { type: 'assets' },
  },
  manifest: {
    type: 'partial',
    mainModule: 'index.mjs',
    modules: {},
  },
};

await Promise.all([
  writeFile(path.join(v0Root, 'config.json'), JSON.stringify(rootConfig, null, 2), 'utf8'),
  writeFile(
    path.join(defaultWorkerDir, 'worker.config.json'),
    JSON.stringify(workerConfig, null, 2),
    'utf8',
  ),
  writeFile(path.join(bundleDir, 'index.mjs'), edgeWorker, 'utf8'),
]);

console.log(
  `[postbuild-seo] Generated sitemap.xml (${routes.length} routes), robots.txt, and .cloudflare/output/v0 (${docsHost})`,
);
