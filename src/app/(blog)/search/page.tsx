import type { Metadata } from 'next';
import { Suspense } from 'react';
import { sanityFetch } from '@/lib/sanity/fetch';
import { filteredPostsQuery, filteredPostsCountQuery } from '@/features/posts/queries/postListingQueries';
import type { PostCard as PostCardType } from '@/types/sanity.types';
import { DebouncedSearchInput } from '@/features/search/components/DebouncedSearchInput';
import { HighlightedPostCard } from '@/features/posts/components/HighlightedPostCard';
import { Pagination } from '@/components/ui/Pagination';
import { PostGridSkeleton } from '@/features/posts/components/PostSkeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Search } from 'lucide-react';

interface PageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

const POSTS_PER_PAGE = 9;

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const resolvedParams = await searchParams;
  const query = resolvedParams.q || '';
  const page = parseInt(resolvedParams.page || '1', 10);

  let title = 'Search Articles';
  if (query) title = `Search Results for "${query}"`;
  if (page > 1) title += ` (Page ${page})`;

  return {
    title: `${title} | Blog Architecture`,
    description: `Search results for query "${query}". Explore technical articles and architecture guides.`,
  };
}

export default async function SearchPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const rawQuery = resolvedParams.q || '';
  const page = Math.max(1, parseInt(resolvedParams.page || '1', 10));

  const searchQuery = rawQuery.trim() ? `*${rawQuery.trim()}*` : '';
  const start = (page - 1) * POSTS_PER_PAGE;
  const end = start + POSTS_PER_PAGE - 1;

  // Server-side parallel fetch from Sanity CMS
  const [posts, totalCount] = await Promise.all([
    sanityFetch<PostCardType[]>({
      query: filteredPostsQuery,
      params: { category: '', searchQuery, start, end },
      tags: ['post'],
      revalidate: 0, // Fresh server-side search result
    }),
    sanityFetch<number>({
      query: filteredPostsCountQuery,
      params: { category: '', searchQuery },
      tags: ['post'],
      revalidate: 0,
    }),
  ]);

  const totalPages = Math.ceil((totalCount || 0) / POSTS_PER_PAGE);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Search' }]} />

      {/* Search Header Banner */}
      <div className="my-8 pb-8 border-b border-zinc-200 dark:border-zinc-800 space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Search className="h-3.5 w-3.5" /> Full-text Search
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Search Technical Articles
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
            Search across article titles, excerpts, and topics in real-time.
          </p>
        </div>

        {/* Debounced Search Bar */}
        <div className="max-w-2xl">
          <Suspense fallback={<div className="h-12 w-full bg-zinc-100 dark:bg-zinc-800 animate-pulse rounded-2xl" />}>
            <DebouncedSearchInput targetPath="/search" />
          </Suspense>
        </div>
      </div>

      {/* Active Search Meta Info */}
      {rawQuery.trim() && (
        <div className="my-4 flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
          <p>
            Found <strong className="text-zinc-900 dark:text-white font-bold">{totalCount || 0}</strong> article{(totalCount || 0) === 1 ? '' : 's'} matching "<strong className="text-emerald-500">{rawQuery.trim()}</strong>"
          </p>
        </div>
      )}

      {/* Results Grid */}
      <div className="my-8">
        <Suspense fallback={<PostGridSkeleton count={POSTS_PER_PAGE} />}>
          {posts && posts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <HighlightedPostCard key={post._id} post={post} searchQuery={rawQuery} />
              ))}
            </div>
          ) : rawQuery.trim() ? (
            <EmptyState
              title={`No articles found matching "${rawQuery.trim()}"`}
              description="Try searching with different keywords, topic names, or clearing your search filters."
              actionHref="/posts"
              actionLabel="View All Articles"
            />
          ) : (
            <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-12 text-center text-zinc-500">
              Type a keyword in the search bar above to begin searching.
            </div>
          )}
        </Suspense>
      </div>

      {/* Pagination Controls */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        baseUrl="/search"
        searchParams={resolvedParams}
      />
    </div>
  );
}
