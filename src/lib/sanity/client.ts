import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId, useCdn } from '@/sanity/env';

/**
 * Reusable, type-safe Sanity Client for querying production dataset.
 */
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn,
  perspective: 'published',
  stega: {
    enabled: false,
    studioUrl: '/studio',
  },
});

/**
 * Preview / Authenticated Client for fetching draft or un-published content.
 */
export function getPreviewClient(token?: string) {
  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    perspective: 'previewDrafts',
    token: token || process.env.SANITY_API_READ_TOKEN,
    stega: {
      enabled: true,
      studioUrl: '/studio',
    },
  });
}
