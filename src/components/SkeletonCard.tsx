// components/SkeletonCard.tsx
export default function SkeletonCard() {
  return (
    <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-gray-200 animate-pulse">
      {/* shimmer effect */}
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      
      {/* bottom text placeholder */}
      <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col gap-2">
        <div className="h-3 w-3/4 bg-gray-300 rounded-full" />
        <div className="h-2 w-1/2 bg-gray-300 rounded-full" />
        <div className="h-2 w-2/3 bg-gray-300 rounded-full" />
      </div>
    </div>
  )
}