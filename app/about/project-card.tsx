import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { localized, type Locale } from '@/lib/i18n';

type Copy = Record<Locale, string>;
interface Project {
  title: Copy;
  date: string;
  badge?: string;
  stack: string[];
  achievements: Record<Locale, string[]>;
  href?: string;
  post?: string;
}

export function ProjectCard({ project, locale, children, id, relatedLinks }: {
  project: Project; locale: Locale; children?: React.ReactNode; id?: string; relatedLinks?: React.ReactNode;
}) {
  const { title, date, badge, stack, achievements, href, post } = project;
  const article = post ? `/posts/${post}/` : href?.startsWith('/posts/') ? href : null;
  const en = locale === 'en';
  return (
    <Card id={id} className={`project-card scroll-mt-24 ${id ? 'border-primary border-l-4' : ''}`}>
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <CardTitle className="min-w-[60%] flex-1 leading-snug text-lg">{title[locale]}</CardTitle>
          {badge && <Badge variant="secondary">{badge}</Badge>}
        </div>
        <p className="text-sm text-muted-foreground tabular-nums">{date}</p>
      </CardHeader>
      <CardContent className="space-y-5 text-sm leading-relaxed">
        {children}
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
          <ul className="list-disc space-y-2 pl-4 marker:text-primary">
            {achievements[locale].map(point => <li key={point}>{point}</li>)}
          </ul>
        </div>
        {(article || href || relatedLinks) && (
          <div className="flex flex-wrap gap-4 border-t pt-4 font-medium text-primary">
            {relatedLinks}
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
