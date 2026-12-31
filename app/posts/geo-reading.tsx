import Link from 'next/link';
import { ArrowRight, BookOpen, Newspaper } from 'lucide-react';
import { localized, type Locale } from '@/lib/i18n';
import { getPostData } from '@/lib/posts';
import { pressArticles, PressLinks } from '@/app/about/press-links';

const reading = [
  {
    slug: 'microsoft-industry-summit-2026',
    label: 'Microsoft Industry Summit 2026',
    ko: '설화수와 함께 만든 Agentic GEO 발표 회고',
    en: 'Building Agentic GEO with Sulwhasoo — my talk at the summit',
  },
  {
    slug: 'geo-platform-architecture',
    label: 'GEO Architecture',
    ko: '전사 브랜드를 위한 GEO 플랫폼 아키텍처와 데이터 흐름',
    en: 'Architecture and data flow for a GEO platform across brands',
  },
];
const coverage = pressArticles.filter(article => article.project === 'agentic-geo');

export default function GeoReading({ locale }: { locale: Locale }) {
  const heading = 'flex items-center gap-2 border-b pb-3 font-semibold';
  return (
    <aside aria-label={locale === 'ko' ? 'Agentic GEO 더 알아보기' : 'More on Agentic GEO'}
      className="mt-8 grid scroll-mt-20 gap-5 rounded-xl border bg-card px-5 pb-2 pt-5 sm:grid-cols-2 sm:gap-8 sm:px-6">
      <section>
        <h2 className={heading}>
          <BookOpen size={17} aria-hidden />
          {locale === 'ko' ? '관련 글' : 'Related posts'}
        </h2>
        <ul className="divide-y divide-border">
          {reading.map(item => {
            const { date } = getPostData(item.slug, locale);
            return (
              <li key={item.slug}>
                <Link href={localized(locale, '/posts/' + item.slug + '/')}
                  className="group block rounded-sm py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                    <span className="inline-flex items-center gap-1 font-semibold text-primary">
                      {item.label} <ArrowRight size={13} aria-hidden />
                    </span>
                    <time dateTime={date} className="tabular-nums text-muted-foreground">{date.replace(/-/g, '.')}</time>
                  </span>
                  <span className="mt-1 block text-balance break-keep text-[13px] font-medium leading-5 transition-colors group-hover:text-primary">
                    {item[locale]}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <section>
        <h2 className={heading}>
          <Newspaper size={17} aria-hidden />
          {locale === 'ko' ? '언론 보도' : 'Press coverage'}
        </h2>
        <PressLinks locale={locale} coverage={coverage} />
      </section>
    </aside>
  );
}
