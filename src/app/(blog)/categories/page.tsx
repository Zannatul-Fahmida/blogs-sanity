import type { Metadata } from 'next';
import Link from 'next/link';
import { sanityFetch } from '@/lib/sanity/fetch';
import { categoriesQuery } from '@/lib/sanity/queries';
import type { Category } from '@/types/sanity.types';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Layers, ArrowRight, BookOpen } from 'lucide-react';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'All Categories | Blog Architecture',
  description: 'Explore our articles organized by topics, frameworks, and engineering concepts.',
};

export default async function CategoriesPage() {
  const categories = await sanityFetch<Category[]>({
    query: categoriesQuery,
    tags: ['category'],
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: 'Categories' }]} />

      {/* Header */}
      <div className="my-8 pb-8 border-b border-zinc-200 dark:border-zinc-800 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          <Layers className="h-3.5 w-3.5" /> Topic Index
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          Explore Topics & Categories
        </h1>
        <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
          Find deep dives, architectural tutorials, and guides organized by domain expertise.
        </p>
      </div>

      {/* Categories Grid */}
      {categories && categories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-10">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 p-6 shadow-xs hover:shadow-xl hover:border-emerald-500/40 transition-all duration-300"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <Layers className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    <BookOpen className="h-3 w-3 text-emerald-500" />
                    {cat.postCount || 0} Article{(cat.postCount || 0) === 1 ? '' : 's'}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {cat.title}
                </h2>

                {cat.description && (
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                    {cat.description}
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform">
                Browse Articles <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-12 text-center text-zinc-500">
          No categories created yet in Sanity Studio CMS.
        </div>
      )}
    </div>
  );
}
