import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { Calendar, User, Clock, ArrowLeft } from 'lucide-react';
import { sanityFetch } from '@/lib/sanity/fetch';
import { postBySlugQuery, allPostSlugsQuery } from '@/lib/sanity/queries';
import { urlFor } from '@/lib/sanity/image';
import type { PostDetail } from '@/types/sanity.types';
import { PortableText } from '@/components/portable-text/PortableText';
import { calculateReadingTime } from '@/features/posts/utils/readingTime';
import { ShareButtons } from '@/features/posts/components/ShareButtons';
import { PostJsonLd } from '@/features/posts/components/PostJsonLd';
import { RelatedPosts } from '@/features/posts/components/RelatedPosts';
import { NewsletterCTA } from '@/features/newsletter/components/NewsletterCTA';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60; // ISR revalidation

// Static Params Pre-rendering (SSG)
export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>({
    query: allPostSlugsQuery,
    tags: ['post'],
  });

  return (slugs || []).map((slug) => ({ slug }));
}

// SEO & OpenGraph Metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await sanityFetch<PostDetail | null>({
    query: postBySlugQuery,
    params: { slug },
    tags: ['post'],
  });

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt || '';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const ogImageUrl = post.ogImage
    ? urlFor(post.ogImage).width(1200).height(630).url()
    : post.coverImage
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: post.publishedAt,
      url: `${siteUrl}/posts/${post.slug}`,
      images: ogImageUrl ? [{ url: ogImageUrl, width: 1200, height: 630, alt: title }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImageUrl ? [ogImageUrl] : [],
    },
  };
}

export default async function BlogDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await sanityFetch<PostDetail | null>({
    query: postBySlugQuery,
    params: { slug },
    tags: ['post'],
    revalidate: 60,
  });

  if (!post) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const coverImageUrl = post.coverImage
    ? urlFor(post.coverImage).width(1400).height(800).quality(90).url()
    : null;

  const authorImageUrl = post.author?.image
    ? urlFor(post.author.image).width(128).height(128).quality(85).url()
    : null;

  const formattedDate = post.publishedAt
    ? format(new Date(post.publishedAt), 'MMMM dd, yyyy')
    : '';

  const readingTime = calculateReadingTime(post.excerpt);

  return (
    <>
      <PostJsonLd post={post} siteUrl={siteUrl} />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/posts"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to all articles
          </Link>
        </div>

        {/* Article Header */}
        <header className="space-y-6 text-center sm:text-left">
          {/* Category & Reading Time */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            {post.category && (
              <Link
                href={`/posts?category=${post.category.slug}`}
                className="inline-flex items-center rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 text-emerald-600 dark:text-emerald-400 uppercase tracking-wider hover:bg-emerald-500/20 transition-colors"
              >
                {post.category.title}
              </Link>
            )}
            <span className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400 font-normal">
              <Clock className="h-3.5 w-3.5" /> {readingTime} min read
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-zinc-900 dark:text-white leading-[1.15]">
            {post.title}
          </h1>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
              {post.excerpt}
            </p>
          )}

          {/* Author & Share Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-y border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              {authorImageUrl ? (
                <Image
                  src={authorImageUrl}
                  alt={post.author?.name || 'Author'}
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-emerald-500/20"
                />
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-500">
                  <User className="h-5 w-5" />
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {post.author?.name || 'Editorial Team'}
                </p>
                {formattedDate && (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1 mt-0.5">
                    <Calendar className="h-3 w-3 text-emerald-500" />
                    <time dateTime={post.publishedAt}>{formattedDate}</time>
                  </p>
                )}
              </div>
            </div>

            <ShareButtons title={post.title} slug={post.slug} />
          </div>
        </header>

        {/* Full-width Cover Image */}
        {coverImageUrl && (
          <div className="my-10 relative aspect-16/9 w-full overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800 shadow-xl">
            <Image
              src={coverImageUrl}
              alt={post.coverImage?.alt || post.title}
              fill
              sizes="(max-width: 1024px) 100vw, 900px"
              priority
              className="object-cover"
            />
          </div>
        )}

        {/* Article Body Content */}
        <div className="my-12">
          {post.content ? (
            <PortableText value={post.content} />
          ) : (
            <p className="text-base text-zinc-600 dark:text-zinc-400 italic">
              No content provided for this article yet.
            </p>
          )}
        </div>

        {/* Footer Share & Author Bio */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 space-y-8">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-zinc-900 dark:text-white">
              Enjoyed this article? Share it with your team:
            </span>
            <ShareButtons title={post.title} slug={post.slug} />
          </div>

          {/* Author Bio Box */}
          {post.author && (
            <div className="flex items-start gap-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 p-6 border border-zinc-200/80 dark:border-zinc-800/80">
              {authorImageUrl ? (
                <Image
                  src={authorImageUrl}
                  alt={post.author.name}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-emerald-500/20"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-500">
                  <User className="h-6 w-6" />
                </div>
              )}
              <div className="space-y-1">
                <h4 className="text-base font-bold text-zinc-900 dark:text-white">
                  Written by {post.author.name}
                </h4>
                {post.author.bio && (
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {post.author.bio}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Newsletter CTA */}
        <NewsletterCTA />

        {/* Related Posts */}
        {post.category && (
          <RelatedPosts categorySlug={post.category.slug} currentSlug={post.slug} />
        )}
      </article>
    </>
  );
}
