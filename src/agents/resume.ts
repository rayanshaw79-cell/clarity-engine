import { generateObject } from 'ai';
import { z } from 'zod';
import { model, MODEL_CONFIG } from '@/lib/ai';
import { instrumentAgent } from '@/lib/logger';

export async function analyzeResume(
    input: {
        resumeText: string;
        targetRole: string;
        linkedinUrl?: string;
        profileSummary?: string;
    },
    userId: string
) {
    return instrumentAgent(
        'resume',
        'v1',
        input.resumeText.length,
        userId,
        async () => {
            const prompt = `
    You are a Senior Technical Recruiter and ATS (Applicant Tracking System) Specialist. 
    Your goal is to analyze a candidate's resume and professional profile against a target role to identify gaps that would cause an instant rejection or low ranking.

    **Role Context:**
    Target Role: "${input.targetRole}"
    
    **Candidate Inputs:**
    - LinkedIn Profile: ${input.linkedinUrl || 'Not provided'}
    - Profile Summary: ${input.profileSummary || 'Not provided'}
    - Resume Content:
    """
    ${input.resumeText}
    """

    **Analysis Instructions:**
    1. Simulate an ATS scan against 50+ real-world job descriptions for the Target Role.
    2. Identify CRITICAL MISSING KEYWORDS (hard skills/tools) that are mandatory for this role.
    3. Identify MISSING SOFT SKILLS that are typically required.
    4. Provide a Match Score (0-100) based on market fit.
    5. List specific gaps with ACTIONABLE FIXES (e.g., "Add 'Experience with AWS Lambda' to your Project X description").
    
    **Tone:** Direct, critical but constructive. Focus on "Why you might be rejected".
    `;

            const schema = z.object({
                matchScore: z.number().min(0).max(100).describe('Overall match percentage (0-100)'),
                summary: z.string().describe('Brief 2-sentence summary of why the candidate is/isn\'t a fit'),
                missingKeywords: z.array(z.string()).describe('Critical hard skills missing from the resume'),
                weakSkills: z.array(z.string()).describe('Skills present but not emphasized enough'),
                strongSkills: z.array(z.string()).describe('Skills that are well-represented'),
                gaps: z.array(z.object({
                    category: z.string().describe('Category of the gap (e.g., "Technical", "Leadership", "Quantifiable Metrics")'),
                    description: z.string().describe('Explanation of the gap'),
                    fix: z.string().describe('Specific instruction on how to fix it (e.g., "Add this line...")'),
                    impact: z.enum(['HIGH', 'MEDIUM', 'LOW']).describe('Impact on hiring probability'),
                })).describe('List of specific gaps and fixes'),
            });

            return generateObject({
                model,
                system: 'You are an expert ATS scanner and resume optimizer.',
                prompt,
                schema,
                ...MODEL_CONFIG
            });
        }
    );
}
