import Link from 'next/link';
import { FileQuestion, Home, Search, BookOpen } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-6">
        <FileQuestion className="h-10 w-10" />
      </div>

      <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
        404 Error
      </span>

      <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
        Page Not Found
      </h1>

      <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
        Sorry, the page or article you are looking for doesn't exist, has been removed, or moved to a new URL.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-500/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <Home className="h-4 w-4" /> Go to Homepage
        </Link>
        <Link
          href="/posts"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 px-6 py-3 text-sm font-semibold text-zinc-900 dark:text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <BookOpen className="h-4 w-4" /> Browse Articles
        </Link>
        <Link
          href="/search"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 px-6 py-3 text-sm font-semibold text-zinc-900 dark:text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          <Search className="h-4 w-4" /> Search Site
        </Link>
      </div>
    </div>
  );
}
