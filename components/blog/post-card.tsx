import { author, localized, type Locale } from '@/lib/i18n';
import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import type { PostSummary } from '@/lib/posts';
import PostViews from './post-views';

interface PostCardProps {
  post: PostSummary;
  locale: Locale;
}

export default function PostCard({ post, locale }: PostCardProps) {
  return (
    <article className="group min-w-0 [container-type:inline-size]">
      <Link href={localized(locale, `/posts/${post.slug}/`)} className="flex h-full flex-col">
        {/* 커버 이미지 */}
        {post.coverImage && (
          <div className="relative h-48 w-full overflow-hidden rounded-lg mb-4">
            <Image
              src={post.coverImage}
              alt=""
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
          </div>
        )}

        {/* 카테고리 */}
        {post.category && (
          <div className="mb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {post.category}
            </span>
          </div>
        )}

        {/* 제목 */}
        <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors leading-snug [overflow-wrap:anywhere]">
          {post.title}
        </h3>

        {/* 요약 */}
        <p className="text-muted-foreground text-xs leading-relaxed mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        {/* 메타 정보 */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-muted-foreground">
          <span className="[@container(max-width:14rem)]:sr-only">{author[locale]}</span>
          <time dateTime={post.date}>{formatDate(post.date, locale, 'short')}</time>
          <PostViews slug={post.slug} locale={locale} />
        </div>
      </Link>
    </article>
  );
}
