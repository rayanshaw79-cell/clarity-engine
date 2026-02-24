'use server';

import { createClient } from '@/lib/supabase-server';
import { analyzeIdentity } from '@/agents/identity';
import { generateDecision } from '@/agents/decision';
import { generateWorkflow, type WorkflowInput } from '@/agents/workflow';
import { revalidatePath } from 'next/cache';
import { Decision } from '@/schemas/decision';
import { checkRateLimit } from '@/lib/rate-limit';

export async function submitIdentityInput(formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('Unauthorized');
    }

    const rawInput = formData.get('rawInput') as string;
    if (!rawInput) throw new Error('Input required');

    // RATE LIMIT CHECK
    const rateLimit = await checkRateLimit(user.id, 'identity');
    if (!rateLimit.allowed) {
        return {
            success: false,
            error: `Rate limit exceeded. Please wait ${rateLimit.retryAfterSeconds} seconds before trying again.`,
        };
    }

    // UPDATE STATUS
    await supabase.from('profiles').update({ current_status: 'ANALYZING_IDENTITY' }).eq('id', user.id);

    try {
        // RUN AGENT (instrumented)
        const analysis = await analyzeIdentity(rawInput, user.id);

        // SAVE RESULT
        const { error } = await supabase.from('identities').insert({
            user_id: user.id,
            raw_input: rawInput,
            analysis: analysis,
        });

        if (error) throw error;

        // UPDATE STATUS
        await supabase.from('profiles').update({ current_status: 'AWAITING_CONSTRAINT_INPUT' }).eq('id', user.id);

        revalidatePath('/dashboard');
        return { success: true, analysis };
    } catch (error) {
        console.error('[Orchestrator] Identity analysis failed:', error);
        await supabase.from('profiles').update({ current_status: 'IDLE' }).eq('id', user.id);
        return {
            success: false,
            error: 'We couldn\'t complete the identity analysis. This may be due to a temporary issue. Please try again.'
        };
    }
}

export async function submitConstraints(constraints: string, identityId: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    // FETCH IDENTITY
    const { data: identityData } = await supabase
        .from('identities')
        .select('analysis')
        .eq('id', identityId)
        .single();

    if (!identityData) throw new Error('Identity not found');

    // RATE LIMIT CHECK
    const rateLimit = await checkRateLimit(user.id, 'decision');
    if (!rateLimit.allowed) {
        return {
            success: false,
            error: `Rate limit exceeded. Please wait ${rateLimit.retryAfterSeconds} seconds before trying again.`,
        };
    }

    // UPDATE STATUS
    await supabase.from('profiles').update({ current_status: 'DECISION_GENERATION' }).eq('id', user.id);

    try {
        // RUN AGENT (instrumented)
        const decision = await generateDecision(identityData.analysis, constraints, user.id);

        // SAVE RESULT
        const { error } = await supabase.from('decisions').insert({
            user_id: user.id,
            identity_id: identityId,
            constraints: constraints,
            options: decision,
        });

        if (error) throw error;

        // UPDATE STATUS
        await supabase.from('profiles').update({ current_status: 'AWAITING_SELECTION' }).eq('id', user.id);

        revalidatePath('/dashboard');
        return { success: true, decision };
    } catch (error) {
        console.error('[Orchestrator] Decision generation failed:', error);
        await supabase.from('profiles').update({ current_status: 'AWAITING_CONSTRAINT_INPUT' }).eq('id', user.id);
        return {
            success: false,
            error: 'Decision generation encountered an issue. Your constraints have been saved — please try again.'
        };
    }
}

export type WorkflowConfig = {
    timePeriodMonths: number;
    hoursPerWeek: number;
    monthlyBudget: number;
};

export async function selectOption(decisionId: string, optionId: string, config: WorkflowConfig) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    // FETCH DECISION + IDENTITY
    const { data: decisionData } = await supabase
        .from('decisions')
        .select('options, constraints, identity_id')
        .eq('id', decisionId)
        .single();

    if (!decisionData) throw new Error('Decision not found');

    // FIND SELECTED OPTION
    const decision = decisionData.options as unknown as Decision;
    const selectedOption = decision.options.find((o) => o.id === optionId);
    if (!selectedOption) throw new Error('Option not found');

    // FETCH IDENTITY for skills
    const { data: identityData } = await supabase
        .from('identities')
        .select('analysis')
        .eq('id', decisionData.identity_id)
        .single();

    const currentSkills = identityData?.analysis?.skills?.dominant ?? [];

    // RATE LIMIT CHECK
    const rateLimitWorkflow = await checkRateLimit(user.id, 'workflow');
    if (!rateLimitWorkflow.allowed) {
        return {
            success: false,
            error: `Rate limit exceeded. Please wait ${rateLimitWorkflow.retryAfterSeconds} seconds before trying again.`,
        };
    }

    // UPDATE STATUS
    await supabase.from('profiles').update({ current_status: 'WORKFLOW_GENERATION' }).eq('id', user.id);

    try {
        // Build workflow input from user config + context
        const workflowInput: WorkflowInput = {
            selectedOption: selectedOption.title,
            timePeriodMonths: config.timePeriodMonths,
            hoursPerWeek: config.hoursPerWeek,
            monthlyBudget: config.monthlyBudget,
            currentSkills,
        };

        // RUN AGENT (instrumented)
        const workflow = await generateWorkflow(workflowInput, user.id);

        // SAVE RESULT
        const { error } = await supabase.from('workflows').insert({
            user_id: user.id,
            decision_id: decisionId,
            plan_90_days: workflow.plan,
            weekly_routine: workflow.weekly_routine,
            daily_constraints: workflow.daily_constraints,
            tool_stack: workflow.tool_stack
        });

        // UPDATE SELECTED OPTION
        await supabase.from('decisions').update({ selected_option_id: optionId }).eq('id', decisionId);

        if (error) throw error;

        // UPDATE STATUS
        await supabase.from('profiles').update({ current_status: 'COMPLETE' }).eq('id', user.id);

        revalidatePath('/dashboard');
        return { success: true, workflow };
    } catch (error) {
        console.error('[Orchestrator] Workflow generation failed:', error);
        await supabase.from('profiles').update({ current_status: 'AWAITING_SELECTION' }).eq('id', user.id);
        return {
            success: false,
            error: 'Workflow generation hit a snag. Your selection has been saved — please try again.'
        };
    }
}

/**
 * Resets the user's status back to AWAITING_CONSTRAINT_INPUT,
 * preserving their identity analysis so they can re-simulate with new constraints.
 */
export async function resetToConstraints(identityId: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    // Verify identity belongs to this user
    const { data: identity } = await supabase
        .from('identities')
        .select('id')
        .eq('id', identityId)
        .eq('user_id', user.id)
        .single();

    if (!identity) throw new Error('Identity not found');

    await supabase
        .from('profiles')
        .update({ current_status: 'AWAITING_CONSTRAINT_INPUT' })
        .eq('id', user.id);

    revalidatePath('/dashboard');
    return { success: true };
}
