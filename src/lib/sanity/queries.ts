import groq from 'groq';

/**
 * Common projection for post cards / post previews in grids and lists
 */
export const postCardFields = groq`
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  publishedAt,
  featured,
  author->{
    name,
    "slug": slug.current,
    image
  },
  category->{
    title,
    "slug": slug.current
  }
`;

/**
 * Projection for single detailed post view
 */
export const postDetailFields = groq`
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage,
  content,
  publishedAt,
  featured,
  seoTitle,
  seoDescription,
  ogImage,
  author->{
    name,
    "slug": slug.current,
    image,
    bio
  },
  category->{
    title,
    "slug": slug.current,
    description
  }
`;

/**
 * Fetch posts for the homepage grid (sorted by published date descending)
 */
export const homepagePostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) [0..11] {
    ${postCardFields}
  }
`;

/**
 * Fetch featured posts (where featured == true)
 */
export const featuredPostsQuery = groq`
  *[_type == "post" && featured == true] | order(publishedAt desc) [0..3] {
    ${postCardFields}
  }
`;

/**
 * Fetch latest posts with optional limit offset
 */
export const latestPostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) [$start..$limit] {
    ${postCardFields}
  }
`;

/**
 * Fetch single post by slug
 */
export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    ${postDetailFields}
  }
`;

/**
 * Fetch related posts in the same category (excluding current post slug)
 */
export const relatedPostsQuery = groq`
  *[_type == "post" && category->slug.current == $categorySlug && slug.current != $currentSlug] | order(publishedAt desc) [0..3] {
    ${postCardFields}
  }
`;

/**
 * Fetch all categories with post count
 */
export const categoriesQuery = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    "postCount": count(*[_type == "post" && references(^._id)])
  }
`;

/**
 * Fetch single category by slug with its posts
 */
export const categoryBySlugQuery = groq`
  *[_type == "category" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    description,
    "posts": *[_type == "post" && references(^._id)] | order(publishedAt desc) {
      ${postCardFields}
    }
  }
`;

/**
 * Fetch site settings document (singleton)
 */
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteTitle,
    description,
    logo,
    favicon,
    socialLinks
  }
`;

/**
 * Helper query to fetch all post slugs for Next.js generateStaticParams()
 */
export const allPostSlugsQuery = groq`
  *[_type == "post" && defined(slug.current)][].slug.current
`;

/**
 * Helper query to fetch all category slugs for Next.js generateStaticParams()
 */
export const allCategorySlugsQuery = groq`
  *[_type == "category" && defined(slug.current)][].slug.current
`;
