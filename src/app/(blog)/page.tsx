import { Suspense } from 'react';
import { HeroSection } from '@/features/posts/components/HeroSection';
import { FeaturedPostsSection } from '@/features/posts/components/FeaturedPostsSection';
import { LatestPostsSection } from '@/features/posts/components/LatestPostsSection';
import { NewsletterCTA } from '@/features/newsletter/components/NewsletterCTA';
import { PostGridSkeleton } from '@/features/posts/components/PostSkeleton';

export const revalidate = 60; // Revalidate page every 60 seconds (ISR)

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* 1. Hero Banner */}
      <HeroSection />

      {/* 2. Featured Posts */}
      <Suspense fallback={<div className="my-12"><PostGridSkeleton count={1} /></div>}>
        <FeaturedPostsSection />
      </Suspense>

      {/* 3. Latest Posts */}
      <Suspense fallback={<div className="my-16"><PostGridSkeleton count={6} /></div>}>
        <LatestPostsSection />
      </Suspense>

      {/* 4. Newsletter CTA */}
      <NewsletterCTA />
    </div>
  );
}
