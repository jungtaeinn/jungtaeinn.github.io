import Link from 'next/link';
import Image from 'next/image';
import { PressLinks, pressArticles } from './press-links';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { localized, type Locale } from '@/lib/i18n';

type Copy = Record<Locale, string>;
interface Project {
  id?: string;
  screenshot?: { src: string; width: number; height: number; alt: Copy };
  title: Copy;
  date: string;
  badge?: string;
  stack: string[];
  achievements: Record<Locale, string[]>;
  href?: string;
  post?: string;
}

export function ProjectCard({ project, locale, children }: {
  project: Project; locale: Locale; children?: React.ReactNode;
}) {
  const { id, title, date, badge, stack, achievements, href, post, screenshot } = project;
  const press = pressArticles.filter(item => item.project === id);
  const article = post ? `/posts/${post}/` : href?.startsWith('/posts/') ? href : null;
  const en = locale === 'en';
  return (
    <Card id={id} className="project-card scroll-mt-24">
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <CardTitle className="min-w-[60%] flex-1 leading-snug text-lg">{title[locale]}</CardTitle>
          {badge && <Badge variant="secondary">{badge}</Badge>}
        </div>
        <p className="text-sm text-muted-foreground tabular-nums">{date}</p>
      </CardHeader>
      <CardContent className="space-y-5 text-sm leading-relaxed">
        {stack.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-semibold">Tech Stack</h4>
            <div className="flex flex-wrap gap-1.5">
              {stack.map(tech => <Badge key={tech} variant="outline">{tech}</Badge>)}
            </div>
          </div>
        )}
        <div className="space-y-2">
          <h4 className="font-semibold">Key Achievements</h4>
          {children}
          <ul className="list-disc space-y-2 pl-4 marker:text-primary">
            {achievements[locale].map(point => <li key={point}>{point}</li>)}
          </ul>
        </div>
        {(article || href || press.length > 0 || screenshot) && (
          <div className="flex flex-wrap gap-4 border-t pt-4 font-medium text-primary">
            {press.length > 0 && (
              <div className="w-full">
                <h4 className="font-semibold text-foreground">{en ? 'Press coverage (Korean)' : '관련 기사'}</h4>
                <PressLinks locale={locale} coverage={press} />
              </div>
            )}
            {screenshot && (
              <details className="w-full">
                <summary className="cursor-pointer hover:underline">
                  {en ? 'View app screenshots' : '앱 사용 화면 보기'}
                </summary>
                <a href={screenshot.src} target="_blank" rel="noopener noreferrer">
                  <Image src={screenshot.src} width={screenshot.width} height={screenshot.height}
                    alt={screenshot.alt[locale]} className="mt-3 h-auto w-full rounded-lg border" />
                </a>
              </details>
            )}
            {article && <Link className="hover:underline" href={localized(locale, article)}>{en ? 'Read the post' : '관련 포스팅 읽기'} →</Link>}
            {href && href !== article && (
              <a className="inline-flex items-center gap-1 hover:underline" href={href} target="_blank" rel="noopener noreferrer">
                {href.endsWith('.pdf') ? (en ? 'Project PDF (Korean)' : '프로젝트 문서 (PDF)') :
                  href.includes('linkedin.com') ? 'LinkedIn' : (en ? 'Engineering blog (Korean)' : '기술 블로그')}
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
