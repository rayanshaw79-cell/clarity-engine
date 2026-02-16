'use client';

import { Workflow } from '@/schemas/workflow';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export function WorkflowView({ workflow }: { workflow: Workflow }) {
    const totalMonths = workflow.time_period_months ?? workflow.plan.length;

    return (
        <div className="space-y-10 container mx-auto px-4 pb-20">
            {/* Report Header */}
            <div className="text-center mb-12 space-y-3">
                <p className="text-xs uppercase tracking-[0.3em] font-semibold text-primary">Clarity Engine Report</p>
                <h2 className="text-4xl font-bold tracking-tight">{totalMonths}-Month Execution Protocol</h2>
                <p className="text-muted-foreground text-lg">Focus. Execute. Compound.</p>
                <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
            </div>

            {/* Tool Stack + Daily Constraints */}
            <div className="grid gap-6 md:grid-cols-3">
                <Card className="col-span-full md:col-span-1 bg-stone-950 text-white border-stone-800">
                    <CardHeader className="pb-3">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1">System</p>
                        <CardTitle className="text-lg tracking-tight">Locked Tool Stack</CardTitle>
                        <CardDescription className="text-stone-400">Master these 3 tools only.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {workflow.tool_stack.map((tool, i) => (
                                <li key={i} className="flex items-center gap-3 font-medium text-sm">
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-500/20 text-green-400 text-xs font-bold">{i + 1}</span>
                                    {tool}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                <Card className="col-span-full md:col-span-2 border-dashed">
                    <CardHeader className="pb-3">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Discipline</p>
                        <CardTitle className="text-lg tracking-tight">Daily Constraints</CardTitle>
                        <CardDescription>Non-negotiable behavioral rules.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-3">
                        {workflow.daily_constraints.map((constraint, i) => (
                            <div key={i} className="p-3 bg-muted/50 rounded-lg text-sm font-medium border-l-4 border-primary flex items-start gap-2">
                                <span className="text-primary font-bold text-xs mt-0.5">⚡</span>
                                {constraint}
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Sprint Roadmap — dynamic months */}
            <div className="space-y-6">
                <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Timeline</p>
                    <h3 className="text-2xl font-bold tracking-tight">Sprint Roadmap</h3>
                </div>
                <div className={`grid gap-6 ${totalMonths <= 3 ? 'md:grid-cols-3' : totalMonths <= 6 ? 'md:grid-cols-3' : 'md:grid-cols-4'}`}>
                    {workflow.plan.map((month) => (
                        <Card key={month.month} className="relative overflow-hidden group hover:border-primary/50 transition-colors">
                            <div className="absolute top-0 right-0 p-3 text-6xl font-black text-muted/10 select-none leading-none">
                                {month.month}
                            </div>
                            <CardHeader className="pb-3">
                                <CardTitle className="text-lg">
                                    <span className="text-primary mr-1.5">M{month.month}</span>
                                    {month.theme}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="p-2.5 bg-primary/5 rounded-md border border-primary/10">
                                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-primary mb-1">Target Outcome</h4>
                                    <p className="font-medium text-sm leading-relaxed">{month.goal}</p>
                                </div>
                                <div>
                                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-2">Key Sprints</h4>
                                    <ul className="space-y-2">
                                        {month.action_items.map((item, j) => (
                                            <li key={j} className="text-sm flex gap-2 leading-relaxed">
                                                <span className="text-primary font-bold shrink-0">→</span>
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
            <Card className="border-2">
                <CardHeader className="pb-3">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Rhythm</p>
                    <CardTitle className="text-2xl tracking-tight">Default Weekly Architecture</CardTitle>
                    <CardDescription>Your repeating 7-day framework.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 text-sm">
                        {Object.entries(workflow.weekly_routine).map(([day, routines]) => (
                            <div key={day} className="border rounded-lg p-4 hover:bg-muted/30 transition-colors">
                                <strong className="capitalize block mb-3 text-primary text-base">{day}</strong>
                                <ul className="space-y-1.5 text-muted-foreground">
                                    {routines.map((r, i) => (
                                        <li key={i} className="flex gap-1.5 leading-relaxed">
                                            <span className="text-muted-foreground/40">·</span>
                                            {r}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
