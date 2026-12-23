'use client';

import type { Locale } from '@/lib/i18n';

import { useState } from 'react';
import type { PostSummary } from '@/lib/posts';
import PostCard from './post-card';
import { Button } from '@/components/ui/button';

interface PostListProps {
  locale: Locale;
  posts: PostSummary[];
  title?: string;
  description?: string;
  showLoadMore?: boolean;
}

export default function PostList({ locale, posts, title, description, showLoadMore = false }: PostListProps) {
  const postsPerPage = 6;
  const [limit, setLimit] = useState(postsPerPage);
  const displayedPosts = showLoadMore ? posts.slice(0, limit) : posts;
  const Heading = showLoadMore ? 'h2' : 'h1';

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{locale === 'en' ? 'No matching posts.' : '해당하는 글이 없습니다.'}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {(title || description) && (
        <div className="text-center space-y-2">
          {title && (
            <Heading className="text-2xl sm:text-3xl font-bold tracking-tight">
              {title}
            </Heading>
          )}
          {description && (
            <p className="text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {displayedPosts.map((post) => (
          <PostCard locale={locale} key={post.slug} post={post} />
        ))}
      </div>

      {showLoadMore && limit < posts.length && (
        <div className="text-center pt-8">
          <Button
            lang="en"
            onClick={() => setLimit(current => current + postsPerPage)}
            variant="outline"
            className="px-8"
          >
            Load More Posts
          </Button>
        </div>
      )}
    </div>
  );
}
