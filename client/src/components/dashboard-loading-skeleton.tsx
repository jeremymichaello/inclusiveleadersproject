import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoadingSkeleton() {
  return (
    <div className="space-y-3">
      {/* Leadership Profile Card Skeleton */}
      <div className="rounded p-4 bg-blue-950/80 border border-blue-800/60 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Skeleton className="w-4 h-4 bg-blue-600/40" />
            <Skeleton className="w-32 h-4 bg-blue-600/40" />
          </div>
          <Skeleton className="w-16 h-5 bg-blue-600/40 rounded-full" />
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-blue-900/60 rounded p-2">
            <Skeleton className="w-20 h-3 bg-blue-700/40 mb-1" />
            <Skeleton className="w-24 h-4 bg-blue-700/40" />
            <Skeleton className="w-28 h-3 bg-blue-700/40 mt-1" />
          </div>
          <div className="bg-blue-900/60 rounded p-2">
            <Skeleton className="w-24 h-3 bg-blue-700/40 mb-1" />
            <div className="flex items-center gap-1 mb-1">
              <Skeleton className="w-1 h-1 bg-blue-700/40 rounded-full" />
              <Skeleton className="w-1 h-1 bg-blue-700/40 rounded-full" />
              <Skeleton className="w-1 h-1 bg-blue-700/40 rounded-full" />
              <Skeleton className="w-1 h-1 bg-blue-700/40 rounded-full" />
            </div>
            <Skeleton className="w-32 h-3 bg-blue-700/40" />
          </div>
        </div>
        
        <Skeleton className="w-full h-12 bg-blue-700/40" />
      </div>

      {/* Evolution Tracking Card Skeleton */}
      <div className="rounded p-4 bg-indigo-950/80 border border-indigo-800/60 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Skeleton className="w-4 h-4 bg-purple-600/40" />
            <Skeleton className="w-28 h-4 bg-purple-600/40" />
          </div>
          <Skeleton className="w-12 h-5 bg-green-600/40 rounded-full" />
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-indigo-900/60 rounded p-2">
            <Skeleton className="w-20 h-3 bg-purple-700/40 mb-1" />
            <Skeleton className="w-6 h-4 bg-purple-700/40" />
            <Skeleton className="w-24 h-3 bg-purple-700/40 mt-1" />
          </div>
          <div className="bg-indigo-900/60 rounded p-2">
            <Skeleton className="w-20 h-3 bg-purple-700/40 mb-1" />
            <Skeleton className="w-12 h-4 bg-purple-700/40" />
            <Skeleton className="w-20 h-3 bg-purple-700/40 mt-1" />
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <Skeleton className="w-40 h-12 bg-purple-700/40" />
          <div className="flex items-end gap-1 ml-3">
            {[65, 75, 85, 90, 95].map((height, i) => (
              <Skeleton key={i} className="w-1.5 bg-purple-700/40" style={{height: `${height/5}px`}} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}