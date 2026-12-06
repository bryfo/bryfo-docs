import type { Route } from './+types/home';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { BookOpen, Server, ShieldCheck, Terminal, ArrowRight, FileCode2 } from 'lucide-react';
import { Link } from 'react-router';
import { resolveLocale } from '@/lib/i18n';
import { baseOptions } from '@/lib/layout.shared';

export function loader({ request }: Route.LoaderArgs) {
  const pathname = new URL(request.url).pathname;
  return { locale: resolveLocale(pathname === '/zh' || pathname.startsWith('/zh/') ? 'zh' : 'en') };
}

export function meta({ data }: Route.MetaArgs) {
  const isZh = data?.locale === 'zh';
  return [
    {
      title: isZh
        ? 'Bryfo 文档 — 开源隐私优先的 AI 邮件工作台'
        : 'Bryfo Documentation — Privacy-First AI Email Workspace',
    },
    {
      name: 'description',
      content: isZh
        ? 'Bryfo 官方中英双语文档：工作台使用指南、Docker 自托管与初始管理员配置、全量环境变量、/admin 热配置控制台、REST/SSE/MCP 接口契约与双向 PII 脱敏安全架构。'
        : 'Official documentation for Bryfo: workspace user guides, Docker self-hosting & initial admin setup, full environment variables, /admin control plane, REST/SSE/MCP references, and bidirectional PII privacy architecture.',
    },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const isZh = loaderData.locale === 'zh';
  const prefix = isZh ? '/zh/docs' : '/docs';

  const sections = isZh
    ? [
        {
          title: '使用指南（Guides）',
          desc: '连接 Gmail / Outlook / 163 / QQ 邮箱、Screener 陌生人拦截、The Feed 订阅流、早晚 AI 简报、混合搜索算子、0 积分 BYOK 与快捷键。',
          href: `${prefix}/guides`,
          icon: BookOpen,
          badge: '终端用户',
        },
        {
          title: '自托管与管理台（Self-Hosting & Admin）',
          desc: 'Docker Compose 部署与初始管理员账号配置、45+ 全量环境变量表、OIDC/XOAUTH2/S3/R2 热配置、Stalwart 自建邮局、加密备份与密钥轮换。',
          href: `${prefix}/self-hosting`,
          icon: Server,
          badge: '站长与运维',
        },
        {
          title: '接口与 MCP 协议（API & MCP）',
          desc: 'REST /api/v1 交互式 OpenAPI 文档、/api/v1/events 实时 SSE 事件流、内置 bryfo-mail Streamable HTTP MCP 服务端与托管邮局契约。',
          href: `${prefix}/api`,
          icon: Terminal,
          badge: '开发者与 Agent',
        },
        {
          title: '安全与系统架构（Architecture & Security）',
          desc: '单二进制与拆分拓扑、双向 PII 隐私脱敏状态机、netguard 防 DNS 重绑定、CSP/PDF.js 沙盒隔离与双资金池账本设计。',
          href: `${prefix}/architecture`,
          icon: ShieldCheck,
          badge: '架构与审计',
        },
      ]
    : [
        {
          title: 'Workspace Guides',
          desc: 'Connect Gmail, Outlook, 163, QQ, or custom IMAP mailboxes, master Screener, The Feed, AI Briefs, hybrid search syntax, 0-credit BYOK, and keyboard shortcuts.',
          href: `${prefix}/guides`,
          icon: BookOpen,
          badge: 'End Users',
        },
        {
          title: 'Self-Hosting & Admin',
          desc: 'Docker Compose setup & initial admin credentials, 45+ environment variable reference, OIDC/XOAUTH2/S3/R2 hot-reload, Stalwart v1.2.1 mailserver, backups, and key rotation.',
          href: `${prefix}/self-hosting`,
          icon: Server,
          badge: 'Operators',
        },
        {
          title: 'API & MCP Reference',
          desc: 'Interactive OpenAPI endpoints (/api/v1), real-time SSE streams, Streamable HTTP /mcp server (12 tools with human approval), and Managed Mailserver Rev 2 DTOs.',
          href: `${prefix}/api`,
          icon: Terminal,
          badge: 'Developers',
        },
        {
          title: 'Architecture & Security',
          desc: 'Single-binary Go + React 19 topology, SHA-256 deduplicated storage, RRF hybrid vector search, 7-validator bidirectional PII redaction, and netguard SSRF isolation.',
          href: `${prefix}/architecture`,
          icon: ShieldCheck,
          badge: 'Security & Core',
        },
      ];

  return (
    <HomeLayout {...baseOptions(loaderData.locale)}>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-14 md:py-20">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-muted/60 px-3 py-1 text-xs font-medium text-fd-muted-foreground">
            <span>MIT Open Source</span>
            <span>·</span>
            <span>self_hosted &amp; cloud</span>
            <span>·</span>
            <a href="/llms.txt" className="font-mono underline underline-offset-4 hover:text-fd-foreground">
              /llms.txt
            </a>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-fd-foreground sm:text-5xl">
            {isZh
              ? '一处安静、私密的 AI 邮件工作台文档'
              : 'Documentation for a fast, private AI email workspace.'}
          </h1>

          <p className="text-base leading-relaxed text-fd-muted-foreground sm:text-lg">
            {isZh
              ? '从 Docker 自托管与初始管理员引导、主流邮箱接入排障、双向脱敏 AI 助手，到接入外部 MCP 编程代理与多租户生产运维。'
              : 'Everything you need to use, self-host, administer, and integrate Bryfo — from initial admin bootstrap and calm inbox triage to PII-shielded AI and Streamable HTTP MCP agents.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={`${prefix}/self-hosting`}
              className="inline-flex items-center gap-2 rounded-xl bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>{isZh ? '5 分钟快速自托管' : '5-Minute Self-Hosting'}</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              to={`${prefix}/guides`}
              className="inline-flex items-center gap-2 rounded-xl border border-fd-border bg-fd-card px-4 py-2.5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              <span>{isZh ? '浏览工作台指南' : 'Explore User Guide'}</span>
            </Link>
            <a
              href="/llms-full.txt"
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 font-mono text-xs text-fd-muted-foreground transition-colors hover:text-fd-foreground"
            >
              <FileCode2 className="size-4" />
              <span>llms-full.txt</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {sections.map((sec) => {
            const Icon = sec.icon;
            return (
              <Link
                key={sec.href}
                to={sec.href}
                className="group flex flex-col justify-between rounded-2xl border border-fd-border bg-fd-card p-6 transition-colors hover:border-fd-primary/60 hover:bg-fd-accent/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl border border-fd-border bg-fd-muted text-fd-foreground">
                      <Icon className="size-5" />
                    </span>
                    <span className="rounded-md border border-fd-border px-2 py-0.5 font-mono text-[11px] text-fd-muted-foreground">
                      {sec.badge}
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-semibold tracking-tight text-fd-foreground group-hover:text-fd-primary">
                    {sec.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-fd-muted-foreground">{sec.desc}</p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-fd-foreground group-hover:text-fd-primary">
                  <span>{isZh ? '阅读章节' : 'Read section'}</span>
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </HomeLayout>
  );
}
