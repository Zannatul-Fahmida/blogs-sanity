import { sanityFetch } from '@/lib/sanity/fetch';
import { relatedPostsQuery } from '@/lib/sanity/queries';
import type { PostCard as PostCardType } from '@/types/sanity.types';
import { PostCard } from './PostCard';

interface RelatedPostsProps {
  categorySlug: string;
  currentSlug: string;
}

export async function RelatedPosts({ categorySlug, currentSlug }: RelatedPostsProps) {
  if (!categorySlug) return null;

  const relatedPosts = await sanityFetch<PostCardType[]>({
    query: relatedPostsQuery,
    params: { categorySlug, currentSlug },
    tags: ['post', 'category'],
    revalidate: 60,
  });

  if (!relatedPosts || relatedPosts.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="mt-16 pt-12 border-t border-zinc-200 dark:border-zinc-800">
      <h2 id="related-heading" className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mb-8">
        Related Articles
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {relatedPosts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </section>
  );
}
