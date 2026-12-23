import PostArchive from '@/components/blog/post-archive';
import { getPostSummaries } from '@/lib/posts';

export default function PostsPage() {
  return <PostArchive posts={getPostSummaries()} />;
}
