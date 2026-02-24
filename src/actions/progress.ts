'use server';

import { createClient } from '@/lib/supabase-server';
import { revalidatePath } from 'next/cache';

/**
 * Toggles a specific action item as completed/incomplete in the progress_tracking table.
 * Uses an UPSERT to handle both creating and updating records.
 */
export async function toggleProgress(
    workflowId: string,
    month: number,
    itemIndex: number,
    completed: boolean
) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase
        .from('progress_tracking')
        .upsert(
            {
                user_id: user.id,
                workflow_id: workflowId,
                month,
                item_index: itemIndex,
                completed,
                completed_at: completed ? new Date().toISOString() : null,
            },
            { onConflict: 'user_id,workflow_id,month,item_index' }
        );

    if (error) {
        console.error('[Progress] Failed to toggle progress:', error);
        throw error;
    }

    revalidatePath('/dashboard');
    return { success: true };
}
