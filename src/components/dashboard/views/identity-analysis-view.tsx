import { AnalyzingView } from './analyzing-view';

export function IdentityAnalysisView() {
    return (
        <AnalyzingView
            currentStep={0}
            title="Extracting professional patterns..."
            subtitle="Deconstructing your resume and behavioral signals."
        />
    );
}
