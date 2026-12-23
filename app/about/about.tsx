import { jobTitle } from '@/lib/profile';
import ProfileHeadline from '@/components/blog/profile-headline';
import AgenticGeo from './agentic-geo';
import Career from './career';
import { PressCoverage } from './press-links';
import TechStack, { geoStack } from './tech-stack';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PersonStructuredData } from '@/components/seo/structured-data';
import { Github, Mail, Linkedin, Instagram, MapPin, Calendar } from 'lucide-react';

import projects from './projects.json';
import { ProjectCard } from './project-card';
import { author, localized, origin, alternates, type Locale } from '@/lib/i18n';

const aboutDescription = {
  ko: '아모레퍼시픽에서 Agentic GEO의 핵심 AI 에이전트를 설계·개발하고 전사 브랜드 도입을 총괄하는 정태인입니다.',
  en: 'I’m Taeinn Jung. I build the AI agents behind Agentic GEO and lead the rollout across Amorepacific brands.',
};

export function aboutMetadata(locale: Locale): Metadata {
  const title = `About - jungtaeinn | ${jobTitle}`;
  const description = aboutDescription[locale];
  const urls = alternates(locale, '/about/');
  const images = ['/images/profile.png'];
  return {
    title, description, alternates: urls,
    keywords: [author[locale], 'Applied AI Engineer', 'Project Manager', 'Agentic GEO', 'Amorepacific', 'Frontend Architecture', 'React', 'AI Agents'],
    openGraph: { title, description, type: 'profile', url: urls.canonical, images },
    twitter: { title, description, card: 'summary', images },
  };
}

export default function About({ locale }: { locale: Locale }) {
  const en = locale === 'en';
  return (
    <>
      <PersonStructuredData
        data={{
          locale,
          name: author[locale],
          jobTitle,
          description: aboutDescription[locale],
          url: origin + localized(locale, '/about/'),
          email: 'asgard5493@gmail.com',
          image: 'https://jungtaeinn.github.io/images/profile.png',
          sameAs: [
            'https://github.com/jungtaeinn',
            'https://www.linkedin.com/in/jungtaeinn5493',
            'https://instagram.com/_jungtaeinn',
          ],
          knowsAbout: [
            'Generative Engine Optimization',
            ...geoStack,
            'LLM Evaluation',
            'LLMOps',
            'Project Management',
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
                      alt={author[locale]}
                      fill
                      className="rounded-full object-cover"
                      sizes="128px"
                      quality={90}
                    />
                  </div>
                  <CardTitle className="text-2xl">JungTaeInn</CardTitle>
                  <ProfileHeadline />
                </CardHeader>
                <details className="peer lg:hidden">
                  <summary className="cursor-pointer px-6 pb-5 text-center text-sm text-primary">{locale === 'en' ? 'Career · Press · Skills · Education · Contact' : '경력 · 언론 보도 · 기술 스택 · 학력 · 연락처'}</summary>
                </details>
                <CardContent className="hidden space-y-4 peer-open:block lg:block">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{en ? 'Seoul, Korea' : '대한민국 서울'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>2016 - Present</span>
                  </div>

                  <Career locale={locale} />
                  <PressCoverage locale={locale} />
                  <TechStack />

                  <section className="space-y-3">
                    <h4 className="font-semibold">{en ? 'Education' : '학력'}</h4>
                    {[
                      { logo: 'yonsei', name: en ? 'Yonsei University' : '연세대학교', degree: en ? 'Master’s in Computer Software' : '컴퓨터소프트웨어 석사', period: '2022.03 - 2024.02' },
                      { logo: 'hufs', name: en ? 'Hankuk University of Foreign Studies' : '한국외국어대학교', degree: en ? 'Bachelor’s in Information and Communication Engineering' : '정보통신공학 학사', period: '2010.03 - 2016.08' },
                    ].map(({ logo, name, degree, period }) => (
                      <div key={logo} className="border-l-2 border-muted pl-3 first-of-type:border-primary">
                        <div className="flex items-center gap-3">
                          <Image src={'/images/' + logo + '_logo.jpeg'} alt="" width={40} height={40} className="shrink-0 rounded-md" />
                          <p className="text-sm font-medium">{degree}</p>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">{name}</p>
                        <p className="text-xs text-muted-foreground">{period}</p>
                      </div>
                    ))}
                  </section>

                  <div className="pt-4 space-y-4">
                    {/* Tools & Services */}
                    <div className="space-y-2">
                      <h4 className="font-semibold">{en ? 'Tools & Services' : '도구 및 서비스'}</h4>
                      <div className="flex flex-wrap gap-1">
                        {['Claude Code', 'Cursor AI', 'Codex', 'GitHub Copilot', 'IntelliJ IDEA', 'GitHub', 'GitLab', 'Figma MCP',
                          'Jira', 'Wiki', 'Docusaurus', 'Storybook', 'Changesets', 'JSDoc', 'ESLint', 'Prettier',
                          'Google Analytics', 'Datadog', 'Sentry', 'Splunk'].map((tool) => (
                          <Badge key={tool} variant="outline" className="text-xs text-center">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Areas of Interest */}
                    <div className="space-y-2">
                      <h4 className="font-semibold">{en ? 'Areas of Interest' : '관심 분야'}</h4>
                      <div className="flex flex-wrap gap-1">
                        {['GEO', 'AI Agents', 'LLM Evaluation', 'Project Management', 'AX', 'SEO', 'Frontend Architecture', 'Monorepo', 'Recommendation Systems'].map((field) => (
                          <Badge key={field} variant="default" className="text-xs text-center">
                            {field}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Patent Section */}
                  <div className="space-y-3">
                    <h4 className="font-semibold">{en ? 'Patent' : '특허'}</h4>
                    <div className="space-y-3">
                      {/* Patent Card */}
                      <div className="border-l-2 border-primary pl-3">
                        <div className="font-medium text-xs">
                          {en ? 'Service providing device, method, and program for providing product recommendation function to individuals through reinforcement learning using Thompson sampling algorithm' : '톰슨 샘플링 알고리즘을 활용한 강화학습으로 개인에게 상품 추천 기능을 제공하는 장치, 방법 및 프로그램'}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {en ? 'Application No.' : '출원번호'} 10-2024-00221653
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {en ? 'Filed' : '출원일'} 2024.02.15
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 space-y-2">
                    <h4 className="font-semibold">{en ? 'Contact' : '연락처'}</h4>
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
          <div className="lg:col-span-2 min-w-0 space-y-8">
            {/* Projects Section */}
            <div className="space-y-8">
              <h1 className="text-2xl font-bold mb-8 text-center sm:text-left">🚀 {en ? 'Projects' : '프로젝트'}</h1>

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
                    <p className="text-sm text-muted-foreground">2020.07 - Present</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <AgenticGeo locale={locale} />
                  {projects.amorepacific.map(project => (
                    <ProjectCard key={project.title.en} project={project} locale={locale} />
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Image src="/images/gsitm_logo.jpeg" alt="" className="rounded-lg" width={48} height={48} />
                  <div>
                    <h2 className="text-2xl font-bold text-primary">GS ITM</h2>
                    <p className="text-sm text-muted-foreground">2016.01 - 2020.06 | Full Stack Developer</p>
                  </div>
                </div>
                {projects.gsitm.map(project => (
                  <ProjectCard key={project.title.en} project={project} locale={locale} />
                ))}
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
