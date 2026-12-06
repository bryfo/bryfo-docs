import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Link, useLocation } from 'react-router';
import { baseOptions } from '@/lib/layout.shared';

export function meta() {
  return [{ title: 'Not Found · Bryfo Docs' }];
}

export default function NotFound() {
  const { pathname } = useLocation();
  const isZh = pathname === '/zh' || pathname.startsWith('/zh/');

  return (
    <HomeLayout {...baseOptions(isZh ? 'zh' : 'en')}>
      <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-fd-muted-foreground">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">
          {isZh ? '未找到该文档页面' : 'Page Not Found'}
        </h1>
        <p className="mt-2 max-w-md text-sm text-fd-muted-foreground">
          {isZh
            ? '请求的路径不存在或已迁移，请返回文档首页或使用顶部搜索框检索。'
            : 'The requested documentation page does not exist or has moved.'}
        </p>
        <Link
          className="mt-6 rounded-xl bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
          to={isZh ? '/zh/docs/guides' : '/docs/guides'}
        >
          {isZh ? '前往使用指南' : 'Browse Guides'}
        </Link>
      </div>
    </HomeLayout>
  );
}
