'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';

const STATUS_MESSAGES: Record<string, { message: string; sub: string }> = {
    ANALYZING_IDENTITY: {
        message: 'Analyzing your career DNA...',
        sub: 'Extracting your archetype, patterns & blindspots',
    },
    DECISION_GENERATION: {
        message: 'Generating your 3 career paths...',
        sub: 'Simulating outcomes based on your constraints',
    },
    WORKFLOW_GENERATION: {
        message: 'Building your 90-day execution protocol...',
        sub: 'Locking in your sprints, tools & daily disciplines',
    },
};

const PROCESSING_STATES = new Set([
    'ANALYZING_IDENTITY',
    'DECISION_GENERATION',
    'WORKFLOW_GENERATION',
]);

interface RealtimeStatusProviderProps {
    userId: string;
    initialStatus: string;
    children: React.ReactNode;
}

export function RealtimeStatusProvider({ userId, initialStatus, children }: RealtimeStatusProviderProps) {
    const router = useRouter();
    const [currentStatus, setCurrentStatus] = useState(initialStatus);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const isProcessing = PROCESSING_STATES.has(currentStatus);
    const statusMessage = STATUS_MESSAGES[currentStatus];

    const handleStatusChange = useCallback(
        (newStatus: string) => {
            if (newStatus !== currentStatus) {
                setCurrentStatus(newStatus);
                if (!PROCESSING_STATES.has(newStatus)) {
                    setIsRefreshing(true);
                    router.refresh();
                    // Small delay to let Next.js revalidate
                    setTimeout(() => setIsRefreshing(false), 1000);
                }
            }
        },
        [currentStatus, router]
    );

    useEffect(() => {
        const supabase = createClient();

        const channel = supabase
            .channel(`profile-status-${userId}`)
            .on(
                'postgres_changes',
                {
                    event: 'UPDATE',
                    schema: 'public',
                    table: 'profiles',
                    filter: `id=eq.${userId}`,
                },
                (payload) => {
                    const newStatus = payload.new?.current_status as string;
                    if (newStatus) handleStatusChange(newStatus);
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [userId, handleStatusChange]);

    return (
        <div className="relative">
            {/* Loading Overlay for processing states */}
            <AnimatePresence>
                {(isProcessing || isRefreshing) && (
                    <motion.div
                        key="overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                            className="text-center space-y-6 px-8"
                        >
                            {/* Pulsing orb */}
                            <div className="flex justify-center">
                                <div className="relative">
                                    <div className="w-16 h-16 rounded-full bg-primary/20 animate-ping absolute inset-0" />
                                    <div className="w-16 h-16 rounded-full bg-primary/30 animate-pulse absolute inset-0" />
                                    <div className="relative w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                                        <svg
                                            className="w-8 h-8 text-primary-foreground animate-spin"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold tracking-tight">
                                    {statusMessage?.message ?? 'Processing...'}
                                </h3>
                                <p className="text-muted-foreground text-sm">
                                    {statusMessage?.sub ?? 'Please wait a moment'}
                                </p>
                            </div>

                            {/* Progress dots */}
                            <div className="flex justify-center gap-2">
                                {[0, 1, 2].map((i) => (
                                    <motion.div
                                        key={i}
                                        className="w-2 h-2 rounded-full bg-primary"
                                        animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                                        transition={{
                                            duration: 1.2,
                                            repeat: Infinity,
                                            delay: i * 0.2,
                                        }}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {children}
        </div>
    );
}
