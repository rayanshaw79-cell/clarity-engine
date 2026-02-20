import { IdentityForm } from '@/components/dashboard/identity-form';
import { ContainerView } from './container-view';

export function IdentityView() {
    return (
        <ContainerView
            currentStep={0}
            title="Career Clarity Engine"
            description="Begin your analysis to extract your professional DNA."
            maxWidth="max-w-3xl"
        >
            <IdentityForm />
        </ContainerView>
    );
}
