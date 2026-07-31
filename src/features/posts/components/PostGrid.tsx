import type { PostCard as PostCardType } from '@/types/sanity.types';
import { PostCard } from './PostCard';
import { EmptyState } from '@/components/ui/EmptyState';

interface PostGridProps {
  posts: PostCardType[];
}

export function PostGrid({ posts }: PostGridProps) {
  if (!posts || posts.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post, index) => (
        <PostCard key={post._id} post={post} priority={index < 3} />
      ))}
    </div>
  );
}
