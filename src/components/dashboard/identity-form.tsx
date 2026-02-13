'use client';

import { useState } from 'react';
import { submitIdentityInput } from '@/actions/orchestrator';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LoadingSpinner } from '@/components/ui/loading-spinner'; // Added import

export function IdentityForm() {
    const [isLoading, setIsLoading] = useState(false);
    const [clarificationQuestions, setClarificationQuestions] = useState<string[] | null>(null);
    const [previousInput, setPreviousInput] = useState("");
    // Removed: const [error, setError] = useState<string | null>(null);

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setClarificationQuestions(null);
        // Removed: setError(null);

        const formData = new FormData(event.currentTarget);
        const rawInput = formData.get('rawInput') as string;

        // Append previous input if answering clarification
        if (previousInput) {
            formData.set('rawInput', `Original Input: ${previousInput}\n\nClarification Answers: ${rawInput}`);
        }

        try {
            const result = await submitIdentityInput(formData);
            if (result && result.analysis && result.analysis.needs_clarification && result.analysis.clarification_questions) {
                setClarificationQuestions(result.analysis.clarification_questions);
                setPreviousInput(rawInput);
                setIsLoading(false);
            } else if (!result.success) { // Handle general errors if not clarification
                // setError(result.error || 'Something went wrong'); // Re-add if error state is desired
                setIsLoading(false);
            }
            // Success will trigger revalidatePath and likely a redirect or state change in parent
        } catch (error) {
            console.error(error);
            // setError('An unexpected error occurred.'); // Re-add if error state is desired
            setIsLoading(false);
        }
    }

    if (clarificationQuestions) {
        return (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-lg">
                    <h3 className="text-yellow-500 font-medium mb-2">Refinement Needed</h3>
                    <p className="text-sm text-muted-foreground mb-4">To give you a deep analysis, I need a bit more detail:</p>
                    <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
                        {clarificationQuestions.map((q, i) => (
                            <li key={i}>{q}</li>
                        ))}
                    </ul>
                </div>
                <form onSubmit={onSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="clarification">Your Response</Label>
                        <textarea
                            id="clarification"
                            name="rawInput"
                            placeholder="Answer the questions above..."
                            className="flex min-h-[150px] w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            required
                        />
                    </div>
                    <Button type="submit" disabled={isLoading} className="w-full">
                        {isLoading ? <LoadingSpinner size={16} className="mr-2" /> : null}
                        {isLoading ? 'Analyzing...' : 'Submit Clarification'}
                    </Button>
                </form>
            </div>
        );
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
                <form onSubmit={onSubmit} className="space-y-4">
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
                    <Button type="submit" disabled={isLoading} className="w-full">
                        {isLoading ? <LoadingSpinner size={16} className="mr-2" /> : null}
                        {isLoading ? 'Extracting Patterns...' : 'Analyze Identity'}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
