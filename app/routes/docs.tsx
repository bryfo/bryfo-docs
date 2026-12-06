import { use } from 'react';
import type { Route } from './+types/docs';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { useFumadocsLoader } from 'fumadocs-core/source/client';
import type { TOCItemType } from 'fumadocs-core/toc';
import type { OpenAPIPageProps } from 'fumadocs-openapi/ui';
import { useMDXComponents } from '@/components/mdx';
import { OpenAPIClientPage } from '@/components/OpenAPIClientPage';
import { docs } from '@/lib/docs';
import { resolveLocale } from '@/lib/i18n';
import { baseOptions } from '@/lib/layout.shared';
import { getPageImageUrl, gitConfig } from '@/lib/shared';
import { source } from '@/lib/source.server';

export async function loader({ request, params }: Route.LoaderArgs) {
  const pathname = new URL(request.url).pathname;
  const locale = resolveLocale(pathname.startsWith('/zh/') ? 'zh' : 'en');
  const slugs = (params['*'] ?? '').split('/').filter((v) => v.length > 0);
  const page = source.getPage(slugs, locale);
  if (!page) throw new Response('Not found', { status: 404 });

  const pageTree = await source.serializePageTree(source.getPageTree(locale));
  const imagePath = getPageImageUrl(page).url;

  if ('getOpenAPIPageProps' in page.data) {
    return {
      kind: 'openapi' as const,
      locale,
      title: page.data.title ?? 'API Reference',
      description: page.data.description ?? '',
      full: Boolean(page.data.full),
      toc: page.data.toc,
      apiProps: page.data.getOpenAPIPageProps(),
      pageTree,
      imagePath,
    };
  }

  const mdxUrl = page.url.endsWith('.md') ? `/llms.mdx${page.url}` : `/llms.mdx${page.url}.md`;
  await docs.getPage(page.path)?.load();
  return {
    kind: 'mdx' as const,
    locale,
    path: page.path,
    markdownUrl: mdxUrl,
    pageTree,
    imagePath,
  };
}

function MdxContent({
  path,
  markdownUrl,
  imagePath,
}: {
  path: string;
  markdownUrl: string;
  imagePath: string;
}) {
  const page = docs.getPage(path);
  if (!page) throw new Error(`unknown page: ${path}`);

  const { body: Mdx, toc } = use(page.load());

  return (
    <DocsPage toc={toc}>
      <title>{`${page.title} · Bryfo Docs`}</title>
      <meta name="description" content={page.description} />
      <meta property="og:image" content={imagePath} />
      <DocsTitle>{page.title}</DocsTitle>
      <DocsDescription>{page.description}</DocsDescription>
      <div className="-mt-4 flex flex-row items-center gap-2 border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/tree/${gitConfig.branch}/docs`}
        />
      </div>
      <DocsBody>
        <Mdx components={useMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

function OpenAPIContent({
  title,
  description,
  full,
  toc,
  apiProps,
  imagePath,
}: {
  title: string;
  description: string;
  full: boolean;
  toc: TOCItemType[];
  apiProps: OpenAPIPageProps;
  imagePath: string;
}) {
  return (
    <DocsPage toc={toc} full={full}>
      <title>{`${title} · Bryfo Docs`}</title>
      <meta name="description" content={description} />
      <meta property="og:image" content={imagePath} />
      <DocsTitle>{title}</DocsTitle>
      <DocsDescription>{description}</DocsDescription>
      <DocsBody>
        <OpenAPIClientPage {...apiProps} />
      </DocsBody>
    </DocsPage>
  );
}

export default function Page({ loaderData }: Route.ComponentProps) {
  const data = useFumadocsLoader(loaderData);

  return (
    <DocsLayout {...baseOptions(data.locale)} tree={data.pageTree}>
      {data.kind === 'openapi' ? (
        <OpenAPIContent
          title={data.title ?? 'API Reference'}
          description={data.description}
          full={data.full}
          toc={data.toc as unknown as TOCItemType[]}
          apiProps={data.apiProps as unknown as OpenAPIPageProps}
          imagePath={data.imagePath}
        />
      ) : (
        <MdxContent
          path={data.path}
          markdownUrl={data.markdownUrl}
          imagePath={data.imagePath}
        />
      )}
    </DocsLayout>
  );
}
