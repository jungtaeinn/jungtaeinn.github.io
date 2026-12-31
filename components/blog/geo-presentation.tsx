'use client';

import { useEffect, useRef } from 'react';
import type { Locale } from '@/lib/i18n';
import story from '@/public/images/posts/agentic-geo-sulwhasoo/story.json';
import '@/public/images/posts/agentic-geo-sulwhasoo/fonts.css';
import { mountStory } from './geo-story';

const base = '/images/posts/agentic-geo-sulwhasoo';

export default function GeoTour({ locale, title }: { locale: Locale; title: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = host.current!;
    // Only isolate the original stylesheet. The document owns all scrolling.
    const shadow = box.shadowRoot ?? box.attachShadow({ mode: 'open' });
    const page = document.createElement('div');
    page.className = 'geo-entry';
    page.lang = locale;
    page.innerHTML = story;
    page.style.visibility = 'hidden';
    const styles = document.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = base + '/story.css?v=11';
    const resize = () => {
      const scale = Math.min(1, box.clientWidth / 1440);
      if (!scale) return;
      page.style.zoom = String(scale);
      page.style.setProperty('--scale', String(scale));
    };
    let resizeFrame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(resize);
    });
    observer.observe(box);
    resize();
    let dispose: (() => void) | undefined;
    styles.onload = () => {
      if (!page.isConnected) return;
      dispose = mountStory(page);
      page.style.visibility = '';
    };
    styles.onerror = () => {
      shadow.replaceChildren(document.createElement('slot'));
    };
    shadow.replaceChildren(styles, page);
    return () => {
      styles.onload = styles.onerror = null;
      observer.disconnect();
      cancelAnimationFrame(resizeFrame);
      dispose?.();
      shadow.replaceChildren();
    };
  }, [locale]);

  return (
    <div ref={host} aria-label={title} role="region"
      className="relative mx-[calc(50%-min(48vw,720px))] w-[min(96vw,1440px)] overflow-clip rounded-xl text-black">
      <a className="block bg-white p-5 text-center underline" href={base + '/overview.mp4'}>
        {locale === 'ko' ? 'Agentic GEO 소개 영상 보기' : 'Watch the Agentic GEO overview'}
      </a>
    </div>
  );
}
