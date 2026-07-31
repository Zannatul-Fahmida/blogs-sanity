import groq from 'groq';
import { postCardFields } from '@/lib/sanity/queries';

export const categoryBySlugDetailQuery = groq`
  *[_type == "category" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    description
  }
`;

export const categoryPostsQuery = groq`
  *[_type == "post" && category->slug.current == $slug] | order(publishedAt desc) [$start..$end] {
    ${postCardFields}
  }
`;

export const categoryPostsCountQuery = groq`
  count(*[_type == "post" && category->slug.current == $slug])
`;
