'use client';

import { useEffect, useRef, useState } from 'react';
import { Eye } from 'lucide-react';
import { origin, type Locale } from '@/lib/i18n';
import { getPostViews } from '@/lib/visitor';

export default function PostViews({ slug, locale, article = false }: {
  slug: string;
  locale: Locale;
  article?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let active = true;
    setViews(null);
    const load = async () => {
      const count = await getPostViews(slug, article && location.origin === origin);
      if (active) setViews(count);
    };
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        void load();
      }
    }, { rootMargin: '160px' });

    // A direct link can land halfway down the article, below its header.
    if (article) void load();
    else observer.observe(element.closest('article') ?? element);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [slug, article]);

  const en = locale === 'en';
  const count = views?.toLocaleString(en ? 'en-US' : 'ko-KR');
  const label = en ? `${count} ${views === 1 ? 'view' : 'views'}` : `조회 ${count}회`;
  return (
    <span ref={ref} data-nosnippet="" className="inline-flex min-w-8 shrink-0 items-center justify-end gap-1 whitespace-nowrap tabular-nums">
      {views !== null && (
        <>
          <Eye size={article ? 15 : 13} aria-hidden />
          {article ? label : <><span aria-hidden>{count}</span><span className="sr-only">{label}</span></>}
        </>
      )}
    </span>
  );
}
