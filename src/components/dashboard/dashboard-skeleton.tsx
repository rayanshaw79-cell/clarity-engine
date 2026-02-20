import { Skeleton } from "@/components/ui/skeleton";

export function DashboardSkeleton() {
    return (
        <div className="container mx-auto py-10 max-w-4xl space-y-8">
            {/* Header Skeleton */}
            <div className="space-y-4 text-center items-center flex flex-col">
                <Skeleton className="h-10 w-3/4 max-w-lg" />
                <Skeleton className="h-4 w-1/2 max-w-md" />
            </div>

            {/* Progress Bar Skeleton */}
            <div className="w-full flex justify-between items-center px-4 md:px-12 py-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-3 w-16" />
                    </div>
                ))}
            </div>

            {/* Content Skeleton */}
            <div className="space-y-6 border rounded-xl p-6 md:p-8">
                <div className="space-y-2">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-4 w-full" />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-24 w-full" />
                    </div>
                </div>

                <div className="pt-4 flex justify-end">
                    <Skeleton className="h-10 w-32" />
                </div>
            </div>
        </div>
    );
}
