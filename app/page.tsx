import { jobTitle } from '@/lib/profile';
import type { Metadata } from 'next';
import { getPostSummaries } from '@/lib/posts';
import HeroSection from '@/components/blog/hero-section';
import PostList from '@/components/blog/post-list';
import { WebSiteStructuredData } from '@/components/seo/structured-data';

const title = `정태인의 기술 블로그 | ${jobTitle}`;
const description = '정태인의 기술 블로그입니다. AI 에이전트 설계와 개발, GEO 프로젝트 관리, 프론트엔드 아키텍처 경험을 공유합니다.';

/**
 * 메인 페이지 메타데이터
 * @description SEO 최적화를 위한 메인 페이지 메타데이터
 */
export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'Applied AI Engineer',
    'Project Manager',
    'Agentic GEO',
    'Frontend',
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Web Development',
    'Monorepo',
    'Turborepo',
    'Performance Optimization',
    'AI Automation',
    'Tech Blog',
    '프론트엔드',
    '개발 블로그',
    '정태인',
  ],
  openGraph: {
    title,
    description,
    type: 'website',
    url: 'https://jungtaeinn.github.io',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  alternates: {
    canonical: 'https://jungtaeinn.github.io',
  },
};

export default function HomePage() {
  const posts = getPostSummaries();

  return (
    <>
      {/* 구조화된 데이터 추가 */}
      <WebSiteStructuredData
        data={{
          name: 'jungtaeinn.github.io',
          url: 'https://jungtaeinn.github.io',
          description,
          author: 'jungtaeinn',
        }}
      />

      <div className="flex flex-col">
        <HeroSection />
        
        <section className="py-8">
          <PostList 
            posts={posts}
            title="Recent Posts"
            description="Latest thoughts and insights"
            showLoadMore={true}
          />
        </section>
      </div>
    </>
  );
}
