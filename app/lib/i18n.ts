import { defineI18n } from 'fumadocs-core/i18n';
import { defineI18nUI } from 'fumadocs-ui/i18n';

export const i18n = defineI18n({
  defaultLanguage: 'en',
  languages: ['en', 'zh'],
  hideLocale: 'default-locale',
  parser: 'dir',
});

export type AppLocale = (typeof i18n.languages)[number];

export function resolveLocale(lang?: string): AppLocale {
  return lang === 'zh' ? 'zh' : 'en';
}

export const i18nUI = defineI18nUI(i18n, {
  en: {
    displayName: 'English',
  },
  zh: {
    displayName: '简体中文',
    search: '搜索文档…',
    searchNoResult: '未找到相关文档',
    toc: '本页目录',
    tocNoHeadings: '暂无章节',
    lastUpdate: '更新于',
    chooseLanguage: '选择语言',
    nextPage: '下一页',
    previousPage: '上一页',
    chooseTheme: '外观主题',
    editOnGithub: '在 GitHub 查看源码',
  },
});
