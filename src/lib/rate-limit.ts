import { createClient } from '@/lib/supabase-server';

export interface RateLimitResult {
    allowed: boolean;
    retryAfterSeconds?: number;
    remainingCalls?: number;
}

/**
 * Checks if a user has exceeded the rate limit for a given agent,
 * using the existing `agent_logs` table as the source of truth.
 * Window: 60 seconds. Default limit: 3 calls per window.
 */
export async function checkRateLimit(
    userId: string,
    agentName: string,
    limitPerMinute: number = 3
): Promise<RateLimitResult> {
    try {
        const supabase = await createClient();
        const windowStart = new Date(Date.now() - 60 * 1000).toISOString();

        const { count, error } = await supabase
            .from('agent_logs')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', userId)
            .eq('agent_name', agentName)
            .gte('created_at', windowStart);

        if (error) {
            // Fail open — if we can't check, allow the request
            console.error('[RateLimit] Failed to query agent_logs:', error);
            return { allowed: true };
        }

        const callCount = count ?? 0;

        if (callCount >= limitPerMinute) {
            return {
                allowed: false,
                retryAfterSeconds: 60,
                remainingCalls: 0,
            };
        }

        return {
            allowed: true,
            remainingCalls: limitPerMinute - callCount - 1,
        };
    } catch (err) {
        // Fail open on any unexpected error
        console.error('[RateLimit] Unexpected error:', err);
        return { allowed: true };
    }
}
