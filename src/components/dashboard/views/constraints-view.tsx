import { DecisionForm } from '@/components/dashboard/decision-form';
import { ContainerView } from './container-view';

interface ConstraintsViewProps {
    identity: any; // We can improve typing later
    identityId: string;
}

export function ConstraintsView({ identity, identityId }: ConstraintsViewProps) {
    return (
        <ContainerView
            currentStep={1}
            maxWidth="max-w-4xl"
        >
            <div className="mb-6">
                <h2 className="text-xl font-semibold">Define Your Constraints</h2>
                <p className="text-muted-foreground">Select the boundaries for your career path.</p>
            </div>
            <DecisionForm identity={identity} identityId={identityId} />
        </ContainerView>
    );
}
