'use server';

import { createClient } from '@/lib/supabase-server';
import { analyzeIdentity } from '@/agents/identity';
import { generateDecision } from '@/agents/decision';
import { generateWorkflow } from '@/agents/workflow';
import { revalidatePath } from 'next/cache';
import { Decision } from '@/schemas/decision';

export async function submitIdentityInput(formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('Unauthorized');
    }

    const rawInput = formData.get('rawInput') as string;
    if (!rawInput) throw new Error('Input required');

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

export async function selectOption(decisionId: string, optionId: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    // FETCH DECISION
    const { data: decisionData } = await supabase
        .from('decisions')
        .select('options, constraints')
        .eq('id', decisionId)
        .single();

    if (!decisionData) throw new Error('Decision not found');

    // FIND SELECTED OPTION
    const decision = decisionData.options as unknown as Decision;
    const selectedOption = decision.options.find((o) => o.id === optionId);
    if (!selectedOption) throw new Error('Option not found');

    // UPDATE STATUS
    await supabase.from('profiles').update({ current_status: 'WORKFLOW_GENERATION' }).eq('id', user.id);

    try {
        // RUN AGENT (instrumented)
        const workflow = await generateWorkflow(selectedOption.title, "90 days", [], user.id);

        // SAVE RESULT
        const { error } = await supabase.from('workflows').insert({
            user_id: user.id,
            decision_id: decisionId,
            plan_90_days: workflow.plan_90_days,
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
