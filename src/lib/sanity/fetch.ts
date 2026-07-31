import { draftMode } from 'next/headers';
import type { QueryParams } from 'next-sanity';
import { client, getPreviewClient } from './client';

export interface SanityFetchParams {
  query: string;
  params?: QueryParams;
  tags?: string[];
  revalidate?: number | false;
}

/**
 * Server-side type-safe Sanity fetch wrapper with GROQ support, Next.js tag-based cache revalidation,
 * and automatic Draft Mode detection.
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags = [],
  revalidate = 3600,
}: SanityFetchParams): Promise<T> {
  let isDraftMode = false;
  try {
    isDraftMode = (await draftMode()).isEnabled;
  } catch {
    // draftMode() is unavailable during build-time SSG generateStaticParams()
    isDraftMode = false;
  }

  if (isDraftMode) {
    const previewClient = getPreviewClient();
    return previewClient.fetch<T>(query, params, {
      perspective: 'previewDrafts',
      stega: true,
      cache: 'no-store',
    });
  }

  return client.fetch<T>(query, params, {
    next: {
      tags,
      revalidate: typeof revalidate === 'number' ? revalidate : false,
    },
  });
}
