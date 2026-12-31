'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';

const base = '/images/posts/agentic-geo-sulwhasoo';

// The original uses sticky positioning, viewport units and a 1440px minimum
// width. Scale the entire browsing context so its scroll geometry stays intact.
export default function GeoTour({ locale, title }: { locale: Locale; title: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [source, setSource] = useState('');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const box = host.current!;
    // A swipe past the start of the embedded tour can reach the page itself.
    const root = document.documentElement;
    const originalOverscroll = root.style.overscrollBehaviorY;
    root.style.overscrollBehaviorY = 'contain';
    const controller = new AbortController();
    const resize = new ResizeObserver(() => {
      const scale = Math.min(1, box.clientWidth / 1440, box.clientHeight / 760);
      if (!scale) return;
      box.style.setProperty('--scale', String(scale));
      box.style.setProperty('--width', box.clientWidth / scale + 'px');
      box.style.setProperty('--height', box.clientHeight / scale + 'px');
    });
    resize.observe(box);

    fetch(base + '/story.json?v=2', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('Unable to load the presentation');
        return response.json();
      })
      .then(body => setSource(`<!doctype html><html lang="${locale}"><meta charset="utf-8">
        <title>설화수의 AI 검색 최적화 · Agentic GEO</title>
        <link rel="stylesheet" href="${base}/story.css">
        <link rel="stylesheet" href="${base}/portrait.css">
        <body class="geo-entry">${body}<script src="${base}/story.js?v=4"></script></body></html>`))
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });

    return () => {
      root.style.overscrollBehaviorY = originalOverscroll;
      resize.disconnect();
      controller.abort();
    };
  }, [locale]);

  useEffect(() => {
    const tour = frame?.contentWindow;
    const box = host.current;
    const track = box?.parentElement;
    if (!frame || !tour || !box || !track) return;

    // One native page scroll drives the sticky presentation, including swipes
    // that start outside the card. Preserve the scaled distance of each slide.
    const doc = tour.document;
    const root = doc.documentElement;
    const overflow = root.style.overflowY;
    root.style.overflowY = 'hidden';
    let start = 0;
    let scale = 1;
    let limit = 0;
    let last = 0;

    const sync = () => {
      const target = Math.round(Math.min(limit, Math.max(0, (window.scrollY - start) / scale)));
      if (target === last) return;
      tour.scrollTo({ top: target, behavior: 'instant' });
      last = tour.scrollY;
    };
    const measure = () => {
      if (!tour.innerWidth) return;
      const progress = limit && last > 0 && last < limit ? last / limit : null;
      const previousScale = scale;
      const previousLimit = limit;
      scale = box.clientWidth / tour.innerWidth;
      start = window.scrollY + track.getBoundingClientRect().top - parseFloat(getComputedStyle(box).top);
      limit = Math.max(0, root.scrollHeight - tour.innerHeight);
      track.style.height = box.offsetHeight + Math.ceil(limit * scale) + 'px';
      if (progress !== null && (previousScale !== scale || previousLimit !== limit)) {
        window.scrollTo({ top: start + progress * limit * scale, behavior: 'instant' });
      }
      sync();
    };
    // Animate only the page, never two competing scroll containers.
    const navigate = (event: Event) => {
      const { top, behavior } = (event as CustomEvent<ScrollToOptions>).detail;
      window.scrollTo({ top: start + (top ?? 0) * scale, behavior });
    };
    const resize = new ResizeObserver(measure);
    resize.observe(doc.body);
    resize.observe(box);
    if (track.parentElement) resize.observe(track.parentElement);
    measure();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', measure);
    frame.addEventListener('tour-navigate', navigate);
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', measure);
      frame.removeEventListener('tour-navigate', navigate);
      track.style.height = '';
      root.style.overflowY = overflow;
    };
  }, [frame]);

  return (
    <div className="relative left-1/2 w-[min(96vw,1540px)] -translate-x-1/2">
      <div ref={host}
        className="sticky top-20 sm:top-[116px] w-full overflow-hidden rounded-xl bg-white text-black"
        style={{ height: 'min(108vw, max(300px, 100svh - 196px))' }}>
        {source && <iframe title={title} srcDoc={source} allow="fullscreen"
          onLoad={event => setFrame(event.currentTarget)}
          style={{ width: 'var(--width)', height: 'var(--height)', transform: 'scale(var(--scale))', transformOrigin: 'top left', border: 0 }} />}
        {failed && <p role="alert" className="p-6">{locale === 'ko' ? '소개 자료를 불러올 수 없습니다.' : 'Unable to load the presentation.'}</p>}
      </div>
    </div>
  );
}
