export type Locale = 'ko' | 'en';

export const origin = 'https://jungtaeinn.github.io';
export const author = { ko: '정태인', en: 'Taeinn Jung' };

export function localized(locale: Locale, path: string) {
  return (locale === 'en' ? '/en' : '') + path;
}

export function alternates(locale: Locale, path: string) {
  const ko = origin + path;
  const en = origin + localized('en', path);
  return { canonical: locale === 'ko' ? ko : en, languages: { ko, en, 'x-default': ko } };
}
