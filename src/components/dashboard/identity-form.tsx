'use client';

import { useState } from 'react';
import { submitIdentityInput } from '@/actions/orchestrator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

export function IdentityForm() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(formData: FormData) {
        setLoading(true);
        setError(null);
        const result = await submitIdentityInput(formData);
        if (!result.success) {
            setError(result.error || 'Something went wrong');
            setLoading(false);
        }
        // Success will trigger revalidatePath and likely a redirect or state change in parent
    }

    return (
        <Card className="w-full max-w-2xl mx-auto mt-10">
            <CardHeader>
                <CardTitle>Identity Extraction</CardTitle>
                <CardDescription>
                    Paste your resume, LinkedIn summary, and professional reflections here.
                    The engine will extract your core patterns, archetype, and blindspots.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form action={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="rawInput">Professional Context</Label>
                        <textarea
                            id="rawInput"
                            name="rawInput"
                            className="flex min-h-[200px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Paste your resume content, key achievements, and current career reflections..."
                            required
                        />
                    </div>
                    {error && <p className="text-sm text-red-500">{error}</p>}
                    <Button type="submit" disabled={loading} className="w-full">
                        {loading ? 'Analyzing Pattern...' : 'Analyze Identity'}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
