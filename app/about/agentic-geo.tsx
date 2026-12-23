import { ProjectCard } from './project-card';
import type { Locale } from '@/lib/i18n';
import { geoStack } from './tech-stack';

const project = {
  id: 'agentic-geo',
  title: {
    ko: 'Agentic GEO - 아모레퍼시픽 전사 브랜드 AI 검색 최적화 플랫폼',
    en: 'Agentic GEO - AI Search Optimization Platform for Amorepacific Brands',
  },
  date: 'Jul 2026 - Present',
  badge: 'Team: 10 Members',
  stack: geoStack,
  achievements: {
    ko: [
      'GEO(Generative Engine Optimization) 핵심 에이전트 4종을 설계·개발했습니다. 소셜과 리뷰에서 고객의 질문 의도를 분석하고, 브랜드 콘텐츠를 생성하며, 스키마 마크업을 최적화해 사이트에 적용합니다. AI 답변의 인용과 사이트 유입을 분석해 다음 콘텐츠를 개선합니다.',
      'AI를 활용해 서비스 기획부터 디자인, 개발, 테스트까지 직접 수행했습니다.',
      '전사 브랜드 확산을 총괄하는 PM으로서 Microsoft 엔지니어 및 브랜드 마케팅팀과 우선순위를 조율하고 서비스별 개발과 일정 관리를 맡았습니다.',
      '미국 출장과 현지 협의를 통해 설화수 US 사업부와의 소통을 전담하고, 설화수 미국 사이트와 에스트라 국내 사이트에 서비스를 적용했습니다.',
    ],
    en: [
      'Designed and built four generative engine optimization (GEO) agents to identify customer intent in social posts and reviews, generate brand content, optimize and publish schema markup, and measure citations. We use citations in AI answers and referral traffic to decide what to improve next.',
      'Used AI throughout product planning, design, development and testing.',
      'Led the rollout across Amorepacific brands, coordinating priorities, development and schedules with Microsoft engineers and brand marketing teams.',
      'Served as the primary contact for Sulwhasoo US and traveled to the US to work with the team on site. Launched the platform on the Sulwhasoo US and AESTURA Korea sites.',
    ],
  },
};

export default function AgenticGeo({ locale }: { locale: Locale }) {
  const english = locale === 'en';
  return (
    <ProjectCard project={project} locale={locale}>
      <figure className="rounded-lg bg-muted p-4">
        <figcaption className="font-semibold">{english ? 'AESTURA Korea · AI search referrals' : '에스트라 국내 사이트 · AI 검색 유입'}</figcaption>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
          <strong className="text-3xl text-primary">+51%</strong>
          <span className="font-medium tabular-nums">{english ? '1,114 → 1,682 monthly visits' : '월평균 1,114건 → 1,682건'}</span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {english ? 'Monthly averages before and after rollout across ChatGPT, Gemini, Claude and Perplexity. ChatGPT referrals alone increased by 54%.' : '도입 전후 ChatGPT, Gemini, Claude, Perplexity 합산 기준으로, 이 중 ChatGPT 유입은 54% 증가했습니다.'}
        </p>
      </figure>
    </ProjectCard>
  );
}
