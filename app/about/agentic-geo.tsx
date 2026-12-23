import { ProjectCard } from './project-card';
import type { Locale } from '@/lib/i18n';
import { geoStack } from './tech-stack';

const project = {
  id: 'agentic-geo',
  post: 'microsoft-industry-summit-2026',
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
      '에스트라 국내 공식 사이트에는 네 에이전트 중 스키마 마크업 AI 에이전트만 적용했습니다. 제품 정보와 FAQ의 스키마 생성·최적화를 자동화하고, AI 답변에서 공식 사이트의 인용률을 높이기 위한 추가 개선안을 직접 제안하고 반영했습니다.',
      '설화수의 제안으로 시작한 프로젝트를 설화수 팀과 함께 구체화했습니다. 미국 출장과 현지 협의를 통해 설화수 US 사업부와의 소통을 전담했으며, 2027년 6월을 목표로 네 에이전트를 모두 연동한 설화수 전체 서비스 출시를 준비하고 있습니다.',
    ],
    en: [
      'Designed and built four generative engine optimization (GEO) agents to identify customer intent in social posts and reviews, generate brand content, optimize and publish schema markup, and measure citations. We use citations in AI answers and referral traffic to decide what to improve next.',
      'Used AI throughout product planning, design, development and testing.',
      'Led the rollout across Amorepacific brands, coordinating priorities, development and schedules with Microsoft engineers and brand marketing teams.',
      'Deployed only the schema markup agent on AESTURA’s Korean site. I automated schema generation and optimization for product information and FAQs, and recommended and implemented additional changes to help AI engines cite the site more often.',
      'Worked with Sulwhasoo to develop its initial proposal into the Agentic GEO platform. I traveled to the US as the primary contact for Sulwhasoo’s US team. We’re targeting June 2027 for the launch of all four agents together at Sulwhasoo.',
    ],
  },
};

const metrics = [
  {
    label: { ko: 'AI 경유 유입 · 월평균', en: 'AI referrals · monthly average' },
    counts: '1,114 → 1,682',
    change: '+51%',
  },
  {
    label: { ko: 'Copilot 답변 인용 · 월별 합계', en: 'Copilot citations · monthly total' },
    counts: '41 → 592',
    change: '14.4×',
  },
  {
    label: { ko: 'Google AI 검색 노출 · 월별 일평균', en: 'Google AI search impressions · daily average by month' },
    counts: '1,192 → 2,958',
    change: '+148%',
  },
];

export default function AgenticGeo({ locale }: { locale: Locale }) {
  const english = locale === 'en';
  return (
    <ProjectCard project={project} locale={locale}>
      <figure className="rounded-lg bg-muted p-4">
        <figcaption className="font-semibold">{english ? 'AESTURA Korea · Before and after GEO improvements' : '에스트라 국내 사이트 · GEO 개선 전후'}</figcaption>
        <dl className="mt-2 divide-y divide-foreground/10 tabular-nums">
          {metrics.map(({ label, counts, change }) => (
            <div key={label.en} className="grid grid-cols-[1fr_auto] items-center gap-x-2 py-2">
              <dt className="text-xs text-muted-foreground">{label[locale]}</dt>
              <dd className="contents">
                <span className="col-start-1 font-medium">{counts}</span>
                <strong className="col-start-2 row-span-2 row-start-1 text-xl text-primary">{change}</strong>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {english ? 'ChatGPT, Gemini, Claude and Perplexity together sent 568 more visits per month on average. ChatGPT referrals alone rose 54%.' : 'ChatGPT, Gemini, Claude, Perplexity를 통한 방문은 월평균 568건 늘었습니다. 이 중 ChatGPT 유입은 54% 증가했습니다.'}
        </p>
      </figure>
    </ProjectCard>
  );
}
