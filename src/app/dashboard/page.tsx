import { getUserProfile, getLatestIdentity, getLatestDecision, getLatestWorkflow } from '@/lib/data';
import { IdentityForm } from '@/components/dashboard/identity-form';
import { DecisionForm } from '@/components/dashboard/decision-form';
import { DecisionMatrix } from '@/components/dashboard/decision-matrix';
import { WorkflowView } from '@/components/dashboard/workflow-view';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { DashboardTransition } from '@/components/dashboard/dashboard-transition';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

export default async function DashboardPage() {
    const profile = await getUserProfile();
    const status = profile?.current_status;

    if (!status) {
        return (
            <div className="flex h-screen items-center justify-center">
                <LoadingSpinner size={48} />
            </div>
        );
    }

    let content;

    switch (status) {
        case 'IDLE':
            content = (
                <div className="container mx-auto py-10 max-w-3xl">
                    <div className="text-center mb-10 space-y-2">
                        <h1 className="text-4xl font-bold tracking-tight">Career Clarity Engine</h1>
                        <p className="text-muted-foreground">Begin your analysis to extract your professional DNA.</p>
                    </div>
                    <IdentityForm />
                </div>
            );
            break;

        case 'ANALYZING_IDENTITY':
            content = (
                <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
                    <LoadingSpinner size={64} />
                    <div className="space-y-2 animate-pulse">
                        <p className="text-2xl font-medium">Extracting professional patterns...</p>
                        <p className="text-muted-foreground">Deconstructing your resume and behavioral signals.</p>
                    </div>
                </div>
            );
            break;

        case 'AWAITING_CONSTRAINT_INPUT':
            const identityData = await getLatestIdentity();
            if (!identityData) {
                content = <div>Error loading identity.</div>;
            } else {
                content = (
                    <div className="container mx-auto py-10 max-w-4xl">
                        <DecisionForm identity={identityData.analysis} identityId={identityData.id} />
                    </div>
                );
            }
            break;

        case 'DECISION_GENERATION':
            content = (
                <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
                    <LoadingSpinner size={64} />
                    <div className="space-y-2 animate-pulse">
                        <p className="text-2xl font-medium">Solving for dominant constraints...</p>
                        <p className="text-muted-foreground">Generating high-leverage strategic options.</p>
                    </div>
                </div>
            );
            break;

        case 'AWAITING_SELECTION':
            const decisionData = await getLatestDecision();
            if (!decisionData) {
                content = <div>Error loading decision.</div>;
            } else {
                content = (
                    <div className="container mx-auto py-10 max-w-6xl">
                        <DecisionMatrix decision={decisionData.options} decisionId={decisionData.id} />
                    </div>
                );
            }
            break;

        case 'WORKFLOW_GENERATION':
            content = (
                <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
                    <LoadingSpinner size={64} />
                    <div className="space-y-2 animate-pulse">
                        <p className="text-2xl font-medium">Architecting 90-day protocol...</p>
                        <p className="text-muted-foreground">Locking in daily constraints and execution stack.</p>
                    </div>
                </div>
            );
            break;

        case 'COMPLETE':
            const workflowData = await getLatestWorkflow();
            if (!workflowData) {
                content = <div>Error loading workflow.</div>;
            } else {
                content = (
                    <div className="container mx-auto py-10 max-w-5xl">
                        <div className="flex justify-between items-center mb-8 px-4 border-b pb-4">
                            <div>
                                <h1 className="text-3xl font-bold tracking-tight">Execution Mode</h1>
                                <p className="text-muted-foreground text-sm">Your 90-day directives are locked.</p>
                            </div>
                            <Button variant="outline" asChild>
                                <Link href="/">Sign Out / Reset</Link>
                            </Button>
                        </div>
                        <WorkflowView workflow={workflowData.plan_90_days ? workflowData : {
                            plan_90_days: workflowData.plan_90_days,
                            weekly_routine: workflowData.weekly_routine,
                            daily_constraints: workflowData.daily_constraints,
                            tool_stack: workflowData.tool_stack
                        }} />
                    </div>
                );
            }
            break;

        default:
            content = <div>Unknown State: {status}</div>;
    }

    return (
        <DashboardTransition status={status}>
            {content}
        </DashboardTransition>
    );
}

