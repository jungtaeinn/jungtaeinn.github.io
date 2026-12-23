import type { MetadataRoute } from 'next';
import { origin } from '@/lib/i18n';

/**
 * Robots.txt 설정
 * @description 검색 엔진 크롤러에게 사이트 크롤링 규칙 제공
 * @returns {MetadataRoute.Robots} robots.txt 설정
 */
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${origin}/sitemap.xml`,
  };
}

