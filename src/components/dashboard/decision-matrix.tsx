'use client';

import { useState } from 'react';
import { selectOption } from '@/actions/orchestrator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Decision } from '@/schemas/decision';
import { cn } from '@/lib/utils';
import { Badge } from 'lucide-react'; // Wait, I don't have Badge component. I'll just use span.

export function DecisionMatrix({ decision, decisionId }: { decision: Decision; decisionId: string }) {
    const [loading, setLoading] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    async function handleSelect(optionId: string) {
        setLoading(optionId);
        setError(null);
        const result = await selectOption(decisionId, optionId);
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
                    return (
                        <Card
                            key={option.id}
                            className={cn(
                                "flex flex-col relative transition-all hover:shadow-lg",
                                isRecommended ? "border-primary ring-1 ring-primary" : ""
                            )}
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
                            <CardFooter>
                                <Button
                                    className="w-full"
                                    variant={isRecommended ? "default" : "outline"}
                                    onClick={() => handleSelect(option.id)}
                                    disabled={loading !== null}
                                >
                                    {loading === option.id ? "Initializing..." : "Select Path"}
                                </Button>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>

            {error && <p className="text-center text-red-500 mt-4">{error}</p>}

            <div className="bg-muted p-6 rounded-lg mt-8">
                <h3 className="font-semibold mb-2">Recommendation Reasoning</h3>
                <p className="text-sm text-muted-foreground">{decision.reasoning}</p>
            </div>
        </div>
    );
}
