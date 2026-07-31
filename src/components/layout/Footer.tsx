import Link from 'next/link';
import { Twitter, Github, Linkedin, Rss } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 mt-auto transition-colors">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-900 dark:text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-white font-black text-sm">
                B
              </span>
              <span>
                Blog<span className="text-emerald-500">.</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 max-w-md">
              A modern, production-ready blog publishing platform built with Next.js 16 App Router, React 19, Tailwind CSS 4, and Sanity CMS.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white bg-zinc-200/60 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository"
                className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white bg-zinc-200/60 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white bg-zinc-200/60 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="/rss.xml"
                aria-label="RSS Feed"
                className="p-2 text-zinc-500 hover:text-amber-500 bg-zinc-200/60 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Rss className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-emerald-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/posts" className="hover:text-emerald-500 transition-colors">
                  Articles
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-emerald-500 transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/authors" className="hover:text-emerald-500 transition-colors">
                  Authors
                </Link>
              </li>
            </ul>
          </div>

          {/* Admin & Studio Links Column */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider">
              Management
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/studio" className="hover:text-emerald-500 transition-colors font-medium">
                  Sanity Studio CMS →
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-emerald-500 transition-colors">
                  XML Sitemap
                </Link>
              </li>
              <li>
                <Link href="/robots.txt" className="hover:text-emerald-500 transition-colors">
                  Robots.txt
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-zinc-200 dark:border-zinc-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 dark:text-zinc-500">
          <p>© {new Date().getFullYear()} Blog Application. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            Powered by <span className="font-semibold text-zinc-700 dark:text-zinc-300">Next.js 16</span> & <span className="font-semibold text-emerald-500">Sanity CMS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
