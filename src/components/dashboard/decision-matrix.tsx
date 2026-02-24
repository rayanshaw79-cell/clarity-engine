'use client';

import { useState } from 'react';
import { selectOption } from '@/actions/orchestrator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Decision } from '@/schemas/decision';
import { DecisionComparison } from '@/components/dashboard/decision-comparison';
import { cn } from '@/lib/utils';

export function DecisionMatrix({ decision, decisionId }: { decision: Decision; decisionId: string }) {
    const [loading, setLoading] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Configurable workflow parameters
    const [timePeriod, setTimePeriod] = useState(3);
    const [hoursPerWeek, setHoursPerWeek] = useState(20);
    const [monthlyBudget, setMonthlyBudget] = useState(0);

    async function handleSelect(optionId: string) {
        setLoading(optionId);
        setError(null);
        const result = await selectOption(decisionId, optionId, {
            timePeriodMonths: timePeriod,
            hoursPerWeek,
            monthlyBudget,
        });
        if (!result.success) {
            setError(result.error || 'Something went wrong');
            setLoading(null);
        }
    }

    return (
        <div className="space-y-8 container mx-auto px-4">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold mb-2">Strategic Options</h2>
                <p className="text-muted-foreground">
                    Dominant Constraint: <span className="font-semibold text-primary">{decision.dominant_constraint}</span>
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {decision.options.map((option) => {
                    const isRecommended = decision.recommendation === option.id;
                    const isSelected = selectedId === option.id;
                    return (
                        <Card
                            key={option.id}
                            className={cn(
                                "flex flex-col relative transition-all cursor-pointer",
                                isRecommended ? "border-primary ring-1 ring-primary" : "",
                                isSelected ? "ring-2 ring-primary shadow-lg" : "hover:shadow-lg"
                            )}
                            onClick={() => setSelectedId(option.id)}
                        >
                            {isRecommended && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full font-medium">
                                    Recommended Path
                                </div>
                            )}
                            <CardHeader>
                                <CardTitle className="flex justify-between items-start gap-2">
                                    <span>{option.title}</span>
                                </CardTitle>
                                <CardDescription>{option.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1 space-y-4">
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    <div className="bg-muted p-2 rounded">
                                        <span className="block text-xs uppercase text-muted-foreground font-semibold">Risk</span>
                                        {option.risk_profile}
                                    </div>
                                    <div className="bg-muted p-2 rounded">
                                        <span className="block text-xs uppercase text-muted-foreground font-semibold">Time</span>
                                        {option.time_horizon}
                                    </div>
                                </div>

                                <div className="text-sm">
                                    <p className="font-semibold text-green-600 mb-1">Upside</p>
                                    <p className="text-muted-foreground">{option.tradeoffs.upside}</p>
                                </div>
                                <div className="text-sm">
                                    <p className="font-semibold text-red-600 mb-1">Downside</p>
                                    <p className="text-muted-foreground">{option.tradeoffs.downside}</p>
                                </div>
                            </CardContent>
                            {isSelected && (
                                <CardFooter>
                                    <span className="text-xs text-primary font-medium">✓ Selected</span>
                                </CardFooter>
                            )}
                        </Card>
                    );
                })}
            </div>

            {error && <p className="text-center text-red-500 mt-4">{error}</p>}

            <div className="bg-muted p-6 rounded-lg mt-8">
                <h3 className="font-semibold mb-2">Recommendation Reasoning</h3>
                <p className="text-sm text-muted-foreground">{decision.reasoning}</p>
            </div>

            {/* Career Path Comparison Table */}
            <DecisionComparison decision={decision} />

            {selectedId && (
                <Card className="border-primary/30 bg-primary/5">
                    <CardHeader>
                        <CardTitle className="text-lg">Configure Your Execution Plan</CardTitle>
                        <CardDescription>
                            Customize the plan based on your real constraints. The AI will adapt the intensity and timeline.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-6 md:grid-cols-3">
                            <div className="space-y-2">
                                <Label htmlFor="timePeriod" className="text-sm font-semibold">
                                    Time Period
                                </Label>
                                <select
                                    id="timePeriod"
                                    value={timePeriod}
                                    onChange={(e) => setTimePeriod(Number(e.target.value))}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <option value={1}>1 month</option>
                                    <option value={2}>2 months</option>
                                    <option value={3}>3 months (default)</option>
                                    <option value={6}>6 months</option>
                                    <option value={9}>9 months</option>
                                    <option value={12}>12 months</option>
                                </select>
                                <p className="text-xs text-muted-foreground">How long should the plan span?</p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="hoursPerWeek" className="text-sm font-semibold">
                                    Hours / Week
                                </Label>
                                <input
                                    id="hoursPerWeek"
                                    type="number"
                                    min={1}
                                    max={60}
                                    value={hoursPerWeek}
                                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                />
                                <p className="text-xs text-muted-foreground">How many hours can you dedicate weekly?</p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="monthlyBudget" className="text-sm font-semibold">
                                    Monthly Budget (₹)
                                </Label>
                                <input
                                    id="monthlyBudget"
                                    type="number"
                                    min={0}
                                    step={500}
                                    value={monthlyBudget}
                                    onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                />
                                <p className="text-xs text-muted-foreground">Monthly budget for tools & resources (0 = free tools only)</p>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button
                            className="w-full"
                            size="lg"
                            onClick={() => handleSelect(selectedId)}
                            disabled={loading !== null}
                        >
                            {loading ? "Generating Your Plan..." : `Generate ${timePeriod}-Month Execution Protocol →`}
                        </Button>
                    </CardFooter>
                </Card>
            )}
        </div>
    );
}
