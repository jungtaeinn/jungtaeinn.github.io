import type { Metadata } from 'next';
import PostArchive from '@/components/blog/post-archive';
import { ArchiveStructuredData } from '@/components/seo/structured-data';
import { getPostSummaries } from '@/lib/posts';
import { alternates, type Locale } from '@/lib/i18n';

export function archiveMetadata(locale: Locale): Metadata {
  const title = locale === 'ko' ? '모든 포스트' : 'All posts';
  const description = locale === 'ko' ? 'AI 에이전트, GEO, 프론트엔드 개발 경험과 프로젝트 회고를 담은 글 모음입니다.' : 'Engineering articles and talks about AI agents, GEO and frontend development.';
  const urls = alternates(locale, '/posts/');
  return {
    title, description, alternates: urls,
    openGraph: { title, description, type: 'website', url: urls.canonical },
    twitter: { title, description, card: 'summary' },
  };
}

export default function Archive({ locale }: { locale: Locale }) {
  const posts = getPostSummaries(locale);
  return (
    <>
      <ArchiveStructuredData locale={locale} posts={posts} />
      <PostArchive locale={locale} posts={posts} />
    </>
  );
}
