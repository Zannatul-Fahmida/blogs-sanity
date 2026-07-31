/**
 * Calculates estimated reading time in minutes for a given text or excerpt.
 * Average reading speed: 200 words per minute.
 */
export function calculateReadingTime(text?: string | null): number {
  if (!text) return 1;
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return Math.max(1, minutes);
}
