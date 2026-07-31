'use client';

import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, X, Loader2 } from 'lucide-react';

interface DebouncedSearchInputProps {
  placeholder?: string;
  targetPath?: string;
  debounceMs?: number;
}

export function DebouncedSearchInput({
  placeholder = 'Search by title or excerpt keywords...',
  targetPath = '/search',
  debounceMs = 300,
}: DebouncedSearchInputProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [inputValue, setInputValue] = React.useState(initialQuery);
  const [isPending, setIsPending] = React.useState(false);

  // Sync state if URL searchParam changes externally
  React.useEffect(() => {
    setInputValue(searchParams.get('q') || '');
  }, [searchParams]);

  // Debounced search trigger
  React.useEffect(() => {
    const timer = setTimeout(() => {
      const currentQueryInUrl = searchParams.get('q') || '';
      if (inputValue.trim() !== currentQueryInUrl) {
        setIsPending(true);
        const params = new URLSearchParams(searchParams.toString());
        params.delete('page'); // Reset page to 1 on new search

        if (inputValue.trim()) {
          params.set('q', inputValue.trim());
        } else {
          params.delete('q');
        }

        router.push(`${targetPath}?${params.toString()}`);
        setTimeout(() => setIsPending(false), 200);
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [inputValue, searchParams, router, targetPath, debounceMs]);

  const handleClear = () => {
    setInputValue('');
    const params = new URLSearchParams(searchParams.toString());
    params.delete('q');
    params.delete('page');
    router.push(`${targetPath}?${params.toString()}`);
  };

  return (
    <form onSubmit={(e) => e.preventDefault()} className="relative w-full" role="search">
      <label htmlFor="search-input-field" className="sr-only">
        Search articles by title or excerpt
      </label>
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">
          {isPending ? (
            <Loader2 className="h-5 w-5 animate-spin text-emerald-500" />
          ) : (
            <Search className="h-5 w-5" />
          )}
        </div>

        <input
          id="search-input-field"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 pl-12 pr-12 py-3.5 text-base text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
        />

        {inputValue && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search input"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </form>
  );
}
