import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { Calendar, User, ArrowUpRight, Clock } from 'lucide-react';
import type { PostCard as PostCardType } from '@/types/sanity.types';
import { urlFor } from '@/lib/sanity/image';
import { calculateReadingTime } from '../utils/readingTime';
import { HighlightText } from '@/components/ui/HighlightText';

interface HighlightedPostCardProps {
  post: PostCardType;
  searchQuery?: string;
}

export function HighlightedPostCard({ post, searchQuery = '' }: HighlightedPostCardProps) {
  const imageUrl = post.coverImage
    ? urlFor(post.coverImage).width(800).height(500).quality(85).url()
    : null;

  const authorImageUrl = post.author?.image
    ? urlFor(post.author.image).width(96).height(96).quality(80).url()
    : null;

  const formattedDate = post.publishedAt
    ? format(new Date(post.publishedAt), 'MMM dd, yyyy')
    : '';

  const readingTime = calculateReadingTime(post.excerpt);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 shadow-xs hover:shadow-xl hover:border-emerald-500/30 dark:hover:border-emerald-500/30 transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={post.coverImage?.alt || post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-zinc-100 dark:bg-zinc-800 text-zinc-400">
            No Image
          </div>
        )}

        {post.category && (
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-flex items-center rounded-full bg-emerald-500/90 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white shadow-xs">
              {post.category.title}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            {formattedDate && (
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                <time dateTime={post.publishedAt}>{formattedDate}</time>
              </span>
            )}
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-zinc-400" />
              {readingTime} min read
            </span>
          </div>

          <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
            <Link
              href={`/posts/${post.slug}`}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-md"
            >
              <span className="absolute inset-0 z-0" aria-hidden="true" />
              <HighlightText text={post.title} query={searchQuery} />
            </Link>
          </h3>

          {post.excerpt && (
            <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
              <HighlightText text={post.excerpt} query={searchQuery} />
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-2.5">
            {authorImageUrl ? (
              <Image
                src={authorImageUrl}
                alt={post.author?.name || 'Author'}
                width={32}
                height={32}
                className="h-8 w-8 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-800"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-500">
                <User className="h-4 w-4" />
              </div>
            )}
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              {post.author?.name || 'Editorial Team'}
            </span>
          </div>

          <span className="inline-flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
            Read <ArrowUpRight className="ml-0.5 h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
