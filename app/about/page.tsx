import { jobTitle } from '@/lib/profile';
import AgenticGeo from './agentic-geo';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PersonStructuredData } from '@/components/seo/structured-data';
import { Github, Mail, Linkedin, Instagram, MapPin, Calendar, FileText, ExternalLink } from 'lucide-react';

const title = `About - jungtaeinn | ${jobTitle}`;
const description = '아모레퍼시픽에서 Agentic GEO의 핵심 AI 에이전트를 설계·개발하고 전사 브랜드 도입을 총괄하는 정태인입니다.';

/**
 * About 페이지 메타데이터
 * @description SEO 최적화를 위한 About 페이지 메타데이터
 */
export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'Applied AI Engineer',
    'Project Manager',
    'Agentic GEO',
    '정태인',
    'JungTaeInn',
    'Speaker at Datadog',
    'React Developer',
    'Next.js Developer',
    'TypeScript',
    'AMOREPACIFIC',
    '아모레퍼시픽',
    'Monorepo',
    'Turborepo',
    'Frontend Architecture',
    'Performance Optimization',
    'SEO',
    'GEO'
  ],
  openGraph: {
    title,
    description,
    type: 'profile',
    url: 'https://jungtaeinn.github.io/about',
    images: [
      {
        url: 'https://jungtaeinn.github.io/images/profile.png',
        width: 400,
        height: 400,
        alt: 'jungtaeinn profile',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title,
    description,
    images: ['https://jungtaeinn.github.io/images/profile.png'],
  },
  alternates: {
    canonical: 'https://jungtaeinn.github.io/about',
  },
};

export default function AboutPage() {
  return (
    <>
      {/* 구조화된 데이터 추가 */}
      <PersonStructuredData
        data={{
          name: '정태인',
          jobTitle,
          description,
          url: 'https://jungtaeinn.github.io',
          email: 'asgard5493@gmail.com',
          image: 'https://jungtaeinn.github.io/images/profile.png',
          sameAs: [
            'https://github.com/jungtaeinn',
            'https://www.linkedin.com/in/jungtaeinn5493',
            'https://instagram.com/_jungtaeinn',
          ],
          knowsAbout: [
            'Generative Engine Optimization',
            'AI Agents',
            'Project Management',
            '정태인',
            '프론트엔드',
            '프론트엔드 개발자',
            'Frontend Architecture',
            'Frontend Development',
            'React',
            'Next.js',
            'TypeScript',
            'JavaScript',
            'Monorepo Architecture',
            'Turborepo',
            'Performance Optimization',
            'AI Automation',
            'Web Development',
            'Node.js',
            'Python',
          ],
        }}
      />

      <div className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Profile Section */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
              <Card>
                <CardHeader className="text-center">
                  <div className="relative mx-auto w-32 h-32 mb-4">
                    <Image
                      src="/images/profile.png"
                      alt="정태인 프로필"
                      fill
                      className="rounded-full object-cover"
                      sizes="128px"
                      quality={90}
                    />
                  </div>
                  <CardTitle className="text-2xl">JungTaeInn</CardTitle>
                  <p className="text-sm text-muted-foreground text-balance">{jobTitle}</p>
                </CardHeader>
                <details className="peer lg:hidden">
                  <summary className="cursor-pointer px-6 pb-5 text-center text-sm text-primary">경력 · 학력 · 기술 스택 · 연락처</summary>
                </details>
                <CardContent className="hidden space-y-4 peer-open:block lg:block">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Seoul, Korea</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>2016 - Present</span>
                  </div>
                  
                  {/* Career Section */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Career</h4>
                    <div className="space-y-3">
                      {/* AMOREPACIFIC - Current Job */}
                      <div className="flex items-center gap-3 border-l-2 border-primary pl-3">
                        <div className="relative w-10 h-10 flex-shrink-0">
                          <Image
                            src="/images/amorepacific_logo.jpeg"
                            alt="AMOREPACIFIC"
                            fill
                            className="rounded-md object-cover"
                            sizes="40px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm text-balance">{jobTitle}</div>
                          <div className="text-xs text-muted-foreground">AMOREPACIFIC</div>
                          <div className="text-xs text-muted-foreground">2020.07 - Present</div>
                        </div>
                      </div>
                      
                      {/* GS ITM - Previous Job */}
                      <div className="flex items-center gap-3 border-l-2 border-muted pl-3">
                        <div className="relative w-10 h-10 flex-shrink-0">
                          <Image
                            src="/images/gsitm_logo.jpeg"
                            alt="GS ITM"
                            fill
                            className="rounded-md object-cover"
                            sizes="40px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm">FullStack Developer</div>
                          <div className="text-xs text-muted-foreground">GS ITM</div>
                          <div className="text-xs text-muted-foreground">2016.01 - 2020.06</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Education Section */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Education</h4>
                    <div className="space-y-3">
                      {/* Yonsei University - Master's */}
                      <div className="border-l-2 border-primary pl-3">
                        {/* Mobile/Tablet Layout */}
                        <div className="flex items-center gap-3 xl:hidden">
                          <div className="relative w-10 h-10 flex-shrink-0">
                            <Image
                              src="/images/yonsei_logo.jpeg"
                              alt="Yonsei University"
                              fill
                              className="rounded-md object-cover"
                              sizes="40px"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm">Computer Software Master&apos;s degree</div>
                            <div className="text-xs text-muted-foreground">Yonsei University</div>
                            <div className="text-xs text-muted-foreground">2022.03 - 2024.02</div>
                          </div>
                        </div>
                        
                        {/* Desktop Layout (1024px+) */}
                        <div className="hidden xl:block">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 flex-shrink-0">
                              <Image
                                src="/images/yonsei_logo.jpeg"
                                alt="Yonsei University"
                                fill
                                className="rounded-md object-cover"
                                sizes="40px"
                              />
                            </div>
                            <div className="font-medium text-sm">Computer Software Master&apos;s degree</div>
                          </div>
                          <div className="mt-1 ml-13 space-y-0.5">
                            <div className="text-xs text-muted-foreground">Yonsei University</div>
                            <div className="text-xs text-muted-foreground">2022.03 - 2024.02</div>
                          </div>
                        </div>
                      </div>
                      
                      {/* H.U.F.S - Bachelor's */}
                      <div className="border-l-2 border-muted pl-3">
                        {/* Mobile/Tablet Layout */}
                        <div className="flex items-center gap-3 xl:hidden">
                          <div className="relative w-10 h-10 flex-shrink-0">
                            <Image
                              src="/images/hufs_logo.jpeg"
                              alt="Hankuk University of Foreign Studies"
                              fill
                              className="rounded-md object-cover"
                              sizes="40px"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm">Information Communication Engineering Bachelor&apos;s degree</div>
                            <div className="text-xs text-muted-foreground">Hankuk University of Foreign Studies</div>
                            <div className="text-xs text-muted-foreground">2010.03 - 2016.08</div>
                          </div>
                        </div>
                        
                        {/* Desktop Layout (1024px+) */}
                        <div className="hidden xl:block">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 flex-shrink-0">
                              <Image
                                src="/images/hufs_logo.jpeg"
                                alt="Hankuk University of Foreign Studies"
                                fill
                                className="rounded-md object-cover"
                                sizes="40px"
                              />
                            </div>
                            <div className="font-medium text-sm">Information Communication Engineering Bachelor&apos;s degree</div>
                          </div>
                          <div className="mt-1 ml-13 space-y-0.5">
                            <div className="text-xs text-muted-foreground">Hankuk University of Foreign Studies</div>
                            <div className="text-xs text-muted-foreground">2010.03 - 2016.08</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 space-y-4">
                    {/* Tech Stack */}
                    <div className="space-y-2">
                      <h4 className="font-semibold">Tech Stack</h4>
                      <div className="flex flex-wrap gap-1">
                        {['AI Agents', 'RAG', 'Vision LLM', 'AI Search', 'Architecture Design', 'DT', 'AX', 'AI', 'TypeScript', 'React', 'Next.js', 'JavaScript', 'Node.js', 'Python', 'Java',
                          'Vite', 'TanStack', 'Zustand', 'Redux', 'MobX',
                          'Tailwind CSS', 'Radix UI', 'OpenAI Apps SDK', 'ACP', 'MCP', 'Schema.org',
                          'Jest', 'Playwright', 'Docker', 'k8s', 'Pnpm'].map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs text-center">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Tools & Services */}
                    <div className="space-y-2">
                      <h4 className="font-semibold">Tools & Services</h4>
                      <div className="flex flex-wrap gap-1">
                        {['Claude Code', 'Cursor AI', 'Codex', 'Github Copilot', 'Intellij', 'Github', 'Gitlab', 'Jenkins', 'Figma MCP',
                          'Jira', 'Wiki', 'Docusaurus', 'Storybook', 'Changesets', 'JSDoc', 'Eslint', 'Prettier',
                          'SEO', 'GEO', 'GA', 'Datadog', 'Sentry', 'Splunk', 'Turborepo', 'Monorepo', 'n8n'].map((tool) => (
                          <Badge key={tool} variant="outline" className="text-xs text-center">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Areas of Interest */}
                    <div className="space-y-2">
                      <h4 className="font-semibold">Areas of Interest</h4>
                      <div className="flex flex-wrap gap-1">
                        {['Frontend Architecture', 'Frontend Optimization', 'Monorepo', 'AX', 'AI Automation', 'Recommendation System', 'Digital Transformation'].map((field) => (
                          <Badge key={field} variant="default" className="text-xs text-center">
                            {field}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Patent Section */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">Patent</h4>
                    <div className="space-y-3">
                      {/* Patent Card */}
                      <div className="border-l-2 border-primary pl-3">
                        <div className="font-medium text-xs">
                          Service providing device, method, and program for providing product recommendation function to individuals through reinforcement learning using Thompson sampling algorithm
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Patent No. 10-2024-00221653
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Filed: 2024.02.15
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 space-y-2">
                    <h4 className="font-semibold">Contact</h4>
                    <div className="flex flex-col space-y-2">
                      <a 
                        href="mailto:asgard5493@gmail.com"
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        asgard5493@gmail.com
                      </a>
                      <a 
                        href="https://github.com/jungtaeinn"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        @jungtaeinn
                      </a>
                      <a 
                        href="https://www.linkedin.com/in/jungtaeinn5493"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </a>
                      <a 
                        href="https://instagram.com/_jungtaeinn"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Instagram className="h-4 w-4" />
                        Instagram
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Content Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Projects Section */}
            <div className="space-y-8">
              <h1 className="text-2xl font-bold mb-8 text-center sm:text-left">🚀 Projects</h1>
              
              {/* Amorepacific Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <Image
                      src="/images/amorepacific_logo.jpeg"
                      alt="AMOREPACIFIC"
                      fill
                      className="rounded-lg object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-primary">AMOREPACIFIC</h2>
                    <p className="text-sm text-muted-foreground">2020.07 - Present | {jobTitle}</p>
                  </div>
                </div>
                <div className="space-y-6">
                <AgenticGeo />

                {/* RAG 기반 코드리뷰 AI 에이전트 설계 및 개발 */}
                <Card className="border-l-4 border-primary">
                    <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                            <CardTitle className="text-lg flex-1 min-w-0 break-normal">RAG 기반 코드리뷰 AI 에이전트 설계 및 개발</CardTitle>
                            <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 1 Member</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Feb 2026</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Tech Stack</h4>
                            <div className="flex flex-wrap gap-1">
                                {['TypeScript', 'Azure OpenAI (GPT-5)', 'Qdrant', 'Cohere Rerank', 'Zod', 'n8n', 'Docker', 'GitLab API', 'Vite', 'pino'].map((tech) => (
                                    <Badge key={tech} variant="outline" className="text-xs text-center">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Key Achievements</h4>
                            <ul className="text-sm space-y-1">
                                <li>• RAG(Retrieval-Augmented Generation) 파이프라인 기반 AI 코드리뷰 에이전트를 설계·개발하여, MR 변경사항에 프로젝트 컨텍스트를 결합한 고품질 AI 자동 리뷰 시스템 구축</li>
                                <li>• Qdrant Hybrid Search(Dense 임베딩 + TF-IDF Sparse) + RRF 퓨전 + Cohere Rerank 4단계 검색·재순위 파이프라인으로, 프로젝트 규칙·가이드 문서에서 변경사항과 가장 관련도 높은 컨텍스트를 정밀 추출</li>
                                <li>• 적응형 청킹 엔진 설계 — Markdown(헤딩 기반), Code(함수·export 단위), HTML(구조 기반) 등 문서 유형별 최적 분할 전략을 적용하여 RAG 검색 정확도 극대화</li>
                                <li>• Diff 파싱 시 변경 라인 ±50줄의 주변 코드를 함께 수집하여, AI가 변경 맥락을 충분히 이해한 상태에서 리뷰를 생성하도록 컨텍스트 윈도우 최적화</li>
                                <li>• GPT-5 JSON Mode + Zod 스키마 검증으로 severity(critical~nitpick) × category(memory-leak, performance, security 등) 구조화된 리뷰 결과를 생성하고, GitLab MR 요약 코멘트 + 인라인 코멘트로 자동 작성</li>
                                <li>• 전략 패턴 기반 Reranking 폴백 설계 — Cohere Rerank 장애 시 LLM Rerank로 자동 전환하여 서비스 안정성 확보, Azure OpenAI 429 에러 대응 지수 백오프 재시도 로직 구현</li>
                                <li>• CLI(Commander.js) · 프로그래매틱 API · n8n 워크플로우 · Express API 서버 등 4가지 실행 인터페이스를 지원하는 다중 통합 아키텍처 설계</li>
                                <li>• n8n 웹훅 기반 자동화 워크플로우 구축 — GitLab MR 생성/업데이트 이벤트 수신 시 Draft MR·봇 루프 필터링 후 자동 코드리뷰 실행</li>
                                <li>• Turborepo 모노레포 내 독립 패키지(@support/code-review-agent)로 설계하여 ESM/CJS 듀얼 빌드 지원 및 타 프로젝트 재사용성 확보</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>

                {/* 라벨 기반 브랜치 배포전략 설계 및 구축 */}
                <Card className="border-l-4 border-primary">
                    <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                            <CardTitle className="text-lg flex-1 min-w-0 break-normal">라벨 기반 브랜치 배포전략 설계 및 구축</CardTitle>
                            <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 1 Member</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Feb 2026</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Tech Stack</h4>
                            <div className="flex flex-wrap gap-1">
                                {['GitLab CI/CD', 'Shell Script', 'n8n', 'Power Automate', 'Docker'].map((tech) => (
                                    <Badge key={tech} variant="outline" className="text-xs text-center">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Key Achievements</h4>
                            <ul className="text-sm space-y-1">
                                <li>• MR 라벨 기반 배포 파이프라인 설계 및 구현으로, 기존 하나의 기능 배포에 MR 3~4개 필요하던 프로세스를 MR 1개 + 라벨 방식으로 개선</li>
                                <li>• 라벨 토글 기반의 선언적 배포 전략 도입으로, 라벨 부착/제거만으로 develop·staging 환경의 배포 스코프를 유연하게 재구성할 수 있는 동적 브랜치 오케스트레이션 체계 구현</li>
                                <li>• 통합 브랜치 자동조립 시스템 구현: deploy::develop, deploy::stage, deploy::ready 라벨이 부착된 MR들을 대상으로 master 기반 일회용 통합 브랜치를 자동 생성하는 Shell Script 개발</li>
                                <li>• 라벨 단위의 배포 스코프 관리로 환경별(개발/스테이지/운영) 독립적 배포 제어 구현 및 배포 충돌 리스크 최소화</li>
                                <li>• n8n 배포 알림 워크플로우 구축 — 운영 배포 시 CI에서 n8n 웹훅을 호출하여 Feature/Fix 비율 분석, MR 목록 분류, 충돌 정보를 카드 형태로 제공하는 배포 리포트를 Teams 자동 전송</li>
                                <li>• 기존 수작업 기반 배포 프로세스를 자동화하여 배포 리드타임 단축 및 휴먼 에러 제거</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>

                {/* GEO 전사 플랫폼 아키텍처 설계 및 구축 */}
                <Card className="border-l-4 border-primary">
                    <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                            <CardTitle className="text-lg flex-1 min-w-0 break-normal">GEO 전사 플랫폼 아키텍처 설계 및 구축</CardTitle>
                            <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 3 Members</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Dec 2025 - Feb 2026</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Tech Stack</h4>
                            <div className="flex flex-wrap gap-1">
                                {['React', 'Next.js', 'TypeScript', 'Schema.org', 'AI Automation', 'Python', 'E-E-A-T', 'CEP', 'SEO', 'GEO'].map((tech) => (
                                    <Badge key={tech} variant="outline" className="text-xs text-center">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Key Achievements</h4>
                            <ul className="text-sm space-y-1">
                                <li>• E-E-A-T(Experience, Expertise, Authoritativeness, Trustworthiness)와 CEP(Creator Economy Platform) 원칙 기반 고품질 GEO BestPractice 구성</li>
                                <li>• 고객 리뷰 데이터 키워드 분석을 통한 객관적 정보 기반 GEO 컨텐츠 자동 생성 시스템 구축</li>
                                <li>• Schema.org 구조화 데이터를 활용한 기술적 접근으로 AI 검색 엔진 최적화 구현</li>
                                <li>• AI 프롬프트 기반 자동화 시스템으로 상품/이벤트/FAQ 정보에 대한 GEO 컨텐츠 자동 생성</li>
                                <li>• BestPractice와 AI 프롬프트를 기술자산화하여 버저닝 관리로 유지보수성 확보 및 품질 업그레이드 체계 구축</li>
                                <li>• 전사 플랫폼 확대를 위한 확장 가능한 아키텍처 설계로 타 브랜드 적용 시 유지보수성 확보</li>
                                <li>• 단순 상품정보 API 조합 방식 대신 고품질 GEO 컨텐츠 구성으로 AI 검색 엔진 인용 및 유입 최적화 달성</li>
                            </ul>
                        </div>
                        <div className="pt-2">
                            <a 
                                href="https://jungtaeinn.github.io/posts/geo-platform-architecture/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                            >
                                <ExternalLink className="h-4 w-4" />
                                GEO 플랫폼 아키텍처 상세 포스팅 보기
                            </a>
                        </div>
                    </CardContent>
                </Card>

                {/* OpenAI Apps SDK 아모레몰 프로토타입 설계/구축 */}
                <Card className="border-l-4 border-primary">
                    <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                            <CardTitle className="text-lg flex-1 min-w-0 break-normal">OpenAI Apps SDK 아모레몰 앱 설계 및 구축</CardTitle>
                            <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 2 Members</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Nov 2025</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Tech Stack</h4>
                            <div className="flex flex-wrap gap-1">
                                {['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Python', 'FastMCP', 'FastAPI', 'Pydantic', 'OpenAI Apps SDK', 'ACP'].map((tech) => (
                                    <Badge key={tech} variant="outline" className="text-xs text-center">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Key Achievements</h4>
                            <ul className="text-sm space-y-1">
                                <li>• OpenAI Apps SDK(ChatGPT 연동) 기반 아모레몰 상품 추천/검색 프로토타입 설계 및 구축</li>
                                <li>• MCP(Model Context Protocol) 기반 서버 구현으로 ChatGPT와 실시간 데이터 통신 구현</li>
                                <li>• React 19 + Vite 기반 Widget 컴포넌트 개발 (ProductCarousel, ProductCard, CartSummary)</li>
                                <li>• FastMCP + FastAPI 기반 MCP 서버 구현으로 상품 검색/조회/추천 Tool 제공</li>
                                <li>• ChatGPT 대화 컨텍스트 내 아모레몰 상품 정보 자연어 기반 조회 기능 구현</li>
                                <li>• 개발/운영 환경 분리를 위한 Mock 데이터 시스템 및 OpenAI Bridge Hook 설계</li>
                            </ul>
                        </div>
                        <div className="pt-2">
                            <a 
                                href="https://jungtaeinn.github.io/posts/amoremall-in-sdk-chatgpt-apps/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                            >
                                <ExternalLink className="h-4 w-4" />
                                ChatGPT Apps SDK 아모레몰 통합 상세 포스팅 보기
                            </a>
                        </div>
                    </CardContent>
                </Card>

                {/* 코어 패키지 라이브러리 시스템 설계 및 구축 */}
                <Card className="border-l-4 border-primary">
                    <CardHeader>
                        <div className="flex items-start justify-between gap-2">
                            <CardTitle className="text-lg flex-1 min-w-0 break-normal">코어 패키지 라이브러리 시스템 설계 및 구축</CardTitle>
                            <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 2 Members</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Oct 2025 - Nov 2025</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Tech Stack</h4>
                            <div className="flex flex-wrap gap-1">
                                {['Turborepo', 'React 19', 'Next.js 15', 'TypeScript', 'JavaScript', 'Pnpm', 'Changesets', 'Storybook', 'Docusaurus', 'Jest', 'Playwright'].map((tech) => (
                                    <Badge key={tech} variant="outline" className="text-xs text-center">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-2">
                            <h4 className="font-semibold text-sm">Key Achievements</h4>
                            <ul className="text-sm space-y-1">
                                <li>• 아모레퍼시픽 프론트엔드 전반에 활용 가능한 엔터프라이즈급 코어 라이브러리 10개 이상 설계 및 구축</li>
                                <li>• 코어 라이브러리 중앙 관리를 통한 내부/외주팀 코드 품질 표준화 및 일관성 확보</li>
                                <li>• Changesets 기반 시멘틱 버저닝 시스템 구축으로 안정적인 패키지 배포 및 의존성 관리 자동화</li>
                                <li>• 패키지 버전 히스토리 자동 추적 및 변경 로그 자동 생성으로 투명한 릴리즈 관리</li>
                                <li>• 도메인별 패키지 네임스페이스 전략 수립(@amoremall, @amorestore... 등: 비즈니스 도메인, @support: 범용 공통)</li>
                                <li>• 사내 저장소(Nexus)에 코어 라이브러리 패키징 및 배포 파이프라인 구축으로 내부 시스템 간 코어 모듈 재사용성 극대화</li>
                                <li>• @amoremall/ui-framework: Radix UI + Motion 기반 재사용 가능한 디자인 시스템</li>
                                <li>• @amoremall/native-bridge: Android/iOS WebView 브릿지 통합 라이브러리 (201개 단위 테스트, 5가지 통신 패턴 표준화)</li>
                                <li>• @amoremall/eslint-config, @amoremall/typescript-config 등 아모레몰 내 공통 개발 환경 설정 패키지 표준화</li>
                                <li>• Changesets 기반 시멘틱 버저닝 시스템 구축으로 안정적인 패키지 배포 및 의존성 관리 자동화</li>
                                <li>• 트리셰이킹 지원 ESM/CJS 듀얼 패키지 시스템으로 번들 크기 최적화 및 범용성 확보</li>
                            </ul>
                        </div>
                    </CardContent>
                </Card>
                  
                {/* AI 기반 아모레몰 고객센터 페이지 개발 */}
                <Card className="border-l-4 border-primary">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">Turborepo 기반 아모레몰 서비스 페이지 개발</CardTitle>
                      <Badge variant="secondary" className="text-xs text-center flex-shrink-0">AI Automation</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">May 2025 - Nov 2025</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Tech Stack</h4>
                      <div className="flex flex-wrap gap-1">
                        {['Turborepo', 'React 19', 'Next.js 15', 'TypeScript', 'Figma MCP', 'AI Automation', 'Tailwind', 'Storybook', 'Docusaurus'].map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs text-center">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Turborepo 기반 아모레몰 내 고객센터/공지사항/공지사항상세 페이지 개발 및 랜딩</li>
                        <li>• Figma MCP를 활용한 디자인 자동 생성으로 일관성 있는 UI/UX 구현</li>
                        <li>• AI 기반 커밋 메시지 자동 생성으로 개발 프로세스 효율성 향상</li>
                        <li>• AI 기반 Merge Request 자동 생성 및 코드 리뷰 프로세스 자동화</li>
                        <li>• FCP, LCP, CLS, INP 최적화 및 성능 최적화</li>
                        <li>• 다양한 캐싱(TanStack, Next.js 등)을 통한 페이지 간 원활한 전환 및 사용자 경험 최적화</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Turborepo Monorepo Architecture */}
                <Card className="border-l-4 border-primary">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">Turborepo 기반 모노레포 아키텍처 구축</CardTitle>
                      <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 4 Members</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Dec 2024 - Apr 2025</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Tech Stack</h4>
                      <div className="flex flex-wrap gap-1">
                        {['Turborepo', 'React 19', 'Next.js 15', 'TypeScript', 'React-Query', 'Zustand', 'Tailwind', 'Storybook', 'Docker'].map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs text-center">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• 아모레퍼시픽 통합 플랫폼을 위한 확장 가능한 모노레포 아키텍처 설계 및 구축</li>
                        <li>• 패키징화를 통한 코어 플랫폼 형태의 라이브러리 관리 체계 구축</li>
                        <li>• Docusaurus 기반 공식 문서화로 체계적인 코드 구성 및 개발 가이드 제공</li>
                        <li>• 빌드 속도 최적화 및 멀티 프로젝트 관리 효율성 향상</li>
                        <li>• 핵심 패키지와 서비스 코드 분리로 유지보수성 개선</li>
                        <li>• 디커플드 아키텍처를 통한 내부팀과 외주팀 간 협업 효율성 증대</li>
                        <li>• FCP, LCP, CLS, INP 성능 최적화 및 다양한 캐싱 전략을 통한 사용자 경험 향상</li>
                        <li>• Storybook 기반 컴포넌트 문서화로 코드-문서 자동화 구성 및 유지보수성 개선</li>
                      </ul>
                    </div>
                    <div className="pt-2">
                      <a 
                        href="/FE_NEXT_GEN_PRJ_2025_KR_1.3.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                      >
                        <FileText className="h-4 w-4" />
                        프로젝트 상세 문서 보기 (PDF)
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Datadog Conference Speaker */}
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">Datadog 컨퍼런스 발표</CardTitle>
                      <Badge variant="outline" className="text-xs text-center flex-shrink-0">Conference</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Nov 2024</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• DATADOG LIVE Seoul 2024 컨퍼런스에서 기술 발표 (그랜드 인터컨티넨탈 서울 파르나스)</li>
                        <li>• 아모레몰의 로그 분석 도구 도입 전략 및 상세 구현 사례 공유</li>
                      </ul>
                    </div>
                    <div className="pt-2">
                      <a 
                        href="https://www.linkedin.com/posts/jungtaeinn5493_datadogabrliveabrseoul2024-datadog-amorepacific-activity-7246069209447686144-T0E1" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                      >
                        <ExternalLink className="h-4 w-4" />
                        LinkedIn DATADOG LIVE 포스트 보기
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Frontend Team Leadership */}
                <Card className="border-l-4 border-primary">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">프론트엔드 파트 리드</CardTitle>
                      <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 9 Members</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Apr 2023 - Mar 2024</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• 핵심 프론트엔드 인프라 관리 및 미래 전략 수립 (Datadog 통합 등)</li>
                        <li>• 운영 프로세스 표준화 및 기술 문서화 체계 구축</li>
                        <li>• Merge Request 템플릿 프로세스 도입으로 배포 관리 효율성 향상</li>
                        <li>• 백엔드, 기획, 비즈니스, AI 팀과의 크로스 펑셔널 커뮤니케이션 조율</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Commerce Community Platform */}
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">커머스 커뮤니티 플랫폼 개발</CardTitle>
                      <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 8 Members</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Feb 2023 - Jul 2023</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Tech Stack</h4>
                      <div className="flex flex-wrap gap-1">
                        {['React.js', 'Next.js', 'TypeScript', 'Redux'].map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs text-center">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Instagram/Pinterest 스타일의 커머스 커뮤니티 플랫폼 개발</li>
                        <li>• 무한 스크롤 및 뒤로가기 네비게이션 성능 최적화</li>
                        <li>• 프론트엔드/백엔드 개발 일정 관리 및 조율</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Log Analysis Tool Strategy */}
                <Card className="border-l-4 border-primary">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">로그 분석 도구 전략 수립</CardTitle>
                      <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 7 Members</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Oct 2022 - Mar 2024</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Tools</h4>
                      <div className="flex flex-wrap gap-1">
                        {['Datadog', 'Splunk', 'Sentry'].map((tool) => (
                          <Badge key={tool} variant="outline" className="text-xs text-center">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• 분산된 로깅 도구 분석 및 비용 중복 문제 식별</li>
                        <li>• Datadog 도입을 위한 단계별 전략 문서 개발</li>
                        <li>• 체계적인 로그 운영 프로세스에 대한 기술 블로그 포스팅</li>
                      </ul>
                    </div>
                    <div className="pt-2">
                      <a 
                        href="https://tech.apddev.com/2024/04/19/amoremall-logger/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                      >
                        <ExternalLink className="h-4 w-4" />
                        기술 블로그 보기
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Product Page Development */}
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">상품 페이지 개발 및 운영</CardTitle>
                      <Badge variant="outline" className="text-xs text-center flex-shrink-0">Performance Focus</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Apr 2021 - Dec 2024</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Tech Stack</h4>
                      <div className="flex flex-wrap gap-1">
                        {['React.js', 'Next.js', 'TypeScript', 'Redux'].map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs text-center">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• 레거시 시스템에서 모던 React 스택으로 마이그레이션</li>
                        <li>• 단계별 성능 최적화 및 현대화 작업 수행</li>
                        <li>• 체계적인 로깅을 통한 CS 응답 시간 개선</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Performance Optimization Phase 2 */}
                <Card className="border-l-4 border-primary">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">상품상세 페이지 성능 최적화 2차</CardTitle>
                      <Badge variant="outline" className="text-xs text-center flex-shrink-0">Performance Focus</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">May 2022 - Sep 2022</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• 페이지 로드 시간: 1.2초 → 0.567초 (53% 개선)</li>
                        <li>• API 응답 시간: 0.578초 → 0.224초 (61% 개선)</li>
                        <li>• React 메모이제이션을 활용한 전체 프론트엔드 리팩토링</li>
                        <li>• 백엔드팀과의 협업을 통한 API 인터페이스 최적화</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* PC/Mobile Integration Project */}
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">PC/모바일 통합 프로젝트</CardTitle>
                      <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 80 Members</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Mar 2022 - Jul 2022</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• 분리된 PC/모바일 서비스를 단일 반응형 플랫폼으로 통합</li>
                        <li>• 배포 효율성 및 장애 대응 시간 개선</li>
                        <li>• 사용자 피드백 기반 디바이스별 UI/UX 최적화</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* O2O Reservation Service */}
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">O2O 예약 서비스 개발</CardTitle>
                      <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 16 Members</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Oct 2021 - Mar 2022</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• 아모레몰 최초 O2O 서비스 구현</li>
                        <li>• 예약 상세/예약하기/완료 페이지 개발</li>
                        <li>• 백엔드팀과의 협업을 통한 방어 로직 및 트랜잭션 처리 구현</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Amoremall Grand Opening */}
                <Card className="border-l-4 border-primary">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">아모레몰 그랜드 오픈</CardTitle>
                      <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 80 Members</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Jan 2021 - Sep 2021</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• 전체 서비스 영역의 UI/UX 완전 리뉴얼</li>
                        <li>• 컴포넌트 모듈화 및 체계적인 아키텍처 구축</li>
                        <li>• 대규모 프로젝트 런칭 및 장애 대응 경험</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Tech Stack Migration */}
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">기술 스택 마이그레이션</CardTitle>
                      <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 4 Members</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">May 2021 - Jun 2021</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• MobX에서 Redux로 마이그레이션하여 스토어 초기화 문제 해결</li>
                        <li>• Styled-Components를 CSS로 교체하여 확장성 개선</li>
                        <li>• 상태 관리 라이브러리 트레이드오프에 대한 실무 경험 습득</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* React Frontend Infrastructure */}
                <Card className="border-l-4 border-primary">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex-1 min-w-0 break-normal">React 프론트엔드 구축</CardTitle>
                      <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Team: 2 Members</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Jul 2020 - Dec 2020</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Tech Stack</h4>
                      <div className="flex flex-wrap gap-1">
                        {['React.js', 'Next.js', 'TypeScript', 'MobX'].map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs text-center">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">Key Achievements</h4>
                      <ul className="text-sm space-y-1">
                        <li>• 창립 프론트엔드 엔지니어로서 초기 React/Next.js 환경 구축</li>
                        <li>• 아키텍처 설계 및 레거시 Java 시스템과의 통합</li>
                        <li>• 점진적 현대화 전략의 기반 마련</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
                </div>
              </div>

              {/* GS ITM Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-12 h-12 flex-shrink-0">
                    <Image
                      src="/images/gsitm_logo.jpeg"
                      alt="GS ITM"
                      fill
                      className="rounded-lg object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-blue-600">GS ITM</h2>
                    <p className="text-sm text-muted-foreground">2016.01 - 2020.06 | FullStack Developer</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {/* GS ITM Project 1 */}
                  <Card className="border-l-4 border-blue-600">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg flex-1 min-w-0 break-normal">GS홈쇼핑 상품페이지 Vue.js 이관개발</CardTitle>
                        <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Frontend Lead</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">May 2019 - Jun 2020</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Tech Stack</h4>
                        <div className="flex flex-wrap gap-1">
                          {['Vue.js', 'JavaScript', 'jQuery', 'Dust.js', 'Eclipse', 'ES5'].map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs text-center">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Key Achievements</h4>
                        <ul className="text-sm space-y-1">
                          <li>• 페이지 진입속도 2.7초 → 1.5초로 44% 개선</li>
                          <li>• 기존 서버 렌더링 기반 Dust.js 제거 및 Vue.js 도입</li>
                          <li>• Vue CDN 방식 채택으로 Eclipse/ES5 환경에서 개발</li>
                          <li>• SPA(Single Page Application) 설계 및 하이브리드 방식 적용</li>
                          <li>• Agile 방식 수용으로 단계별 안정적 서비스 적용</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  {/* GS ITM Project 2 */}
                  <Card className="border-l-4 border-blue-600">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg flex-1 min-w-0 break-normal">GS홈쇼핑 상품페이지 운영</CardTitle>
                        <Badge variant="secondary" className="text-xs text-center flex-shrink-0">FullStack Developer</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Jan 2019 - Jun 2020</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Tech Stack</h4>
                        <div className="flex flex-wrap gap-1">
                          {['Vue.js', 'JavaScript', 'jQuery', 'Java', 'Oracle DB', 'Apptimize'].map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs text-center">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Key Achievements</h4>
                        <ul className="text-sm space-y-1">
                          <li>• 2019년 기준 현업 요구사항 서비스 80개 개발/운영</li>
                          <li>• Apptimize Library를 통한 A/B 테스트 기능 개발</li>
                          <li>• Vue.js 도입으로 프론트엔드/백엔드 속도 개선</li>
                          <li>• 상품 페이지 동선 개선 및 고객서비스 트랜드 지표 관리</li>
                          <li>• 보안 취약점 개선 및 방어로직 개발/운영</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  {/* GS ITM Project 3 */}
                  <Card className="border-l-4 border-blue-600">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg flex-1 min-w-0 break-normal">GS홈쇼핑 외부API 연동 프로젝트</CardTitle>
                        <Badge variant="secondary" className="text-xs text-center flex-shrink-0">API Integration</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Mar 2019 - Jun 2019</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Tech Stack</h4>
                        <div className="flex flex-wrap gap-1">
                          {['Ajax', 'JavaScript', 'jQuery', 'Java', 'Pixlee API', 'Brightcove API', 'PLYR API'].map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs text-center">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Key Achievements</h4>
                        <ul className="text-sm space-y-1">
                          <li>• 상품 페이지 내 동영상/라이브 최신 시스템 적용</li>
                          <li>• Pixlee API를 통한 Instagram 연동 서비스 개발</li>
                          <li>• Brightcove/PLYR API를 활용한 동영상 및 라이브 API 연동</li>
                          <li>• 추천 이미지 검색 API 및 Apptimize A/B 테스트 라이브러리 적용</li>
                          <li>• 다양한 고객 서비스 제공 및 트랜드 조사 지표 관리</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  {/* GS ITM Project 4 */}
                  <Card className="border-l-4 border-blue-600">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg flex-1 min-w-0 break-normal">GS홈쇼핑 관리도구 운영</CardTitle>
                        <Badge variant="secondary" className="text-xs text-center flex-shrink-0">FullStack Developer</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Jan 2017 - Dec 2018</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Tech Stack</h4>
                        <div className="flex flex-wrap gap-1">
                          {['JavaScript', 'jQuery', 'Java', 'Oracle DB', 'MySQL'].map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs text-center">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Key Achievements</h4>
                        <ul className="text-sm space-y-1">
                          <li>• 상품/딜/기획전/이벤트/방송 관리도구 페이지 개발/운영</li>
                          <li>• 상품MD 및 협력사 고객 응대 및 장애 대응</li>
                          <li>• 서비스 지식자산화 정리 및 보안 취약점 개선</li>
                          <li>• Frontend/Backend 중간 허브 역할 수행</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  {/* GS ITM Project 5 */}
                  <Card className="border-l-4 border-blue-600">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg flex-1 min-w-0 break-normal">GS홈쇼핑 여행딜 API 개발</CardTitle>
                        <Badge variant="secondary" className="text-xs text-center flex-shrink-0">API Developer</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">May 2018 - Nov 2018</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Tech Stack</h4>
                        <div className="flex flex-wrap gap-1">
                          {['JavaScript', 'jQuery', 'Java', 'API Development'].map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs text-center">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Key Achievements</h4>
                        <ul className="text-sm space-y-1">
                          <li>• 여행상품 생성 자동화로 월 5억원 매출 추가 달성</li>
                          <li>• MD 수동 생성 시스템을 자동화 시스템으로 개선</li>
                          <li>• 여행상품 생성 로직 기반 자동화 API 개발</li>
                          <li>• 서비스 운영 효율성 대폭 향상</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>

                  {/* GS ITM Project 6 */}
                  <Card className="border-l-4 border-blue-600">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg flex-1 min-w-0 break-normal">GS홈쇼핑 위드넷 개선 프로젝트</CardTitle>
                        <Badge variant="secondary" className="text-xs text-center flex-shrink-0">Backend Developer</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Jan 2016 - Dec 2016</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Tech Stack</h4>
                        <div className="flex flex-wrap gap-1">
                          {['JavaScript', 'jQuery', 'Java', 'Legacy System'].map((tech) => (
                            <Badge key={tech} variant="outline" className="text-xs text-center">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Key Achievements</h4>
                        <ul className="text-sm space-y-1">
                          <li>• 노후화된 협력사 시스템 개선 및 보안 취약점 개선</li>
                          <li>• Java 기반 Backend 페이지 소스 Refactoring 개발</li>
                          <li>• 신규 팝업 페이지 개발</li>
                          <li>• 첫 번째 풀스택 개발 프로젝트 경험</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
