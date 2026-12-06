import type { Route } from './+types/og.docs';
import { generateOGImage } from 'fumadocs-ui/og/takumi';
import { resolveLocale } from '@/lib/i18n';
import { appName } from '@/lib/shared';
import { source } from '@/lib/source.server';

export function loader({ request, params }: Route.LoaderArgs) {
  const pathname = new URL(request.url).pathname;
  const locale = resolveLocale(pathname.startsWith('/zh/') ? 'zh' : 'en');
  const slugs = (params['*'] ?? '')
    .split('/')
    .filter((v) => v.length > 0)
    .slice(0, -1);
  const page = source.getPage(slugs, locale);

  if (!page) throw new Response(undefined, { status: 404 });

  return generateOGImage({
    title: page.data.title,
    description: page.data.description,
    site: appName,
    format: 'webp',
  });
}
