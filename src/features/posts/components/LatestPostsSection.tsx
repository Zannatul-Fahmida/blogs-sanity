import { sanityFetch } from '@/lib/sanity/fetch';
import { homepagePostsQuery } from '@/lib/sanity/queries';
import type { PostCard as PostCardType } from '@/types/sanity.types';
import { PostGrid } from './PostGrid';

export async function LatestPostsSection() {
  const posts = await sanityFetch<PostCardType[]>({
    query: homepagePostsQuery,
    tags: ['post'],
    revalidate: 60,
  });

  return (
    <section id="latest-articles" aria-labelledby="latest-heading" className="space-y-8 my-16">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h2 id="latest-heading" className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Latest Articles
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Explore our latest publications and tech guides.
          </p>
        </div>
      </div>

      <PostGrid posts={posts || []} />
    </section>
  );
}
