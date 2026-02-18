import { createClient } from '@/lib/supabase-server';

export type AgentLogEntry = {
    user_id: string;
    agent_name: 'identity' | 'decision' | 'workflow' | 'resume';
    prompt_version: string;
    input_length: number;
    processing_time_ms: number;
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
    success: boolean;
    error_message?: string;
};

export async function logAgentCall(entry: AgentLogEntry) {
    try {
        const supabase = await createClient();
        await supabase.from('agent_logs').insert(entry);
    } catch (err) {
        // Fail silently — logging should never break the main flow
        console.error('[Logger] Failed to write agent log:', err);
    }
}

/**
 * Wraps an agent call with timing + token tracking + logging.
 */
export async function instrumentAgent<T>(
    agentName: AgentLogEntry['agent_name'],
    promptVersion: string,
    inputLength: number,
    userId: string,
    agentFn: () => Promise<{ object: T; usage?: { promptTokens?: number; completionTokens?: number; totalTokens?: number } }>
): Promise<T> {
    const start = performance.now();

    try {
        const result = await agentFn();
        const elapsed = Math.round(performance.now() - start);

        await logAgentCall({
            user_id: userId,
            agent_name: agentName,
            prompt_version: promptVersion,
            input_length: inputLength,
            processing_time_ms: elapsed,
            prompt_tokens: result.usage?.promptTokens,
            completion_tokens: result.usage?.completionTokens,
            total_tokens: result.usage?.totalTokens,
            success: true,
        });

        console.log(`[Agent:${agentName}] ✓ ${elapsed}ms | ${result.usage?.totalTokens ?? '?'} tokens | v${promptVersion}`);

        return result.object;
    } catch (err) {
        const elapsed = Math.round(performance.now() - start);
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';

        await logAgentCall({
            user_id: userId,
            agent_name: agentName,
            prompt_version: promptVersion,
            input_length: inputLength,
            processing_time_ms: elapsed,
            success: false,
            error_message: errorMessage,
        });

        console.error(`[Agent:${agentName}] ✗ ${elapsed}ms | Error: ${errorMessage}`);
        throw err;
    }
}
