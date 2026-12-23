import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getPostData } from '@/lib/posts';
import { jobTitle } from '@/lib/profile';

const events = [
  { slug: 'microsoft-industry-summit-2026', name: 'Microsoft Industry Summit', summary: '설화수의 GEO 에이전트 설계와 운영 사례 공동 발표' },
  { slug: 'ax-in-motion-2026', name: 'AX in Motion', summary: '현업 500명 이상이 참여한 사내 행사에서 GEO 사례 소개' },
  { slug: 'technical-geo-seminar', name: 'Technical GEO 설계 및 구현 방법', summary: '아모레퍼시픽 임직원 160명 이상과 GEO 적용 사례 공유' },
];

export default function AgenticGeo() {
  return (
    <>
      <Card id="agentic-geo" className="scroll-mt-24 border-l-4 border-primary break-keep">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between gap-2">
            <CardTitle>Agentic GEO</CardTitle>
            <Badge variant="secondary">2026.07 ~ 현재</Badge>
          </div>
          <p className="font-semibold">아모레퍼시픽 전사 브랜드 AI 검색 최적화 플랫폼</p>
          <p className="text-sm text-muted-foreground">{jobTitle}</p>
        </CardHeader>
        <CardContent className="space-y-5 text-sm leading-relaxed">
          <p>소셜과 리뷰 속 고객 질문을 바탕으로 AI가 브랜드 콘텐츠와 스키마 마크업을 만들고, AI 답변의 인용과 사이트 유입을 분석해 다음 콘텐츠를 개선합니다.</p>
          <div className="rounded-lg bg-muted p-4">
            <h4 className="font-semibold">에스트라 국내 사이트 · AI 검색 유입</h4>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
              <strong className="text-3xl text-primary">+51%</strong>
              <span className="font-medium tabular-nums">월평균 1,114건 → 1,682건</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              도입 전후 ChatGPT, Gemini, Claude, Perplexity 합산 기준으로, 이 중 ChatGPT 유입은 54% 증가했습니다.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold">주요 역할</h4>
            <ul className="list-disc space-y-2 pl-4 marker:text-primary">
              <li>GEO(Generative Engine Optimization) 핵심 에이전트 4종을 설계·개발했습니다. 고객 의도 분석, 콘텐츠 생성, 스키마 마크업 최적화·적용, 인용 측정을 담당합니다.</li>
              <li>AI를 활용해 서비스 기획부터 디자인, 개발, 테스트까지 직접 수행했습니다.</li>
              <li>전사 브랜드 확산을 총괄하는 PM으로서 Microsoft 엔지니어 및 브랜드 마케팅팀과 우선순위를 조율하고 서비스별 개발과 일정 관리를 맡았습니다.</li>
              <li>미국 출장과 현지 협의를 통해 설화수 US 사업부와의 소통을 전담하고, 설화수 미국 사이트와 에스트라 국내 사이트에 서비스를 적용했습니다.</li>
            </ul>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['Multi-Agent', 'AI Search', 'RAG', 'Vision LLM', 'Schema.org', 'Medallion Architecture'].map(tech => (
              <Badge key={tech} variant="outline">{tech}</Badge>
            ))}
          </div>
          <a className="flex items-center gap-1.5 border-t pt-4 text-primary hover:underline"
            href="https://www.newsworker.co.kr/news/articleView.html?idxno=519165" target="_blank" rel="noopener noreferrer">
            뉴스워커 · 에스트라, 생성형 AI 스킨케어 추천 1위
            <ExternalLink className="h-4 w-4 shrink-0" />
          </a>
        </CardContent>
      </Card>
      <section aria-labelledby="talks" className="space-y-3">
        <h3 id="talks" className="text-lg font-semibold">발표와 현장 기록</h3>
        {events.map(({ slug, name, summary }) => {
          const { coverImage, date } = getPostData(slug);
          return (
            <Link key={slug} href={`/posts/${slug}/`}
              className="group flex items-center gap-3 rounded-lg border p-3 transition-colors hover:border-primary sm:gap-4">
              {coverImage && (
                <Image src={coverImage} alt="" width={128} height={96}
                  className="h-20 w-20 shrink-0 rounded-md object-cover sm:h-24 sm:w-32" />
              )}
              <div className="flex-1 space-y-1 break-keep">
                <time dateTime={date} className="text-xs text-muted-foreground">{date.slice(0, 7).replace('-', '.')}</time>
                <h4 className="font-semibold leading-snug group-hover:text-primary">{name}</h4>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">{summary}</p>
              </div>
              <ArrowRight className="hidden h-4 w-4 text-primary sm:block" />
            </Link>
          );
        })}
      </section>
    </>
  );
}
