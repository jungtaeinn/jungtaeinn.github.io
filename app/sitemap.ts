import type { MetadataRoute } from 'next';
import { getPostSummaries } from '@/lib/posts';
import { alternates } from '@/lib/i18n';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return (['ko', 'en'] as const).flatMap(locale => {
    const pages = ['/', '/about/', '/posts/'].map(path => ({ path, lastModified: new Date() }));
    const posts = getPostSummaries(locale).map(post => ({
      path: `/posts/${post.slug}/`, lastModified: new Date(post.updated ?? post.date),
    }));
    return [...pages, ...posts].map(({ path, lastModified }) => {
      const { canonical, languages } = alternates(locale, path);
      return { url: canonical, lastModified, alternates: { languages } };
    });
  });
}
