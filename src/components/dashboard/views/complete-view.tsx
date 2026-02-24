import { WorkflowView } from '@/components/dashboard/workflow-view';
import { RoadmapAssistant } from '@/components/dashboard/roadmap-assistant';
import { PotentialScoreGauge } from '@/components/dashboard/potential-score-gauge';
import { ReportExportButton } from '@/components/dashboard/report-export-button';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ContainerView } from './container-view';
import { computePotentialScore } from '@/lib/score';
import { Identity } from '@/schemas/identity';
import { getWorkflowProgress } from '@/lib/data';

interface CompleteViewProps {
    workflow: any;
    identity: Identity | null;
}

export async function CompleteView({ workflow, identity }: CompleteViewProps) {
    // Fetch persisted progress for checkboxes
    const progressItems = workflow?.id ? await getWorkflowProgress(workflow.id) : [];

    // Find selected option for score computation
    const selectedOption = workflow?.decisions?.options?.find(
        (o: any) => o.id === workflow?.decisions?.selected_option_id
    ) ?? null;

    const score = identity ? computePotentialScore(identity, selectedOption) : null;

    return (
        <ContainerView
            currentStep={3}
            maxWidth="max-w-5xl"
        >
            <div className="flex flex-wrap justify-between items-center mb-8 pb-4 border-b gap-3">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Execution Mode</h1>
                    <p className="text-muted-foreground text-sm">Your directives are locked.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {workflow?.id && <ReportExportButton workflowId={workflow.id} />}
                    <Button variant="outline" asChild>
                        <Link href="/dashboard/resume">Resume Scanner</Link>
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href="/">Sign Out / Reset</Link>
                    </Button>
                </div>
            </div>

            {/* Potential Score Gauge */}
            {score && (
                <div className="mb-8 max-w-xs mx-auto md:float-right md:ml-8 md:mb-4">
                    <PotentialScoreGauge
                        score={score.total}
                        breakdown={{
                            skillDepth: score.skillDepth,
                            pathAlignment: score.pathAlignment,
                            strategicClarity: score.strategicClarity,
                        }}
                    />
                </div>
            )}

            <WorkflowView
                workflow={{
                    time_period_months: workflow.plan_90_days?.length ?? 3,
                    plan: workflow.plan_90_days ?? [],
                    weekly_routine: workflow.weekly_routine,
                    daily_constraints: workflow.daily_constraints,
                    tool_stack: workflow.tool_stack
                }}
                workflowId={workflow?.id}
                initialProgress={progressItems}
            />

            <div className="mt-12 text-center space-y-4" style={{ clear: 'both' }}>
                <p className="text-muted-foreground">Need deeper alignment?</p>
                <Button variant="default" size="lg" asChild className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0">
                    <Link href="https://cal.com/clarity-call" target="_blank">Book a Clarity Call</Link>
                </Button>
            </div>

            <RoadmapAssistant />
        </ContainerView>
    );
}
