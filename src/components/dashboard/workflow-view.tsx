'use client';

import { Workflow } from '@/schemas/workflow';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from 'lucide-react'; // Placeholder import if needed, but using span

export function WorkflowView({ workflow }: { workflow: Workflow }) {
    return (
        <div className="space-y-8 container mx-auto px-4 pb-20">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold mb-2">90-Day Execution Protocol</h2>
                <p className="text-muted-foreground">Focus. Execute. Compound.</p>
            </div>

            {/* Tool Stack */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="col-span-full md:col-span-1 bg-stone-900 text-white border-none">
                    <CardHeader>
                        <CardTitle className="text-lg">Locked Tool Stack</CardTitle>
                        <CardDescription className="text-stone-400">Master these 3 tools only.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            {workflow.tool_stack.map((tool, i) => (
                                <li key={i} className="flex items-center gap-2 font-medium">
                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                                    {tool}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                <Card className="col-span-full md:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-lg">Daily Constraints</CardTitle>
                        <CardDescription>Non-negotiable behavioral rules.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-4">
                        {workflow.daily_constraints.map((constraint, i) => (
                            <div key={i} className="p-3 bg-muted rounded text-sm font-medium border-l-4 border-primary">
                                {constraint}
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* 90-Day Plan timeline */}
            <div className="space-y-6">
                <h3 className="text-xl font-bold">Sprint Roadmap</h3>
                <div className="grid gap-6 md:grid-cols-3">
                    {workflow.plan_90_days.map((month) => (
                        <Card key={month.month} className="relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 text-4xl font-bold text-muted/20 select-none">
                                0{month.month}
                            </div>
                            <CardHeader>
                                <CardTitle>Month {month.month}</CardTitle>
                                <CardDescription>{month.theme}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="mb-4">
                                    <h4 className="text-xs uppercase font-semibold text-muted-foreground mb-1">Success Outcome</h4>
                                    <p className="font-medium text-sm">{month.goal}</p>
                                </div>
                                <div>
                                    <h4 className="text-xs uppercase font-semibold text-muted-foreground mb-2">Key Sprints</h4>
                                    <ul className="space-y-2">
                                        {month.action_items.map((item, j) => (
                                            <li key={j} className="text-sm flex gap-2">
                                                <span className="text-primary">•</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Weekly Routine */}
            <Card>
                <CardHeader>
                    <CardTitle>Default Weekly Architecture</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 text-sm">
                        {Object.entries(workflow.weekly_routine).map(([day, routines]) => (
                            <div key={day} className="border p-3 rounded">
                                <strong className="capitalize block mb-2 text-primary">{day}</strong>
                                <ul className="space-y-1 text-muted-foreground">
                                    {routines.map((r, i) => <li key={i}>{r}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
