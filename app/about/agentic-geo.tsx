import { ExternalLink } from 'lucide-react';
import { ProjectCard } from './project-card';
import type { Locale } from '@/lib/i18n';
import { geoStack } from './tech-stack';
import { jobTitle } from '@/lib/profile';

const project = {
  title: { ko: 'Agentic GEO', en: 'Agentic GEO' },
  date: 'Jul 2026 - Present',
  stack: geoStack,
  achievements: {
    ko: [
      'GEO(Generative Engine Optimization) 핵심 에이전트 4종을 설계·개발했습니다. 고객 의도 분석, 콘텐츠 생성, 스키마 마크업 최적화·적용, 인용 측정을 담당합니다.',
      'AI를 활용해 서비스 기획부터 디자인, 개발, 테스트까지 직접 수행했습니다.',
      '전사 브랜드 확산을 총괄하는 PM으로서 Microsoft 엔지니어 및 브랜드 마케팅팀과 우선순위를 조율하고 서비스별 개발과 일정 관리를 맡았습니다.',
      '미국 출장과 현지 협의를 통해 설화수 US 사업부와의 소통을 전담하고, 설화수 미국 사이트와 에스트라 국내 사이트에 서비스를 적용했습니다.',
    ],
    en: [
      'Designed and built four GEO agents to identify customer intent, generate content, optimize and publish schema markup, and measure citations.',
      'Used AI throughout product planning, design, development and testing.',
      'Led the rollout across Amorepacific brands, coordinating priorities, development and schedules with Microsoft engineers and brand marketing teams.',
      'Served as the primary contact for Sulwhasoo US and traveled to the US to work with the team on site. Launched the platform on the Sulwhasoo US and AESTURA Korea sites.',
    ],
  },
};

export default function AgenticGeo({ locale }: { locale: Locale }) {
  const english = locale === 'en';
  return (
    <ProjectCard id="agentic-geo" project={project} locale={locale}>
      <div className="space-y-1">
        <p className="text-base font-semibold">{english ? 'AI search optimization across Amorepacific brands' : '아모레퍼시픽 전사 브랜드 AI 검색 최적화 플랫폼'}</p>
        <p className="text-muted-foreground">{jobTitle}</p>
      </div>
      <p>{english ? 'AI agents turn questions from reviews and social media into brand content and schema markup. We use citations in AI answers and referral traffic to decide what to improve next.' : '소셜과 리뷰 속 고객 질문을 바탕으로 AI가 브랜드 콘텐츠와 스키마 마크업을 만들고, AI 답변의 인용과 사이트 유입을 분석해 다음 콘텐츠를 개선합니다.'}</p>
      <div className="rounded-lg bg-muted p-4">
        <h4 className="font-semibold">{english ? 'AESTURA Korea · AI search referrals' : '에스트라 국내 사이트 · AI 검색 유입'}</h4>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
          <strong className="text-3xl text-primary">+51%</strong>
          <span className="font-medium tabular-nums">{english ? '1,114 → 1,682 monthly visits' : '월평균 1,114건 → 1,682건'}</span>
        </div>
        <p className="my-2 text-xs leading-relaxed text-muted-foreground">
          {english ? 'Monthly averages before and after rollout across ChatGPT, Gemini, Claude and Perplexity. ChatGPT referrals alone increased by 54%.' : '도입 전후 ChatGPT, Gemini, Claude, Perplexity 합산 기준으로, 이 중 ChatGPT 유입은 54% 증가했습니다.'}
        </p>
        <a className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
          href="https://www.newsworker.co.kr/news/articleView.html?idxno=519165" target="_blank" rel="noopener noreferrer">
          {english ? 'Newsworker · AESTURA tops AI skincare recommendations (Korean)' : '뉴스워커 · 에스트라, 생성형 AI 스킨케어 추천 1위'}
          <ExternalLink className="h-3 w-3 shrink-0" />
        </a>
      </div>
    </ProjectCard>
  );
}
