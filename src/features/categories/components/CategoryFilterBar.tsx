'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { Category } from '@/types/sanity.types';
import { Layers } from 'lucide-react';

interface CategoryFilterBarProps {
  categories: Category[];
}

export function CategoryFilterBar({ categories }: CategoryFilterBarProps) {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get('category');
  const currentQuery = searchParams.get('q');

  const createCategoryUrl = (slug?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('page'); // Reset page to 1 on category change
    if (slug) {
      params.set('category', slug);
    } else {
      params.delete('category');
    }
    return `/posts?${params.toString()}`;
  };

  return (
    <div className="flex flex-wrap items-center gap-2 py-4" aria-label="Category Filters">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 mr-2">
        <Layers className="h-3.5 w-3.5" /> Filter:
      </div>

      {/* All Articles Pill */}
      <Link
        href={createCategoryUrl(undefined)}
        className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
          !activeCategory
            ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
            : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
        }`}
      >
        All Articles
      </Link>

      {/* Categories Pills */}
      {categories.map((cat) => {
        const isActive = activeCategory === cat.slug;
        return (
          <Link
            key={cat.slug}
            href={createCategoryUrl(cat.slug)}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              isActive
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
            }`}
          >
            {cat.title}
          </Link>
        );
      })}
    </div>
  );
}
