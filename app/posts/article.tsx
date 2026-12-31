import { localized, origin, author, alternates, type Locale } from '@/lib/i18n';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPostData } from '@/lib/posts';
import { markdownToHtml } from '@/lib/markdown';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import PostViews from '@/components/blog/post-views';
import GeoTour from '@/components/blog/geo-tour';
import GeoReading from './geo-reading';
import { BlogPostingStructuredData, BreadcrumbStructuredData } from '@/components/seo/structured-data';
import { Calendar, Tag } from 'lucide-react';
import Image from 'next/image';

export interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * 포스트 페이지의 동적 메타데이터 생성
 * @param params - URL 파라미터
 * @returns 포스트별 메타데이터
 */
export async function articleMetadata(params: PostPageProps['params'], locale: Locale): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostData(slug, locale);

  if (!post) {
    return {
      title: locale === 'en' ? 'Post not found' : '포스트를 찾을 수 없습니다',
    };
  }

  const urls = alternates(locale, `/posts/${slug}/`);
  return {
    title: post.title,
    alternates: urls,
    description: post.excerpt,
    keywords: post.tags,
    authors: [{ name: author[locale] }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: urls.canonical,
      modifiedTime: post.updated,
      publishedTime: post.date,
      authors: [author[locale]],
      tags: post.tags,
      images: post.coverImage ? [
        {
          url: post.coverImage,
          alt: post.title,
        },
      ] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function Article({ params, locale }: PostPageProps & { locale: Locale }) {
  const { slug } = await params;
  const post = getPostData(slug, locale);

  if (!post) {
    notFound();
  }

  const content = await markdownToHtml(post.content);
  const base = origin + localized(locale, "/");
  const postUrl = `${base}posts/${slug}/`;
  const tags = post.tags?.map(tag => (
    <Badge key={tag} variant="outline" className="flex items-center gap-1 text-xs">
      <Tag className="h-3 w-3" />
      {tag}
    </Badge>
  ));

  return (
    <>
      {/* 구조화된 데이터 추가 */}
      <BlogPostingStructuredData
        data={{
          headline: post.title,
          description: post.excerpt,
          author: author[locale],
          locale,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          image: post.coverImage && new URL(post.coverImage, postUrl).href,
          url: postUrl,
          keywords: post.tags,
        }}
      />
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: base },
          { name: 'Posts', url: base + 'posts/' },
          { name: post.title, url: postUrl },
        ]}
      />

      {slug === 'agentic-geo-sulwhasoo' ? (
        <article className="py-5 sm:py-6">
          <h1 className="text-balance text-center text-xl font-bold tracking-tight sm:text-3xl">
            {post.title}
          </h1>
          <div className="mx-auto mt-3 flex max-w-[18rem] flex-wrap justify-center gap-2 sm:max-w-[38rem]">{tags}</div>
          <div
            className="mx-auto mt-4 mb-5 max-w-2xl space-y-2 text-balance text-center text-sm leading-relaxed sm:space-y-0 text-muted-foreground sm:text-base sm:leading-relaxed [&:lang(ko)]:break-keep [&_strong]:text-foreground [&>p:last-child]:text-[#6e7580] dark:[&>p:last-child]:text-[#7888a0]"
            dangerouslySetInnerHTML={{ __html: content }}
          />
          <div className="sr-only"><PostViews slug={slug} locale={locale} article /></div>
          <GeoTour locale={locale} title={post.title} />
          <GeoReading locale={locale} />
          {post.coverImage && <noscript><Image src={post.coverImage} alt={post.title} width={1600} height={900} /></noscript>}
        </article>
      ) : (
      <article className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="mb-8 sm:mb-12">
          <div className="space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <time className="inline-flex items-center gap-1" dateTime={post.date}>
                  <Calendar className="h-4 w-4" />
                  {formatDate(post.date, locale)}
                </time>
                {post.updated && (
                  <time className="whitespace-nowrap" dateTime={post.updated}>
                    {locale === 'ko' ? '수정' : 'Updated'} {formatDate(post.updated, locale)}
                  </time>
                )}
              </div>
              <div className="flex items-center gap-3">
                {post.category && <Badge variant="secondary">{post.category}</Badge>}
                <PostViews slug={slug} locale={locale} article />
              </div>
            </div>

            <h1 className="text-balance text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight !leading-snug [overflow-wrap:anywhere]">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {post.excerpt}
              </p>
            )}

            {!!tags?.length && <div className="flex flex-wrap gap-2">{tags}</div>}
          </div>
        </header>

        {/* Cover Image */}
        {post.coverImage && (
          <div className="mb-8 sm:mb-12">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border bg-muted">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div
          className="prose-custom"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t pt-6 text-sm font-medium text-primary">
          <Link href={localized(locale, '/posts/')}>← {locale === 'ko' ? '모든 포스트' : 'All posts'}</Link>
          <Link href={localized(locale, '/about/')}>{locale === 'ko' ? '작성자 소개' : 'About the author'} →</Link>
        </div>
        </div>
      </article>
      )}
    </>
  );
}
