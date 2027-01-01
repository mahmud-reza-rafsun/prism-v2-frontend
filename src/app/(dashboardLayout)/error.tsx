"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/shared/States";

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="space-y-4 p-4 lg:p-0">
            <ErrorState message={error.message || "Something went wrong."} />
            <Button variant="outline" onClick={reset}>
                আবার চেষ্টা করো
            </Button>
        </div>
    );
}
