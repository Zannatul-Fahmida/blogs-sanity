import groq from 'groq';
import { postCardFields } from '@/lib/sanity/queries';

/**
 * Filtered post listing query with optional category and search filters
 */
export const filteredPostsQuery = groq`
  *[_type == "post" 
    && ($category == "" || category->slug.current == $category)
    && ($searchQuery == "" || title match $searchQuery || excerpt match $searchQuery)
  ] | order(publishedAt desc) [$start..$end] {
    ${postCardFields}
  }
`;

/**
 * Count total posts matching filter criteria for pagination calculation
 */
export const filteredPostsCountQuery = groq`
  count(*[_type == "post" 
    && ($category == "" || category->slug.current == $category)
    && ($searchQuery == "" || title match $searchQuery || excerpt match $searchQuery)
  ])
`;
