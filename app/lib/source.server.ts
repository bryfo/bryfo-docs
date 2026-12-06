import { llms, loader, multiple } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/plugins/lucide-icons';
import { docs } from './docs';
import { i18n } from './i18n';
import { openapi } from './openapi.server';
import { docsRoute } from './shared';

const openapiPages = await openapi.staticSource({
  baseDir: 'api/rest',
  per: 'tag',
});

export const source = loader({
  i18n,
  baseUrl: docsRoute,
  source: multiple({
    docs: docs.toFumadocsSource(),
    openapi: openapiPages,
  }),
  plugins: [lucideIconsPlugin(), openapi.loaderPlugin()],
});

export const docsLlms = llms(source, {
  renderPage: async (page) => {
    if ('getText' in page.data && typeof page.data.getText === 'function') {
      return `# ${page.data.title} (${page.url})\n\n${await page.data.getText('processed')}`;
    }
    const rawStructured = 'structuredData' in page.data ? page.data.structuredData : undefined;
    const resolved =
      typeof rawStructured === 'function' ? await rawStructured() : rawStructured;
    const body = resolved
      ? resolved.contents.map((item: { content: string }) => item.content).join('\n\n')
      : (page.data.description ?? '');
    return `# ${page.data.title} (${page.url})\n\n${body}`;
  },
  renderUrl: (item) => (/^\/.*\.(md|txt)$/.test(item.url) ? `/llms.mdx${item.url}` : item.url),
});
