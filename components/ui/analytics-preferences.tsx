'use client';

import { useEffect, useState } from 'react';
import { origin, type Locale } from '@/lib/i18n';

// Google tag supplied by the JungTaeInn Blog · KO & EN stream (G-XF0FJLW8PV).
const tagId = 'GTM-TVRQRGKR';
const preference = 'blog-analytics';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function loadAnalytics() {
  if (window.location.origin !== origin || document.getElementById(tagId)) return;
  window.dataLayer ??= [];
  // The Google tag expects an Arguments object, not a rest parameter array.
  function gtag(..._args: unknown[]) {
    window.dataLayer!.push(arguments);
  }
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
  gtag('js', new Date());
  // Enhanced measurement handles history changes, including Next.js navigation.
  const script = document.createElement('script');
  script.id = tagId;
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + tagId;
  document.head.appendChild(script);
}

export default function AnalyticsPreferences({ locale }: { locale: Locale }) {
  const en = locale === 'en';
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const choice = localStorage.getItem(preference);
      if (choice === 'yes') loadAnalytics();
      else if (!choice) setOpen(true);
    } catch { /* Keep analytics off if storage is unavailable. */ }
  }, []);

  function choose(allow: boolean) {
    setOpen(false);
    try {
      localStorage.setItem(preference, allow ? 'yes' : 'no');
    } catch { /* This page only. */ }
    if (allow) loadAnalytics();
    else if (document.getElementById(tagId)) {
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim();
        if (name === '_ga' || name.startsWith('_ga_')) {
          document.cookie = name + '=; Max-Age=0; Path=/';
          document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
        }
      }
      location.reload();
    }
  }

  return (
    <div className="text-xs text-muted-foreground" data-nosnippet="">
      <button className="hover:underline" onClick={() => setOpen(true)} aria-expanded={open}>
        {en ? 'Analytics settings' : '방문 분석 설정'}
      </button>
      {open && (
        <aside aria-label={en ? 'Analytics cookies' : '방문 분석 쿠키'}
          className="fixed bottom-3 left-3 right-3 z-50 mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-4 text-left leading-relaxed shadow-lg">
          <p className="min-w-0 flex-[1_1_16rem]">
            {en ? 'Allow Google Analytics cookies to measure page views and traffic sources? You can change this in the footer.' : '글별 조회수와 유입 경로 분석에 Google Analytics 쿠키를 허용하시겠어요? 하단에서 설정을 바꿀 수 있습니다.'}{' '}
            <a className="underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">
              {en ? 'Learn more' : '자세히 보기'}
            </a>
          </p>
          <div className="flex gap-2 text-foreground">
            <button className="rounded-lg border px-4 py-2 hover:bg-muted" onClick={() => choose(false)}>{en ? 'Decline' : '거절'}</button>
            <button className="rounded-lg border px-4 py-2 hover:bg-muted" onClick={() => choose(true)}>{en ? 'Allow' : '허용'}</button>
          </div>
        </aside>
      )}
    </div>
  );
}
