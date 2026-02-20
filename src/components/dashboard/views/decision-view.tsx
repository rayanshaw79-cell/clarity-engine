import { DecisionMatrix } from '@/components/dashboard/decision-matrix';
import { ContainerView } from './container-view';

interface DecisionViewProps {
    decision: any;
    decisionId: string;
}

export function DecisionView({ decision, decisionId }: DecisionViewProps) {
    return (
        <ContainerView
            currentStep={2}
            maxWidth="max-w-6xl"
        >
            <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold">Strategic Options</h2>
                <p className="text-muted-foreground">Select the path that maximizes your leverage.</p>
            </div>
            <DecisionMatrix decision={decision} decisionId={decisionId} />
        </ContainerView>
    );
}
