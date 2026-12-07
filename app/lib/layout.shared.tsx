import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { BryfoLogo } from '@/components/BryfoLogo';
import { i18n, type AppLocale } from './i18n';
import { appName, siteLinks } from './shared';

export function baseOptions(locale: AppLocale = 'en'): BaseLayoutProps {
  const isZh = locale === 'zh';

  return {
    i18n,
    nav: {
      url: isZh ? '/zh' : '/',
      title: (
        <span className="inline-flex items-center gap-2.5 font-semibold tracking-tight">
          <BryfoLogo className="size-6 shrink-0" />
          <span>{appName}</span>
          <span className="rounded-md border border-fd-border bg-fd-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-fd-muted-foreground">
            v0.2.3
          </span>
        </span>
      ),
    },
    links: [
      {
        text: isZh ? '使用指南' : 'Guides',
        url: isZh ? '/zh/docs/guides' : '/docs/guides',
        active: 'nested-url',
      },
      {
        text: isZh ? '自托管与运维' : 'Self-Hosting',
        url: isZh ? '/zh/docs/self-hosting' : '/docs/self-hosting',
        active: 'nested-url',
      },
      {
        text: 'API & MCP',
        url: isZh ? '/zh/docs/api' : '/docs/api',
        active: 'nested-url',
      },
      {
        text: isZh ? '安全与架构' : 'Architecture',
        url: isZh ? '/zh/docs/architecture' : '/docs/architecture',
        active: 'nested-url',
      },
      {
        text: isZh ? '官网' : 'Website',
        url: isZh ? siteLinks.websiteZh : siteLinks.website,
        external: true,
      },
      {
        text: 'Bryfo Cloud',
        url: siteLinks.cloud,
        external: true,
      },
    ],
    githubUrl: siteLinks.github,
  };
}
