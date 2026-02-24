import { getUserProfile, getLatestIdentity, getLatestDecision, getLatestWorkflow } from '@/lib/data';
import { DashboardTransition } from '@/components/dashboard/dashboard-transition';
import { DashboardSkeleton } from '@/components/dashboard/dashboard-skeleton';
import { IdentityView } from '@/components/dashboard/views/identity-view';
import { IdentityAnalysisView } from '@/components/dashboard/views/identity-analysis-view';
import { ConstraintsView } from '@/components/dashboard/views/constraints-view';
import { DecisionGenerationView } from '@/components/dashboard/views/decision-generation-view';
import { DecisionView } from '@/components/dashboard/views/decision-view';
import { WorkflowGenerationView } from '@/components/dashboard/views/workflow-generation-view';
import { CompleteView } from '@/components/dashboard/views/complete-view';
import { RealtimeStatusProvider } from '@/components/dashboard/realtime-status-provider';
import { createClient } from '@/lib/supabase-server';

// Allow up to 60s for AI agent calls (Vercel Hobby max)
export const maxDuration = 60;

export default async function DashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    const profile = await getUserProfile();
    const status = profile?.current_status;

    if (!status || !user) {
        return <DashboardSkeleton />;
    }

    let content;

    switch (status) {
        case 'IDLE':
            content = <IdentityView />;
            break;

        case 'ANALYZING_IDENTITY':
            content = <IdentityAnalysisView />;
            break;

        case 'AWAITING_CONSTRAINT_INPUT': {
            const identityData = await getLatestIdentity();
            if (!identityData) {
                content = <div>Error loading identity.</div>;
            } else {
                content = <ConstraintsView identity={identityData.analysis} identityId={identityData.id} />;
            }
            break;
        }

        case 'DECISION_GENERATION':
            content = <DecisionGenerationView />;
            break;

        case 'AWAITING_SELECTION': {
            const decisionData = await getLatestDecision();
            if (!decisionData) {
                content = <div>Error loading decision.</div>;
            } else {
                content = <DecisionView decision={decisionData.options} decisionId={decisionData.id} />;
            }
            break;
        }

        case 'WORKFLOW_GENERATION':
            content = <WorkflowGenerationView />;
            break;

        case 'COMPLETE': {
            const workflowData = await getLatestWorkflow();
            const identityForScore = await getLatestIdentity();
            if (!workflowData) {
                content = <div>Error loading workflow.</div>;
            } else {
                content = (
                    <CompleteView
                        workflow={workflowData}
                        identity={identityForScore?.analysis ?? null}
                    />
                );
            }
            break;
        }

        default:
            content = <div>Unknown State: {status}</div>;
    }

    return (
        <RealtimeStatusProvider userId={user.id} initialStatus={status}>
            <DashboardTransition status={status}>
                {content}
                <footer className="mt-20 py-6 border-t text-center text-xs text-muted-foreground">
                    <p>DISCLAIMER: This is a structured AI-assisted analysis for educational purposes only.</p>
                    <p>Not financial or legal advice. User is responsible for final career decisions.</p>
                </footer>
            </DashboardTransition>
        </RealtimeStatusProvider>
    );
}
