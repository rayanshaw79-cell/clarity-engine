'use server';

import { createClient } from '@/lib/supabase-server';
import { parsePdf } from '@/lib/pdf';
import { analyzeResume as analyzeResumeAgent } from '@/agents/resume';
import { revalidatePath } from 'next/cache';

export async function analyzeResume(formData: FormData) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
            return { error: 'Unauthorized' };
        }

        const file = formData.get('resume') as File | null;
        const targetRole = formData.get('targetRole') as string;
        const linkedinUrl = formData.get('linkedinUrl') as string | undefined;
        const profileSummary = formData.get('profileSummary') as string | undefined;

        if (!targetRole) {
            return { error: 'Target role is required' };
        }

        let resumeText = '';

        // Handle file upload or text input
        if (file && file.size > 0) {
            const buffer = Buffer.from(await file.arrayBuffer());
            if (file.type === 'application/pdf') {
                resumeText = await parsePdf(buffer);
            } else {
                // Fallback for text files or simple text extraction
                resumeText = buffer.toString('utf-8');
            }
        } else {
            // Check for pasted text if no file
            resumeText = formData.get('resumeText') as string || '';
        }

        if (!resumeText && !linkedinUrl && !profileSummary) {
            return { error: 'Please provide a resume, LinkedIn URL, or profile summary.' };
        }

        // Call AI Agent
        const analysis = await analyzeResumeAgent({
            resumeText,
            targetRole,
            linkedinUrl,
            profileSummary,
        }, user.id);

        // Save to Supabase
        const { error: dbError } = await supabase
            .from('resume_analyses')
            .insert({
                user_id: user.id,
                target_role: targetRole,
                linkedin_url: linkedinUrl,
                profile_summary: profileSummary,
                resume_text: resumeText,
                analysis,
            });

        if (dbError) {
            console.error('Database Error:', dbError);
            throw new Error('Failed to save analysis');
        }

        revalidatePath('/dashboard/resume');
        return { success: true, analysis };

    } catch (error) {
        console.error('Analyze Resume Error:', error);
        return { error: error instanceof Error ? error.message : 'Failed to analyze resume' };
    }
}
