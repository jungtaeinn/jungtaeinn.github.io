import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

export const pressArticles = [
  {
    project: 'agentic-geo',
    date: '2026-12-11',
    href: 'https://www.newsworker.co.kr/news/articleView.html?idxno=519165',
    outlet: { ko: '뉴스워커', en: 'Newsworker' },
    topic: {
      ko: '에스트라, 생성형 AI 스킨케어 추천 1위',
      en: 'AESTURA ranks first in AI skincare recommendations',
    },
  },
  {
    project: 'agentic-geo',
    date: '2026-09-30',
    href: 'https://www.economicreview.kr/news/articleView.html?idxno=64021',
    outlet: { ko: '이코노믹리뷰', en: 'Economic Review' },
    topic: {
      ko: 'Microsoft 서밋에서 발표한 설화수 GEO 에이전트 4종',
      en: 'Sulwhasoo’s four GEO agents at Microsoft Industry Summit',
    },
  },
  {
    project: 'amoremall-chatgpt',
    date: '2026-03-20',
    href: 'https://view.asiae.co.kr/article/2026032008295581636',
    outlet: { ko: '아시아경제', en: 'Asia Business Daily' },
    topic: {
      ko: '아모레몰, ChatGPT에서 대화형 뷰티 쇼핑 선보여',
      en: 'Amore Mall launches beauty shopping in ChatGPT',
    },
  },
].sort((a, b) => b.date.localeCompare(a.date));

export function PressCoverage({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="press-coverage" className="space-y-1">
      <h3 id="press-coverage" className="font-semibold">Press Coverage</h3>
      <PressLinks locale={locale} coverage={pressArticles} />
    </section>
  );
}

export function PressLinks({ locale, coverage }: {
  locale: Locale;
  coverage: typeof pressArticles;
}) {
  return (
    <ul className="w-full divide-y divide-border">
      {coverage.map(({ href, date, outlet, topic }) => (
        <li key={href}>
          <a
            className="group block rounded-sm py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href={href}
            hrefLang="ko"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="flex flex-wrap items-center justify-between gap-x-1 gap-y-1 text-[11px]">
              <span className="inline-flex items-center gap-1 font-semibold text-primary">
                {outlet[locale]}
                <ArrowUpRight size={13} aria-hidden />
              </span>
              <time dateTime={date} className="font-normal tabular-nums text-muted-foreground">
                {date.replace(/-/g, '.')}
              </time>
            </span>
            <span className="mt-1 block text-balance break-keep text-[13px] font-medium leading-5 text-foreground transition-colors group-hover:text-primary">
              {topic[locale]}
              {locale === 'en' && <span className="sr-only"> (in Korean)</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
