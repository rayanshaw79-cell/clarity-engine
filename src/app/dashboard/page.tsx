import { getUserProfile, getLatestIdentity, getLatestDecision, getLatestWorkflow } from '@/lib/data';
import { IdentityForm } from '@/components/dashboard/identity-form';
import { DecisionForm } from '@/components/dashboard/decision-form';
import { DecisionMatrix } from '@/components/dashboard/decision-matrix';
import { WorkflowView } from '@/components/dashboard/workflow-view';
import { RoadmapAssistant } from '@/components/dashboard/roadmap-assistant';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { DashboardTransition } from '@/components/dashboard/dashboard-transition';
import { LoadingSpinner } from '@/components/ui/loading-spinner';

// Allow up to 60s for AI agent calls (Vercel Hobby max)
export const maxDuration = 60;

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
                        <p className="text-sm text-yellow-500 font-medium">Expected delivery: 24-48 hours for deep analysis</p>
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
                        <p className="text-sm text-yellow-500 font-medium">Expected delivery: 24-48 hours for deep analysis</p>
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
                        <p className="text-2xl font-medium">Architecting your execution protocol...</p>
                        <p className="text-muted-foreground">Locking in daily constraints and execution stack.</p>
                        <p className="text-sm text-yellow-500 font-medium">Expected delivery: 24-48 hours for deep analysis</p>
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
                                <p className="text-muted-foreground text-sm">Your directives are locked.</p>
                            </div>
                            <Button variant="outline" asChild className="mr-2">
                                <Link href="/dashboard/resume">Resume Scanner</Link>
                            </Button>
                            <Button variant="outline" asChild>
                                <Link href="/">Sign Out / Reset</Link>
                            </Button>
                        </div>
                        <WorkflowView workflow={{
                            time_period_months: workflowData.plan_90_days?.length ?? 3,
                            plan: workflowData.plan_90_days ?? [],
                            weekly_routine: workflowData.weekly_routine,
                            daily_constraints: workflowData.daily_constraints,
                            tool_stack: workflowData.tool_stack
                        }} />
                        <div className="mt-12 text-center space-y-4">
                            <p className="text-muted-foreground">Need deeper alignment?</p>
                            <Button variant="default" size="lg" asChild className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0">
                                <Link href="https://cal.com/clarity-call" target="_blank">Book a Clarity Call</Link>
                            </Button>
                        </div>
                        <RoadmapAssistant />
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
            <footer className="mt-20 py-6 border-t text-center text-xs text-muted-foreground">
                <p>DISCLAIMER: This is a structured AI-assisted analysis for educational purposes only.</p>
                <p>Not financial or legal advice. User is responsible for final career decisions.</p>
            </footer>
        </DashboardTransition>
    );
}

