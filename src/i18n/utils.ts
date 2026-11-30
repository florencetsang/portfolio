import { getRelativeLocaleUrl } from 'astro:i18n';

export const languages = { en: 'English', 'zh-hant': '繁體中文' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/** A piece of text in every supported language. */
export type L<T = string> = Record<Lang, T>;

export const htmlLang: Record<Lang, string> = { en: 'en', 'zh-hant': 'zh-Hant-HK' };
export const ogLocale: Record<Lang, string> = { en: 'en_US', 'zh-hant': 'zh_HK' };

export const isLang = (value: unknown): value is Lang =>
  typeof value === 'string' && value in languages;

export function getLang(locale: string | undefined): Lang {
  return isLang(locale) ? locale : defaultLang;
}

/** Build a link to `path` (e.g. "projects/panorist") in the given language. */
export function url(lang: Lang, path = ''): string {
  return getRelativeLocaleUrl(lang, path.replace(/^\//, ''));
}

/** Path of the current page with its language prefix removed, e.g. "/zh-hant/about/" → "about/". */
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/(zh-hant)(\/|$)/, '/').replace(/^\//, '');
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'en' ? 'en-GB' : 'zh-HK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
