import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

const coverage = [
  {
    href: 'https://www.economicreview.kr/news/articleView.html?idxno=64021',
    outlet: { ko: '이코노믹리뷰', en: 'Economic Review' },
    topic: {
      ko: 'Microsoft 서밋에서 발표한 설화수 GEO 에이전트 4종',
      en: 'Sulwhasoo’s four GEO agents at Microsoft Industry Summit',
    },
  },
  {
    href: 'https://www.newsworker.co.kr/news/articleView.html?idxno=519165',
    outlet: { ko: '뉴스워커', en: 'Newsworker' },
    topic: {
      ko: '에스트라, 생성형 AI 스킨케어 추천 1위',
      en: 'AESTURA ranks first in AI skincare recommendations',
    },
  },
];

export function GeoPressLinks({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const heading = locale === 'ko' ? '관련 기사' : 'Press coverage (Korean)';
  return (
    <div className={compact ? 'space-y-1 text-xs' : 'w-full space-y-2'}>
      {compact
        ? <p className="text-muted-foreground">{heading}</p>
        : <h4 className="font-semibold text-foreground">{heading}</h4>}
      <ul className={compact ? 'flex flex-wrap gap-x-3 gap-y-1' : 'space-y-2'}>
        {coverage.map(({ href, outlet, topic }) => (
          <li key={href}>
            <a
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              href={href}
              hrefLang="ko"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                {outlet[locale]}
                <span className={compact ? 'sr-only' : undefined}> · {topic[locale]}</span>
              </span>
              <ArrowUpRight size={compact ? 13 : 15} className="shrink-0" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
