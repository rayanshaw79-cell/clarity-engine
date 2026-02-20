import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { StepIndicator } from '@/components/dashboard/step-indicator';

interface AnalyzingViewProps {
    currentStep: number;
    title: string;
    subtitle: string;
}

const STEPS = [
    { id: 'identity', label: 'Identity' },
    { id: 'constraints', label: 'Constraints' },
    { id: 'decision', label: 'Strategy' },
    { id: 'workflow', label: 'Execution' },
];

export function AnalyzingView({ currentStep, title, subtitle }: AnalyzingViewProps) {
    return (
        <div className="container mx-auto py-10 max-w-3xl flex flex-col items-center">
            <div className="w-full mb-12">
                <StepIndicator currentStep={currentStep} steps={STEPS} />
            </div>

            <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-8 text-center bg-card border rounded-xl p-12 w-full shadow-sm">
                <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
                    <LoadingSpinner size={64} className="relative z-10" />
                </div>

                <div className="space-y-4 max-w-md animate-pulse">
                    <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
                    <p className="text-muted-foreground">{subtitle}</p>

                    <div className="pt-4">
                        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 text-xs font-medium border border-yellow-500/20">
                            Expected delivery: 24-48 hours for deep analysis
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
