'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center px-4">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-red-500">Something went wrong!</h2>
                <p className="text-muted-foreground max-w-md">
                    We encountered an unexpected error while processing your request.
                    Please try again or contact support if the issue persists.
                </p>
            </div>
            <Button
                onClick={
                    // Attempt to recover by trying to re-render the segment
                    () => reset()
                }
                variant="default"
            >
                Try again
            </Button>
        </div>
    );
}
