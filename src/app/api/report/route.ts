import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase-server';

/**
 * Simple PDF report generator for the career workflow.
 * Uses the built-in HTML-as-text approach since @react-pdf/renderer
 * requires a specific bundler setup. For a richer PDF, install that package
 * and replace the body below.
 *
 * GET /api/report?workflowId=<uuid>
 * Returns a text/plain "report" (or PDF, depending on implementation).
 */
export async function GET(req: NextRequest) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const workflowId = req.nextUrl.searchParams.get('workflowId');
    if (!workflowId) return NextResponse.json({ error: 'workflowId required' }, { status: 400 });

    // Fetch workflow
    const { data: workflow, error } = await supabase
        .from('workflows')
        .select('*')
        .eq('id', workflowId)
        .eq('user_id', user.id)
        .single();

    if (error || !workflow) {
        return NextResponse.json({ error: 'Workflow not found' }, { status: 404 });
    }

    // Fetch identity for context
    const { data: identity } = await supabase
        .from('identities')
        .select('analysis')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

    // Build a structured markdown report
    const generatedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const months = workflow.plan_90_days ?? [];
    const totalMonths = months.length;

    const lines: string[] = [
        '══════════════════════════════════════════════',
        '           CLARITY ENGINE CAREER REPORT        ',
        '══════════════════════════════════════════════',
        `Generated: ${generatedAt}`,
        '',
        '── IDENTITY PROFILE ────────────────────────',
        `Archetype: ${identity?.analysis?.archetype ?? 'N/A'}`,
        `Intent:    ${identity?.analysis?.intent ?? 'N/A'}`,
        `Dominant Skills: ${identity?.analysis?.skills?.dominant?.join(', ') ?? 'N/A'}`,
        `Blindspots: ${identity?.analysis?.blindspots?.join(', ') ?? 'N/A'}`,
        '',
        `── ${totalMonths}-MONTH EXECUTION PROTOCOL ──────────────`,
        '',
        ...months.flatMap((m: any) => [
            `▸ MONTH ${m.month}: ${m.theme}`,
            `  Goal: ${m.goal}`,
            '  Action Items:',
            ...(m.action_items ?? []).map((a: string) => `    • ${a}`),
            '',
        ]),
        '── DAILY CONSTRAINTS ───────────────────────',
        ...(workflow.daily_constraints ?? []).map((c: string) => `  ⚡ ${c}`),
        '',
        '── LOCKED TOOL STACK ───────────────────────',
        ...(workflow.tool_stack ?? []).map((t: string, i: number) => `  ${i + 1}. ${t}`),
        '',
        '══════════════════════════════════════════════',
        '  DISCLAIMER: AI-assisted analysis for educational purposes.',
        '  Not financial or legal advice.',
        '══════════════════════════════════════════════',
    ];

    const reportText = lines.join('\n');

    return new NextResponse(reportText, {
        status: 200,
        headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="clarity-engine-report.txt"`,
        },
    });
}
