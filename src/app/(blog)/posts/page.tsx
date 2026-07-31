import type { Metadata } from 'next';
import { Suspense } from 'react';
import { sanityFetch } from '@/lib/sanity/fetch';
import { categoriesQuery } from '@/lib/sanity/queries';
import { filteredPostsQuery, filteredPostsCountQuery } from '@/features/posts/queries/postListingQueries';
import type { PostCard as PostCardType, Category } from '@/types/sanity.types';
import { PostGrid } from '@/features/posts/components/PostGrid';
import { CategoryFilterBar } from '@/features/categories/components/CategoryFilterBar';
import { PostSearchInput } from '@/features/posts/components/PostSearchInput';
import { Pagination } from '@/components/ui/Pagination';
import { PostGridSkeleton } from '@/features/posts/components/PostSkeleton';

interface PageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    q?: string;
  }>;
}

const POSTS_PER_PAGE = 9;

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const resolvedParams = await searchParams;
  const page = parseInt(resolvedParams.page || '1', 10);
  const category = resolvedParams.category || '';
  const query = resolvedParams.q || '';

  let title = 'All Articles';
  if (category) title = `Category: ${category}`;
  if (query) title = `Search: "${query}"`;
  if (page > 1) title += ` (Page ${page})`;

  return {
    title: `${title} | Blog Architecture`,
    description: `Explore our collection of articles, architecture guides, and technical insights. Page ${page}.`,
  };
}

export default async function PostsListingPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const page = Math.max(1, parseInt(resolvedParams.page || '1', 10));
  const category = resolvedParams.category || '';
  const searchQuery = resolvedParams.q ? `*${resolvedParams.q}*` : '';

  const start = (page - 1) * POSTS_PER_PAGE;
  const end = start + POSTS_PER_PAGE - 1;

  // Server-side parallel fetch from Sanity
  const [posts, totalCount, categories] = await Promise.all([
    sanityFetch<PostCardType[]>({
      query: filteredPostsQuery,
      params: { category, searchQuery, start, end },
      tags: ['post'],
      revalidate: 60,
    }),
    sanityFetch<number>({
      query: filteredPostsCountQuery,
      params: { category, searchQuery },
      tags: ['post'],
      revalidate: 60,
    }),
    sanityFetch<Category[]>({
      query: categoriesQuery,
      tags: ['category'],
      revalidate: 3600,
    }),
  ]);

  const totalPages = Math.ceil((totalCount || 0) / POSTS_PER_PAGE);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      {/* Page Title & Search Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Articles & Perspectives
          </h1>
          <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
            Browse our complete collection of technical guides and software architecture posts.
          </p>
        </div>
        <Suspense fallback={<div className="w-full max-w-md h-10 bg-zinc-100 dark:bg-zinc-800 animate-pulse rounded-xl" />}>
          <PostSearchInput />
        </Suspense>
      </div>

      {/* Category Filter Bar */}
      <Suspense fallback={<div className="h-10 my-4 bg-zinc-100 dark:bg-zinc-800 animate-pulse rounded-xl" />}>
        <CategoryFilterBar categories={categories || []} />
      </Suspense>

      {/* Active Search & Filter Info */}
      {(resolvedParams.q || resolvedParams.category) && (
        <div className="my-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <p>
            Showing {totalCount || 0} result{(totalCount || 0) === 1 ? '' : 's'}
            {resolvedParams.category && <span> in <strong className="text-emerald-500">{resolvedParams.category}</strong></span>}
            {resolvedParams.q && <span> for "<strong className="text-emerald-500">{resolvedParams.q}</strong>"</span>}
          </p>
        </div>
      )}

      {/* Posts Grid */}
      <div className="my-8">
        <Suspense fallback={<PostGridSkeleton count={POSTS_PER_PAGE} />}>
          <PostGrid posts={posts || []} />
        </Suspense>
      </div>

      {/* Pagination Controls */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        baseUrl="/posts"
        searchParams={resolvedParams}
      />
    </div>
  );
}
