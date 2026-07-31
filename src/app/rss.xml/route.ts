import { sanityFetch } from '@/lib/sanity/fetch';
import { homepagePostsQuery, siteSettingsQuery } from '@/lib/sanity/queries';
import type { PostCard as PostCardType, SiteSettings } from '@/types/sanity.types';

export const revalidate = 3600;

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  const [posts, siteSettings] = await Promise.all([
    sanityFetch<PostCardType[]>({
      query: homepagePostsQuery,
      tags: ['post'],
    }),
    sanityFetch<SiteSettings | null>({
      query: siteSettingsQuery,
      tags: ['siteSettings'],
    }),
  ]);

  const siteTitle = siteSettings?.siteTitle || 'Modern Blog Platform';
  const siteDescription = siteSettings?.description || 'Latest articles and technical guides.';

  const rssItemsXml = (posts || [])
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${baseUrl}/posts/${post.slug}</link>
      <guid isPermaLink="true">${baseUrl}/posts/${post.slug}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <description><![CDATA[${post.excerpt || ''}]]></description>
      ${post.category ? `<category>${post.category.title}</category>` : ''}
      ${post.author ? `<author>${post.author.name}</author>` : ''}
    </item>`
    )
    .join('');

  const rssFeedXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title><![CDATA[${siteTitle}]]></title>
    <link>${baseUrl}</link>
    <description><![CDATA[${siteDescription}]]></description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    ${rssItemsXml}
  </channel>
</rss>`;

  return new Response(rssFeedXml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate',
    },
  });
}
