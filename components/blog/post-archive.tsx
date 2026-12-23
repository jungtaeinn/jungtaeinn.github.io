'use client';

import { useState } from 'react';
import type { PostSummary } from '@/lib/posts';
import PostList from '@/components/blog/post-list';
import TagFilter from '@/components/blog/tag-filter';
import { filterPostsByTags, getAllTagsFromPosts } from '@/lib/posts-client';

export default function PostArchive({ posts }: { posts: PostSummary[] }) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const allTags = getAllTagsFromPosts(posts);
  const filteredPosts = filterPostsByTags(posts, selectedTags);

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handleClearAll = () => {
    setSelectedTags([]);
  };

  return (
    <div className="py-8 sm:py-12 lg:py-16">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <details className="peer lg:hidden">
              <summary className="cursor-pointer text-sm font-medium text-primary">태그 필터 ({selectedTags.length}개 선택)</summary>
            </details>
            <div className="hidden peer-open:block peer-open:mt-4 lg:block lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
              <TagFilter
                tags={allTags}
                selectedTags={selectedTags}
                onTagToggle={handleTagToggle}
                onClearAll={handleClearAll}
              />
            </div>
          </div>

          <div className="lg:col-span-3 min-w-0">
            <PostList
              posts={filteredPosts}
              title="모든 포스트"
              description={`총 ${filteredPosts.length}개의 포스트`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
