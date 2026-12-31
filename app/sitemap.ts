import type { MetadataRoute } from 'next';
import { getPostSummaries } from '@/lib/posts';
import { alternates } from '@/lib/i18n';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return (['ko', 'en'] as const).flatMap(locale => {
    const posts = getPostSummaries(locale).map(post => ({
      path: `/posts/${post.slug}/`, lastModified: new Date(post.updated ?? post.date),
    }));
    // Only change these dates when the corresponding content changes.
    const latestPost = posts.length
      ? new Date(Math.max(...posts.map(post => post.lastModified.getTime())))
      : undefined;
    const pages = [
      { path: '/', lastModified: latestPost },
      { path: '/about/', lastModified: new Date('2026-12-23') },
      { path: '/posts/', lastModified: latestPost },
    ];
    return [...pages, ...posts].map(({ path, lastModified }) => {
      const { canonical, languages } = alternates(locale, path);
      return { url: canonical, lastModified, alternates: { languages } };
    });
  });
}
