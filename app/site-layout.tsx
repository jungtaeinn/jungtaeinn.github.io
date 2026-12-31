import { author, type Locale } from '@/lib/i18n';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ScrollToTop from '@/components/ui/scroll-to-top';
import VisitorTracker from '@/components/ui/visitor-tracker';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

/**
 * 사이트 기본 메타데이터 설정
 * @description SEO 최적화를 위한 메타데이터 구성
 */
export function siteMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL('https://jungtaeinn.github.io'),
    referrer: 'strict-origin-when-cross-origin',
    title: {
      default: 'jungtaeinn.github.io',
      template: '%s | jungtaeinn.github.io',
    },
    authors: [{ name: author[locale], url: 'https://github.com/jungtaeinn' }],
    creator: author[locale],
    publisher: author[locale],
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'youk_zzhgEg9ySGn8HRrd3ZPbFHKi08Nabx3pzKZjSo',
    },
    other: {
      'google-adsense-account': 'ca-pub-2553484543757947',
      'apple-mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-status-bar-style': 'default',
      'apple-mobile-web-app-title': 'jungtaeinn.github.io',
      'msapplication-TileImage': '/images/profile.png',
      'msapplication-TileColor': '#0f172a',
      'theme-color': '#0f172a',
    },
    alternates: {
      canonical: 'https://jungtaeinn.github.io',
    },
    icons: {
      icon: [
        { url: '/images/profile.png', sizes: '32x32', type: 'image/png' },
        { url: '/images/profile.png', sizes: '16x16', type: 'image/png' },
      ],
      shortcut: '/images/profile.png',
      apple: [
        { url: '/images/profile.png', sizes: '180x180', type: 'image/png' },
        { url: '/images/profile.png', sizes: '152x152', type: 'image/png' },
        { url: '/images/profile.png', sizes: '120x120', type: 'image/png' },
        { url: '/images/profile.png', sizes: '76x76', type: 'image/png' },
      ],
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: 'default',
      title: 'jungtaeinn.github.io',
      startupImage: '/images/profile.png',
    },
  };
}

/**
 * 뷰포트 설정
 * @description 반응형 디자인을 위한 뷰포트 메타데이터
 */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

export default function SiteLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={locale} className={`${inter.variable} dark`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <div className="relative min-h-screen">
          <Header locale={locale} />
          <main className="pt-16 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              {children}
            </div>
          </main>
          <Footer locale={locale} />
          <ScrollToTop locale={locale} />
          <VisitorTracker />
        </div>
      </body>
    </html>
  );
}
