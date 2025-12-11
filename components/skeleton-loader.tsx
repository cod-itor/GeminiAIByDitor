"use client"

export default function SkeletonLoader() {
  return (
    <div className="w-full space-y-4 animate-in fade-in duration-500">
      {[...Array(2)].map((_, i) => (
        <div
          key={i}
          className="bg-card border border-border/50 rounded-2xl p-10 space-y-4 animate-pulse"
          style={{ animationDelay: `${i * 150}ms` }}
        >
          <div className="h-6 bg-muted rounded w-3/4"></div>
          <div className="h-5 bg-muted rounded w-full"></div>
          <div className="h-5 bg-muted rounded w-5/6"></div>
          <div className="h-px bg-border/30 my-4"></div>
          <div className="h-5 bg-muted rounded w-full"></div>
          <div className="h-5 bg-muted rounded w-4/5"></div>
          <div className="h-5 bg-muted rounded w-full"></div>
          <div className="h-5 bg-muted rounded w-3/4"></div>
        </div>
      ))}
    </div>
  )
}
