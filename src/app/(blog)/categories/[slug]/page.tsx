import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { sanityFetch } from '@/lib/sanity/fetch';
import { allCategorySlugsQuery } from '@/lib/sanity/queries';
import { categoryBySlugDetailQuery, categoryPostsQuery, categoryPostsCountQuery } from '@/features/categories/queries/categoryQueries';
import type { Category, PostCard as PostCardType } from '@/types/sanity.types';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PostGrid } from '@/features/posts/components/PostGrid';
import { Pagination } from '@/components/ui/Pagination';
import { PostGridSkeleton } from '@/features/posts/components/PostSkeleton';
import { Layers, BookOpen } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

const POSTS_PER_PAGE = 9;

export const revalidate = 60; // ISR revalidation

// Static Params Pre-rendering (SSG)
export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>({
    query: allCategorySlugsQuery,
    tags: ['category'],
  });

  return (slugs || []).map((slug) => ({ slug }));
}

// SEO & OpenGraph Metadata
export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const page = parseInt(resolvedSearchParams.page || '1', 10);

  const category = await sanityFetch<Category | null>({
    query: categoryBySlugDetailQuery,
    params: { slug },
    tags: ['category'],
  });

  if (!category) {
    return { title: 'Category Not Found' };
  }

  let title = `${category.title} Articles`;
  if (page > 1) title += ` (Page ${page})`;

  return {
    title: `${title} | Blog Architecture`,
    description: category.description || `Browse articles and tutorials in ${category.title}.`,
    openGraph: {
      title,
      description: category.description || `Browse articles and tutorials in ${category.title}.`,
      type: 'website',
    },
  };
}

export default async function CategoryDetailPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const page = Math.max(1, parseInt(resolvedSearchParams.page || '1', 10));

  const start = (page - 1) * POSTS_PER_PAGE;
  const end = start + POSTS_PER_PAGE - 1;

  // Server-side parallel fetch from Sanity CMS
  const [category, posts, totalCount] = await Promise.all([
    sanityFetch<Category | null>({
      query: categoryBySlugDetailQuery,
      params: { slug },
      tags: ['category'],
    }),
    sanityFetch<PostCardType[]>({
      query: categoryPostsQuery,
      params: { slug, start, end },
      tags: ['post', 'category'],
      revalidate: 60,
    }),
    sanityFetch<number>({
      query: categoryPostsCountQuery,
      params: { slug },
      tags: ['post', 'category'],
      revalidate: 60,
    }),
  ]);

  if (!category) {
    notFound();
  }

  const totalPages = Math.ceil((totalCount || 0) / POSTS_PER_PAGE);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { label: 'Categories', href: '/categories' },
          { label: category.title },
        ]}
      />

      {/* Category Header Banner */}
      <header className="my-8 pb-8 border-b border-zinc-200 dark:border-zinc-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Layers className="h-3.5 w-3.5" /> Category Topic
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800/80 px-3.5 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
            <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
            {totalCount || 0} Article{(totalCount || 0) === 1 ? '' : 's'}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
          {category.title}
        </h1>

        {category.description && (
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 max-w-3xl leading-relaxed">
            {category.description}
          </p>
        )}
      </header>

      {/* Category Posts Grid */}
      <div className="my-8">
        <Suspense fallback={<PostGridSkeleton count={POSTS_PER_PAGE} />}>
          <PostGrid posts={posts || []} />
        </Suspense>
      </div>

      {/* Pagination Controls */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        baseUrl={`/categories/${slug}`}
        searchParams={resolvedSearchParams}
      />
    </div>
  );
}
