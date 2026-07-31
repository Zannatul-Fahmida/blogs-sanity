import Link from 'next/link';
import { Navigation } from './Navigation';
import { ThemeToggle } from '../ui/ThemeToggle';
import { MobileMenu } from './MobileMenu';
import { Search } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group text-xl font-bold tracking-tight text-zinc-900 dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 rounded-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white font-black text-sm group-hover:scale-105 transition-transform">
            B
          </span>
          <span>
            Blog<span className="text-emerald-500">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <Navigation />

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/search"
            aria-label="Search articles"
            className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100/80 dark:bg-zinc-900/80 hover:bg-zinc-200/80 dark:hover:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-800/80 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <Search className="h-5 w-5" />
          </Link>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
