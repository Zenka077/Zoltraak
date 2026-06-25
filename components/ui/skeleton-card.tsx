export function SkeletonVideoCard() {
  return (
    <div className="group">
      <div className="skeleton aspect-video mb-4 rounded-xl" />
      <div className="space-y-3">
        <div className="skeleton h-4 rounded" />
        <div className="skeleton h-3 w-3/4 rounded" />
        <div className="flex gap-3 items-start">
          <div className="skeleton w-9 h-9 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="skeleton h-3 rounded w-20" />
            <div className="skeleton h-2 rounded w-16" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonVideoCard key={i} />
      ))}
    </div>
  );
}
