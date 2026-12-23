import { jobTitle } from '@/lib/profile';
import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import VisitorCounter from '@/components/ui/visitor-counter';

/**
 * 홈페이지 히어로 섹션 컴포넌트
 * @description 블로그의 메인 소개 섹션으로 프로필 정보와 주요 링크를 제공
 * @returns {JSX.Element} 히어로 섹션 JSX 요소
 * @example
 * ```tsx
 * <HeroSection locale="ko" />
 * ```
 */
export default function HeroSection({ locale }: { locale: Locale }) {
  return (
    <section className="pt-10 pb-4 sm:pt-14 sm:pb-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* 프로필 이미지 */}
        <div className="mb-6">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <Image
              src="/images/profile.png"
              alt={locale === 'en' ? 'Taeinn Jung' : '정태인'}
              fill
              className="rounded-full object-cover"
              priority
              sizes="80px"
              quality={90}
            />
          </div>
        </div>

        {/* 메인 타이틀 */}
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
          JUNG TAEINN
        </h1>

        {/* 서브타이틀 */}
        <p className="text-sm text-muted-foreground mb-2 max-w-md mx-auto">
          {jobTitle}
        </p>

        {/* 방문자 수 */}
        <div className="mb-4">
          <VisitorCounter locale={locale} />
        </div>

        {/* 소셜 미디어 링크 */}
        <div className="flex justify-center space-x-4">
          <a
            href="https://github.com/jungtaeinn"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/jungtaeinn5493"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="https://instagram.com/_jungtaeinn"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>
          <a
            href="mailto:asgard5493@gmail.com"
            className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label={locale === "en" ? "Email me" : "이메일 보내기"}
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
