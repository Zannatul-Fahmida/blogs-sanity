import createImageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { client } from './client';

const builder = createImageUrlBuilder(client);

/**
 * Generates an optimized image URL builder instance with automatic WebP/AVIF formatting and quality compression.
 *
 * @example
 * urlFor(post.coverImage).width(800).height(500).url()
 */
export function urlFor(source: SanityImageSource) {
  return builder.image(source).auto('format');
}
