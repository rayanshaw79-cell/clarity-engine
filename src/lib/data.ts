import { createClient } from "./supabase-server";

export async function getUserProfile() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    return profile;
}

export async function getLatestIdentity() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data } = await supabase
        .from('identities')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    return data;
}

export async function getLatestDecision() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data } = await supabase
        .from('decisions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    return data;
}

/** Fetches all past decisions for re-simulator history */
export async function getAllDecisions() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data } = await supabase
        .from('decisions')
        .select('id, created_at, options, selected_option_id, constraints')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

    return data ?? [];
}

/** Fetches the latest workflow, also joining the parent decision for potential score calculation */
export async function getLatestWorkflow() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data } = await supabase
        .from('workflows')
        .select('*, decisions(options, selected_option_id)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    return data;
}

/** Fetches completed progress items for a specific workflow */
export async function getWorkflowProgress(workflowId: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data } = await supabase
        .from('progress_tracking')
        .select('month, item_index, completed')
        .eq('user_id', user.id)
        .eq('workflow_id', workflowId)
        .eq('completed', true);

    return data ?? [];
}

