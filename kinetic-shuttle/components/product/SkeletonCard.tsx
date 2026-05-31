export function SkeletonCard() {
  return (
    <div className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden animate-pulse">
      <div className="aspect-square bg-[#e0e3e1]" />
      <div className="p-3 space-y-2">
        <div className="h-3 bg-[#e0e3e1] rounded w-1/3" />
        <div className="h-4 bg-[#e0e3e1] rounded w-full" />
        <div className="h-4 bg-[#e0e3e1] rounded w-4/5" />
        <div className="h-9 bg-[#e0e3e1] rounded mt-3" />
      </div>
    </div>
  )
}
