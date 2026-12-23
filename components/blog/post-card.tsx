import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { localized, type Locale } from '@/lib/i18n';
import type { PostSummary } from '@/lib/posts';

export default function PostCard({ post, locale }: { post: PostSummary; locale: Locale }) {
  return (
    <article className="group min-w-0">
      <Link href={localized(locale, `/posts/${post.slug}/`)}
        className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-colors hover:border-primary focus-visible:outline-primary">
        {post.coverImage && (
          <div className="relative aspect-video overflow-hidden border-b bg-muted">
            <Image src={post.coverImage} alt="" fill className="object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" sizes="(max-width: 767px) 100vw, 416px" />
          </div>
        )}
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold uppercase tracking-wide text-primary">{post.category}</span>
            <time dateTime={post.date} className="text-muted-foreground">{formatDate(post.date, locale)}</time>
          </div>
          <h3 className="text-balance text-lg font-semibold leading-snug tracking-tight [overflow-wrap:anywhere] group-hover:text-primary">{post.title}</h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
          <div className="mt-auto flex items-center gap-2 pt-2 text-xs text-muted-foreground">
            {post.tags.slice(0, 2).map(tag => <span key={tag} className="rounded-md bg-muted px-2 py-1">#{tag}</span>)}
            <ArrowUpRight className="ml-auto shrink-0 group-hover:text-primary" size={17} aria-hidden />
          </div>
        </div>
      </Link>
    </article>
  );
}
