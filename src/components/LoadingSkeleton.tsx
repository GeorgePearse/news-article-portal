interface LoadingSkeletonProps {
  variant?: 'card' | 'expanded'
}

export function LoadingSkeleton({ variant = 'card' }: LoadingSkeletonProps) {
  if (variant === 'expanded') {
    return (
      <div className="animate-pulse p-8 space-y-6">
        {/* Title skeleton */}
        <div className="h-8 bg-gray-200 rounded w-2/3" />

        {/* Paragraph skeletons */}
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-4 bg-gray-200 rounded"
              style={{ width: `${85 + Math.random() * 15}%` }}
            />
          ))}
        </div>

        {/* Image skeleton */}
        <div className="h-64 bg-gray-200 rounded" />

        {/* More paragraph skeletons */}
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-4 bg-gray-200 rounded"
              style={{ width: `${80 + Math.random() * 20}%` }}
            />
          ))}
        </div>
      </div>
    )
  }

  // Card variant
  return (
    <div className="animate-pulse bg-white rounded-xl overflow-hidden shadow">
      {/* Thumbnail skeleton */}
      <div className="aspect-[4/3] bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200" />

      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        <div className="h-6 bg-gray-200 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded" />
        <div className="h-4 bg-gray-200 rounded w-5/6" />
      </div>
    </div>
  )
}
