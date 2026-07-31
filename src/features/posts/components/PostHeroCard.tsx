import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { Calendar, User, ArrowRight, Sparkles } from 'lucide-react';
import type { PostCard as PostCardType } from '@/types/sanity.types';
import { urlFor } from '@/lib/sanity/image';

interface PostHeroCardProps {
  post: PostCardType;
}

export function PostHeroCard({ post }: PostHeroCardProps) {
  const imageUrl = post.coverImage
    ? urlFor(post.coverImage).width(1200).height(800).quality(90).url()
    : null;

  const authorImageUrl = post.author?.image
    ? urlFor(post.author.image).width(128).height(128).quality(85).url()
    : null;

  const formattedDate = post.publishedAt
    ? format(new Date(post.publishedAt), 'MMMM dd, yyyy')
    : '';

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/80 shadow-lg hover:shadow-2xl transition-all duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Hero Image Container */}
        <div className="relative aspect-16/10 lg:aspect-auto lg:col-span-7 overflow-hidden bg-zinc-100 dark:bg-zinc-800 min-h-[320px] lg:min-h-[440px]">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={post.coverImage?.alt || post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-zinc-100 dark:bg-zinc-800 text-zinc-400">
              No Image
            </div>
          )}

          {/* Badge */}
          <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
              <Sparkles className="h-3.5 w-3.5" /> Featured Article
            </span>
          </div>
        </div>

        {/* Hero Content */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 lg:col-span-5">
          <div className="space-y-4">
            {/* Category & Date */}
            <div className="flex items-center gap-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {post.category && (
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider">
                  {post.category.title}
                </span>
              )}
              {post.category && formattedDate && <span>•</span>}
              {formattedDate && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                  <time dateTime={post.publishedAt}>{formattedDate}</time>
                </span>
              )}
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-tight">
              <Link href={`/posts/${post.slug}`}>
                <span className="absolute inset-0 z-0" aria-hidden="true" />
                {post.title}
              </Link>
            </h2>

            {/* Excerpt */}
            {post.excerpt && (
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            )}
          </div>

          {/* Author & CTA */}
          <div className="mt-8 flex items-center justify-between pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              {authorImageUrl ? (
                <Image
                  src={authorImageUrl}
                  alt={post.author?.name || 'Author'}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-emerald-500/20"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-500">
                  <User className="h-5 w-5" />
                </div>
              )}
              <div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Written by</p>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {post.author?.name || 'Editorial Team'}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform">
              Read Article <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
