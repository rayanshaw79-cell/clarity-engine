import { AnalyzingView } from './analyzing-view';

export function DecisionGenerationView() {
    return (
        <AnalyzingView
            currentStep={2}
            title="Solving for dominant constraints..."
            subtitle="Generating high-leverage strategic options."
        />
    );
}
