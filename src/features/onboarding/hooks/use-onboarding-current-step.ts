import { useQuery } from '@tanstack/react-query'

import { establishmentByIdQueryOptions } from '@/features/establishment/queries/establishment.query-options'

import {
  ONBOARDING_GUIDED_STEPS,
  type OnboardingGuidedStepType,
} from '../types/onboarding-step.type'
import { useOnboarding } from './use-onboarding'

function isOnboardingGuidedStep(
  step: string | null | undefined,
): step is OnboardingGuidedStepType {
  return ONBOARDING_GUIDED_STEPS.some((guidedStep) => guidedStep === step)
}

function findOnboardingStepIndex(step: string | null | undefined) {
  if (!isOnboardingGuidedStep(step)) {
    return ONBOARDING_GUIDED_STEPS.length
  }

  return ONBOARDING_GUIDED_STEPS.indexOf(step)
}

export function useOnboardingCurrentStep() {
  const { onboarding } = useOnboarding()
  const { data: onboardingEstablishment } = useQuery(
    establishmentByIdQueryOptions(onboarding?.establishmentId ?? ''),
  )

  const onboardingEstablishmentSlug = onboardingEstablishment?.slug
  const currentOnboardingStep = isOnboardingGuidedStep(onboarding?.nextStep)
    ? onboarding.nextStep
    : null
  const currentOnboardingStepIndex = findOnboardingStepIndex(
    onboarding?.nextStep,
  )

  return {
    currentOnboardingStep,
    currentOnboardingStepIndex,
    onboardingEstablishmentSlug,
  }
}
