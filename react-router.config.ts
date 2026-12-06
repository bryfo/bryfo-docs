import path from 'node:path';
import type { Config } from '@react-router/dev/config';
import { fumadocsMdx } from 'fumadocs-mdx/vite';
import { runnerImport } from 'vite';
import { getPageImageUrl } from './app/lib/shared';

export default {
  ssr: false,
  async prerender() {
    const paths = new Set<string>(['/', '/zh', '/api/search']);

    const { source, docsLlms } = (
      await runnerImport<typeof import('./app/lib/source.server')>('./app/lib/source.server.ts', {
        plugins: [fumadocsMdx()],
        resolve: {
          alias: {
            '@': path.resolve(import.meta.dirname, './app'),
          },
        },
      })
    ).module;

    for (const locale of ['en', 'zh'] as const) {
      for (const page of source.getPages(locale)) {
        paths.add(page.url);
        paths.add(getPageImageUrl(page).url);
      }
    }

    for (const urlPath of await docsLlms.files()) {
      paths.add(
        urlPath === '/llms.txt' || urlPath === '/llms-full.txt' ? urlPath : `/llms.mdx${urlPath}`,
      );
    }

    return Array.from(paths);
  },
} satisfies Config;
