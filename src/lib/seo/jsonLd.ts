import type { PostDetail, SiteSettings } from '@/types/sanity.types';
import { urlFor } from '@/lib/sanity/image';

export function generateOrganizationJsonLd(siteSettings: SiteSettings | null, siteUrl: string) {
  const logoUrl = siteSettings?.logo
    ? urlFor(siteSettings.logo).width(512).height(512).url()
    : `${siteUrl}/icon.png`;

  const sameAs: string[] = [];
  if (siteSettings?.socialLinks?.twitter) sameAs.push(siteSettings.socialLinks.twitter);
  if (siteSettings?.socialLinks?.github) sameAs.push(siteSettings.socialLinks.github);
  if (siteSettings?.socialLinks?.linkedin) sameAs.push(siteSettings.socialLinks.linkedin);

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteSettings?.siteTitle || 'Modern Blog Platform',
    url: siteUrl,
    logo: logoUrl,
    description: siteSettings?.description || 'A production-ready Next.js 16 & Sanity CMS blog platform.',
    sameAs: sameAs.length > 0 ? sameAs : undefined,
  };
}

export function generateBlogPostingJsonLd(post: PostDetail, siteUrl: string) {
  const imageUrl = post.coverImage
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : `${siteUrl}/og-fallback.png`;

  const articleUrl = `${siteUrl}/posts/${post.slug}`;

  return {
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
        url: `${siteUrl}/icon.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };
}

export function generateBreadcrumbJsonLd(
  items: { name: string; item: string }[],
  siteUrl: string
) {
  const itemListElement = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: siteUrl,
    },
    ...items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 2,
      name: it.name,
      item: it.item.startsWith('http') ? it.item : `${siteUrl}${it.item}`,
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };
}
