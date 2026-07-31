import { sanityFetch } from '@/lib/sanity/fetch';
import { featuredPostsQuery } from '@/lib/sanity/queries';
import type { PostCard as PostCardType } from '@/types/sanity.types';
import { PostHeroCard } from './PostHeroCard';
import { PostCard } from './PostCard';

export async function FeaturedPostsSection() {
  const featuredPosts = await sanityFetch<PostCardType[]>({
    query: featuredPostsQuery,
    tags: ['post', 'featured'],
    revalidate: 60,
  });

  if (!featuredPosts || featuredPosts.length === 0) {
    return null; // Hero section will display fallback
  }

  const [topFeatured, ...otherFeatured] = featuredPosts;

  return (
    <section aria-labelledby="featured-heading" className="space-y-10 my-12">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <h2 id="featured-heading" className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Featured Stories
        </h2>
      </div>

      {topFeatured && <PostHeroCard post={topFeatured} />}

      {otherFeatured.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherFeatured.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </section>
  );
}
