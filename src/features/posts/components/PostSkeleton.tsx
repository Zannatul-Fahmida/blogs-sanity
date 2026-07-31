export function PostCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 shadow-xs animate-pulse">
      {/* Image Placeholder */}
      <div className="aspect-16/10 w-full bg-zinc-200 dark:bg-zinc-800" />

      {/* Content Placeholder */}
      <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
        <div className="space-y-3">
          <div className="h-4 w-24 rounded-md bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-6 w-full rounded-md bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-6 w-3/4 rounded-md bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-full rounded-md bg-zinc-200 dark:bg-zinc-800" />
        </div>

        <div className="mt-6 flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-4 w-20 rounded-md bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <div className="h-4 w-12 rounded-md bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}

export function PostGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </div>
  );
}
