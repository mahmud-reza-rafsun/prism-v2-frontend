import { AlertTriangle, Inbox } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";

export function LoadingSkeleton() {
    return (
        <div className="space-y-6 p-4 lg:p-0">
            <div className="space-y-2">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-4 w-96 max-w-full" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-24 w-full" />
                ))}
            </div>
            <Skeleton className="h-64 w-full" />
        </div>
    );
}

export function ErrorState({ message }: { message: string }) {
    return (
        <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" />
            <div>
                <p className="font-medium text-destructive">Could not load data</p>
                <p className="mt-1 text-muted-foreground">{message}</p>
            </div>
        </div>
    );
}

export function EmptyState({ message = "No data available." }: { message?: string }) {
    return (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            <Inbox className="size-6" />
            <p>{message}</p>
        </div>
    );
}
