import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  index('routes/home.tsx'),
  route('zh', 'routes/home.tsx', { id: 'home-zh' }),
  route('docs/*', 'routes/docs.tsx', { id: 'docs-en' }),
  route('zh/docs/*', 'routes/docs.tsx', { id: 'docs-zh' }),
  route('og/docs/*', 'routes/og.docs.tsx', { id: 'og-en' }),
  route('zh/og/docs/*', 'routes/og.docs.tsx', { id: 'og-zh' }),
  route('api/search', 'routes/search.ts'),
  route('llms.txt', 'routes/llms.txt.ts'),
  route('llms-full.txt', 'routes/llms-full.txt.ts'),
  route('llms.mdx/*', 'routes/llms.mdx.ts'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
