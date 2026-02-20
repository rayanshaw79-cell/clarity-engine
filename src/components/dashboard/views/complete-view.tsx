import { WorkflowView } from '@/components/dashboard/workflow-view';
import { RoadmapAssistant } from '@/components/dashboard/roadmap-assistant';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ContainerView } from './container-view';

interface CompleteViewProps {
    workflow: any; // Type to be refined
}

export function CompleteView({ workflow }: CompleteViewProps) {
    return (
        <ContainerView
            currentStep={3}
            maxWidth="max-w-5xl"
        >
            <div className="flex justify-between items-center mb-8 pb-4 border-b">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Execution Mode</h1>
                    <p className="text-muted-foreground text-sm">Your directives are locked.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" asChild>
                        <Link href="/dashboard/resume">Resume Scanner</Link>
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href="/">Sign Out / Reset</Link>
                    </Button>
                </div>
            </div>

            <WorkflowView workflow={{
                time_period_months: workflow.plan_90_days?.length ?? 3,
                plan: workflow.plan_90_days ?? [],
                weekly_routine: workflow.weekly_routine,
                daily_constraints: workflow.daily_constraints,
                tool_stack: workflow.tool_stack
            }} />

            <div className="mt-12 text-center space-y-4">
                <p className="text-muted-foreground">Need deeper alignment?</p>
                <Button variant="default" size="lg" asChild className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white border-0">
                    <Link href="https://cal.com/clarity-call" target="_blank">Book a Clarity Call</Link>
                </Button>
            </div>

            <RoadmapAssistant />
        </ContainerView>
    );
}
