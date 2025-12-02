import { Skeleton } from "@/components/ui/skeleton"

interface LoadingSkeletonProps {
  variant?: 'card' | 'expanded'
}

export function LoadingSkeleton({ variant = 'card' }: LoadingSkeletonProps) {
  if (variant === 'expanded') {
    return (
      <div className="p-8 space-y-6 bg-background min-h-[500px]">
        {/* Title skeleton */}
        <Skeleton className="h-8 w-2/3" />

        {/* Paragraph skeletons */}
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton
              key={i}
              className="h-4"
              style={{ width: `${85 + (i % 3) * 5}%` }}
            />
          ))}
        </div>

        {/* Image skeleton */}
        <Skeleton className="h-64 w-full" />

        {/* More paragraph skeletons */}
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton
              key={i}
              className="h-4"
              style={{ width: `${80 + (i % 3) * 5}%` }}
            />
          ))}
        </div>
      </div>
    )
  }

  // Card variant
  return (
    <div className="bg-card overflow-hidden border border-border h-full flex flex-col rounded-xl">
      {/* Thumbnail skeleton */}
      <div className="aspect-[16/10] relative">
        <Skeleton className="absolute inset-0 w-full h-full rounded-none" />
      </div>

      {/* Content skeleton */}
      <div className="p-6 space-y-4 flex-grow">
        <div className="flex gap-2">
           <Skeleton className="h-3 w-16 rounded-full" />
           <Skeleton className="h-3 w-16 rounded-full" />
        </div>
        <Skeleton className="h-7 w-3/4" />
        <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    </div>
  )
}
