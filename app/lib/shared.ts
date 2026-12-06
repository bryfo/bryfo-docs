import { createGetUrl } from 'fumadocs-core/source';
import { i18n } from './i18n';

export const appName = 'Bryfo Docs';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const siteLinks = {
  website: 'https://bryfo.com',
  websiteZh: 'https://bryfo.com/zh',
  cloud: 'https://app.bryfo.com',
  github: 'https://github.com/bryfo/bryfo',
};

export const gitConfig = {
  user: 'bryfo',
  repo: 'bryfo',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute, i18n);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.webp'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
