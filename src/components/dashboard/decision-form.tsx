'use client';

import { useState } from 'react';
import { submitConstraints } from '@/actions/orchestrator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { IdentityCanvas } from './identity-canvas';
import { Identity } from '@/schemas/identity';

export function DecisionForm({ identity, identityId }: { identity: Identity; identityId: string }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(formData: FormData) {
        setLoading(true);
        setError(null);
        const constraints = formData.get('constraints') as string;

        if (!constraints) {
            setError("Constraints are required.");
            setLoading(false);
            return;
        }

        const result = await submitConstraints(constraints, identityId);
        if (!result.success) {
            setError(result.error || 'Something went wrong');
            setLoading(false);
        }
    }

    return (
        <div className="space-y-8">
            <div className="container max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold mb-4">Identity Analysis</h2>
                <IdentityCanvas identity={identity} />
            </div>

            <Card className="w-full max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Decision Constraints</CardTitle>
                    <CardDescription>
                        Based on your identity, define the boundaries for your next move.
                        Be specific about financial runway, risk tolerance, and time commitments.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="constraints">Strategic Constraints</Label>
                            <textarea
                                id="constraints"
                                name="constraints"
                                className="flex min-h-[150px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="e.g., I need to maintain $5k/mo income, can tolerate moderate risk, and have 20 hours/week available..."
                                required
                            />
                        </div>
                        {error && <p className="text-sm text-red-500">{error}</p>}
                        <Button type="submit" disabled={loading} className="w-full">
                            {loading ? 'Generating Options...' : 'Generate Strategic Options'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
