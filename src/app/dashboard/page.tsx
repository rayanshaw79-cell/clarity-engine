import { getUserProfile, getLatestIdentity, getLatestDecision, getLatestWorkflow } from '@/lib/data';
import { IdentityForm } from '@/components/dashboard/identity-form';
import { DecisionForm } from '@/components/dashboard/decision-form';
import { DecisionMatrix } from '@/components/dashboard/decision-matrix';
import { WorkflowView } from '@/components/dashboard/workflow-view';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function DashboardPage() {
    const profile = await getUserProfile();
    const status = profile?.current_status;

    if (!status) {
        // If middleware works, this shouldn't happen unless profile is missing
        return <div>Loading...</div>;
    }

    // --- IDLE / START ---
    if (status === 'IDLE') {
        return (
            <div className="container mx-auto py-10">
                <h1 className="text-3xl font-bold mb-6 text-center">Career Clarity Engine</h1>
                <IdentityForm />
            </div>
        );
    }

    // --- ANALYZING IDENTITY ---
    if (status === 'ANALYZING_IDENTITY') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
                <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
                <p className="text-lg font-medium">Extracting professional patterns...</p>
                <p className="text-sm text-muted-foreground">This may take up to 30 seconds.</p>
            </div>
        );
    }

    // --- CONSTRAINT INPUT ---
    if (status === 'AWAITING_CONSTRAINT_INPUT') {
        const identityData = await getLatestIdentity();
        if (!identityData) return <div>Error loading identity.</div>;

        // IdentityData.analysis is type any/jsonb, casting to properly typed in component
        return (
            <div className="container mx-auto py-10">
                <DecisionForm identity={identityData.analysis} identityId={identityData.id} />
            </div>
        );
    }

    // --- DECISION GENERATION ---
    if (status === 'DECISION_GENERATION') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
                <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
                <p className="text-lg font-medium">Solving for dominant constraints...</p>
                <p className="text-sm text-muted-foreground">Generating strategic options.</p>
            </div>
        );
    }

    // --- SELECTION ---
    if (status === 'AWAITING_SELECTION') {
        const decisionData = await getLatestDecision();
        if (!decisionData) return <div>Error loading decision.</div>;

        return (
            <div className="container mx-auto py-10">
                <DecisionMatrix decision={decisionData.options} decisionId={decisionData.id} />
            </div>
        );
    }

    // --- WORKFLOW GENERATION ---
    if (status === 'WORKFLOW_GENERATION') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
                <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
                <p className="text-lg font-medium">Architecting 90-day protocol...</p>
            </div>
        );
    }

    // --- COMPLETE ---
    if (status === 'COMPLETE') {
        const workflowData = await getLatestWorkflow();
        if (!workflowData) return <div>Error loading workflow.</div>;

        return (
            <div className="container mx-auto py-10">
                <div className="flex justify-between items-center mb-8 px-4">
                    <h1 className="text-2xl font-bold">Execution Mode</h1>
                    <Button variant="outline" asChild>
                        <Link href="/">Sign Out / Reset</Link>
                        {/* In a real app, this would be a proper sign out or reset action */}
                    </Button>
                </div>
                <WorkflowView workflow={workflowData.plan_90_days ? workflowData : {
                    // Handle potential schema mismatch if stored differently
                    plan_90_days: workflowData.plan_90_days,
                    weekly_routine: workflowData.weekly_routine,
                    daily_constraints: workflowData.daily_constraints,
                    tool_stack: workflowData.tool_stack
                }} />
            </div>
        );
    }

    return <div>Unknown State: {status}</div>;
}
