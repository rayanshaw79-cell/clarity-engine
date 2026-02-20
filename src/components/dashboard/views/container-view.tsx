import { ReactNode } from 'react';
import { StepIndicator } from '@/components/dashboard/step-indicator';

interface ContainerViewProps {
    children: ReactNode;
    currentStep: number;
    title?: string;
    description?: string;
    maxWidth?: string;
}

const STEPS = [
    { id: 'identity', label: 'Identity' },
    { id: 'constraints', label: 'Constraints' },
    { id: 'decision', label: 'Strategy' },
    { id: 'workflow', label: 'Execution' },
];

export function ContainerView({
    children,
    currentStep,
    title,
    description,
    maxWidth = "max-w-4xl"
}: ContainerViewProps) {
    return (
        <div className={`container mx-auto py-10 ${maxWidth} animate-in fade-in duration-500 slides-in-from-bottom-4`}>
            {/* Step Indicator */}
            <div className="mb-8">
                <StepIndicator currentStep={currentStep} steps={STEPS} />
            </div>

            {/* Header */}
            {(title || description) && (
                <div className="text-center mb-10 space-y-2">
                    {title && <h1 className="text-3xl font-bold tracking-tight">{title}</h1>}
                    {description && <p className="text-muted-foreground">{description}</p>}
                </div>
            )}

            {/* Content */}
            <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm">
                {children}
            </div>
        </div>
    );
}
