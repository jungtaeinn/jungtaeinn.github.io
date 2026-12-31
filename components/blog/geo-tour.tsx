'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n';

const base = '/images/posts/agentic-geo-sulwhasoo';

// The original uses sticky positioning, viewport units and a 1440px minimum
// width. Scale the entire browsing context so its scroll geometry stays intact.
export default function GeoTour({ locale, title }: { locale: Locale; title: string }) {
  const host = useRef<HTMLDivElement>(null);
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
        <body class="geo-entry">${body}<script src="${base}/story.js?v=3"></script></body></html>`))
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });

    return () => {
      root.style.overscrollBehaviorY = originalOverscroll;
      resize.disconnect();
      controller.abort();
    };
  }, [locale]);

  return (
    <div ref={host}
      className="relative left-1/2 w-[min(96vw,1540px)] -translate-x-1/2 overflow-hidden rounded-xl bg-white text-black"
      style={{ height: 'min(108vw, max(300px, 100svh - 196px))' }}>
      {source && <iframe title={title} srcDoc={source} allow="fullscreen"
        style={{ width: 'var(--width)', height: 'var(--height)', transform: 'scale(var(--scale))', transformOrigin: 'top left', border: 0 }} />}
      {failed && <p role="alert" className="p-6">{locale === 'ko' ? '소개 자료를 불러올 수 없습니다.' : 'Unable to load the presentation.'}</p>}
    </div>
  );
}
