import { streamText, convertToModelMessages } from 'ai';
import { model, MODEL_CONFIG } from '@/lib/ai';
import { ASSISTANT_SYSTEM_PROMPT } from '@/prompts/v1/assistant';
import { createClient } from '@/lib/supabase-server';

// Allow up to 60s for AI streaming (Vercel Hobby max)
export const maxDuration = 60;

export async function POST(req: Request) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return new Response('Unauthorized', { status: 401 });
    }

    const { messages } = await req.json();

    // Fetch user's workflow data
    const { data: workflow } = await supabase
        .from('workflows')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    // Fetch identity for archetype context
    const { data: identity } = await supabase
        .from('identities')
        .select('analysis')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    if (!workflow) {
        return new Response('No workflow found', { status: 404 });
    }

    const plan = workflow.plan_90_days ?? workflow.plan ?? [];
    const analysis = identity?.analysis as Record<string, unknown> | undefined;

    const systemPrompt = ASSISTANT_SYSTEM_PROMPT({
        plan,
        weekly_routine: workflow.weekly_routine ?? '',
        daily_constraints: workflow.daily_constraints ?? '',
        tool_stack: workflow.tool_stack ?? [],
        timePeriodMonths: workflow.time_period_months ?? plan.length ?? 3,
        archetype: (analysis?.archetype as string) ?? undefined,
        dominantSkills: (analysis?.skills as Record<string, unknown>)?.dominant as string[] ?? undefined,
    });

    const result = streamText({
        model,
        system: systemPrompt,
        messages: await convertToModelMessages(messages),
        ...MODEL_CONFIG,
        temperature: 0.6, // slightly more creative for coaching
    });

    return result.toTextStreamResponse();
}
