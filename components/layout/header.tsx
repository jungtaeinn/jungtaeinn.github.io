'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { localized, type Locale } from '@/lib/i18n';

export default function Header({ locale }: { locale: Locale }) {
  const path = usePathname().replace(/^\/en(?=\/|$)/, '') || '/';
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const en = locale === 'en';
  const links = [['/', en ? 'Home' : '홈'], ['/posts/', en ? 'Posts' : '글 목록'], ['/about/', en ? 'About' : '소개']];
  useEffect(() => {
    const isDark = localStorage.getItem('theme') !== 'light';
    document.documentElement.classList.toggle('dark', isDark);
    setDark(isDark);
  }, []);

  function toggleTheme() {
    document.documentElement.classList.toggle('dark', !dark);
    localStorage.setItem('theme', dark ? 'light' : 'dark');
    setDark(!dark);
  }

  const navigation = links.map(([href, label]) => (
    <Link key={href} href={localized(locale, href)} onClick={() => setOpen(false)}
      aria-current={href === path ? 'page' : undefined}
      className="py-2 text-sm font-medium text-muted-foreground hover:text-primary aria-[current]:text-foreground">
      {label}
    </Link>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center gap-3">
          <Link href={localized(locale, '/')} className="mr-auto text-xl font-bold tracking-tight" onClick={() => setOpen(false)}>TAEINN&apos;</Link>
          <nav className="mr-4 hidden gap-7 md:flex">{navigation}</nav>
          <div className="flex rounded-full border p-0.5 text-xs font-semibold">
            {(['ko', 'en'] as const).map(lang => (
              <a key={lang} lang={lang} hrefLang={lang} href={localized(lang, path)}
                aria-current={locale === lang ? 'true' : undefined}
                aria-label={lang === 'ko' ? '한국어' : 'English'}
                onClick={event => {
                  event.currentTarget.hash = window.location.hash;
                  event.currentTarget.search = window.location.search;
                }}
                className="rounded-full px-2.5 py-1.5 text-muted-foreground hover:text-primary aria-[current]:bg-muted aria-[current]:text-foreground">
                {lang === 'ko' ? '한국어' : 'EN'}
              </a>
            ))}
          </div>
          <button className="p-1.5" onClick={toggleTheme} aria-label={en ? 'Dark mode' : '다크 모드'} aria-pressed={dark}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="p-1.5 md:hidden" onClick={() => setOpen(!open)} aria-label={en ? 'Menu' : '메뉴'} aria-expanded={open}>
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        {open && <nav className="flex flex-col pb-4 md:hidden">{navigation}</nav>}
      </div>
    </header>
  );
}
