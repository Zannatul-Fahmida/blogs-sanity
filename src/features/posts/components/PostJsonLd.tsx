import type { PostDetail } from '@/types/sanity.types';
import { urlFor } from '@/lib/sanity/image';

interface PostJsonLdProps {
  post: PostDetail;
  siteUrl: string;
}

export function PostJsonLd({ post, siteUrl }: PostJsonLdProps) {
  const imageUrl = post.coverImage
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : `${siteUrl}/og-fallback.png`;

  const articleUrl = `${siteUrl}/posts/${post.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    image: [imageUrl],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author?.name || 'Blog Editorial Team',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Blog Platform',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
