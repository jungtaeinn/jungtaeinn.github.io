import type { Metadata } from 'next';
import { jobTitle } from '@/lib/profile';
import { alternates, author, type Locale } from '@/lib/i18n';
import { getPostSummaries } from '@/lib/posts';
import HeroSection from '@/components/blog/hero-section';
import PostList from '@/components/blog/post-list';
import { WebSiteStructuredData } from '@/components/seo/structured-data';

const descriptions = {
  ko: '정태인의 기술 블로그입니다. AI 에이전트 설계와 개발, GEO 프로젝트 관리, 프론트엔드 아키텍처 경험을 공유합니다.',
  en: 'Taeinn Jung on building AI agents, managing GEO projects and designing frontend systems at Amorepacific.',
};

export function homeMetadata(locale: Locale): Metadata {
  const title = `${locale === 'ko' ? '정태인의 기술 블로그' : 'Taeinn Jung'} | ${jobTitle}`;
  const description = descriptions[locale];
  const urls = alternates(locale, '/');
  const images = ['/images/profile.png'];
  return {
    title, description, alternates: urls,
    openGraph: { title, description, type: 'website', url: urls.canonical, images },
    twitter: { card: 'summary', title, description, images },
  };
}

export default function Home({ locale }: { locale: Locale }) {
  return (
    <>
      <WebSiteStructuredData data={{
        name: 'jungtaeinn.github.io',
        url: alternates(locale, '/').canonical.replace(/\/$/, ''),
        description: descriptions[locale],
        author: author[locale],
      }} />
      <HeroSection locale={locale} />
      <section className="py-8">
        <PostList locale={locale} posts={getPostSummaries(locale)} title={locale === 'ko' ? '최근 글' : 'Recent posts'} showLoadMore />
      </section>
    </>
  );
}
