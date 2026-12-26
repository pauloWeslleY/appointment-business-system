import { useQuery } from '@tanstack/react-query'
import { parseAsBoolean, useQueryStates } from 'nuqs'

import { useEstablishmentStaffingModeSelection } from '@/features/establishment/hooks/use-establishment-staffing-mode-selection'
import { establishmentByIdQueryOptions } from '@/features/establishment/queries/establishment.query-options'

import {
  ONBOARDING_GUIDED_STEPS,
  OnboardingGuidedStep,
  type OnboardingGuidedStepType,
  OnboardingStep,
} from '../types/onboarding-step.type'
import { useOnboarding } from './use-onboarding'

interface OnboardingCurrentStepProgress {
  hasSelectedOnboardingStaffingMode: boolean
  isOnboardingAddressSkipped: boolean
  isOnboardingOpeningHoursFinished: boolean
}

function isOnboardingGuidedStep(
  step: string | null | undefined,
): step is OnboardingGuidedStepType {
  return ONBOARDING_GUIDED_STEPS.some((guidedStep) => guidedStep === step)
}

function resolveOnboardingCurrentStep(
  nextStep: string | null | undefined,
  {
    hasSelectedOnboardingStaffingMode,
    isOnboardingAddressSkipped,
    isOnboardingOpeningHoursFinished,
  }: OnboardingCurrentStepProgress,
): OnboardingGuidedStepType | null {
  if (!isOnboardingGuidedStep(nextStep)) {
    return null
  }

  const isSelectedStaffingModeStep =
    nextStep === OnboardingStep.STAFFING_MODE &&
    hasSelectedOnboardingStaffingMode

  if (isSelectedStaffingModeStep) {
    return OnboardingGuidedStep.ESTABLISHMENT
  }

  const isUnfinishedOpeningHoursStep =
    nextStep === OnboardingStep.FINISH && !isOnboardingOpeningHoursFinished

  if (isUnfinishedOpeningHoursStep) {
    return OnboardingStep.OPENING_HOURS
  }

  const isSkippedAddressStep =
    nextStep === OnboardingStep.ADDRESS && isOnboardingAddressSkipped
  const resolvedOnboardingStep = isSkippedAddressStep
    ? OnboardingStep.OPENING_HOURS
    : nextStep
  const isFinishedOpeningHoursStep =
    resolvedOnboardingStep === OnboardingStep.OPENING_HOURS &&
    isOnboardingOpeningHoursFinished

  if (isFinishedOpeningHoursStep) {
    return OnboardingStep.FINISH
  }

  return resolvedOnboardingStep
}

export function useOnboardingCurrentStep() {
  const { onboarding } = useOnboarding()
  const [onboardingSkippedSteps, setOnboardingSkippedSteps] = useQueryStates(
    {
      address_skipped: parseAsBoolean.withDefault(false),
      opening_hours_finished: parseAsBoolean.withDefault(false),
    },
    { shallow: true },
  )
  const {
    hasSelectedEstablishmentStaffingMode: hasSelectedOnboardingStaffingMode,
  } = useEstablishmentStaffingModeSelection()
  const onboardingEstablishmentId = onboarding?.establishmentId ?? undefined
  const { data: onboardingEstablishment } = useQuery(
    establishmentByIdQueryOptions(onboardingEstablishmentId ?? ''),
  )

  const onboardingEstablishmentSlug = onboardingEstablishment?.slug
  const currentOnboardingStep = resolveOnboardingCurrentStep(
    onboarding?.nextStep,
    {
      hasSelectedOnboardingStaffingMode,
      isOnboardingAddressSkipped: onboardingSkippedSteps.address_skipped,
      isOnboardingOpeningHoursFinished:
        onboardingSkippedSteps.opening_hours_finished,
    },
  )
  const currentOnboardingStepIndex = currentOnboardingStep
    ? ONBOARDING_GUIDED_STEPS.indexOf(currentOnboardingStep)
    : ONBOARDING_GUIDED_STEPS.length

  const skipOnboardingAddress = () => {
    void setOnboardingSkippedSteps({ address_skipped: true })
  }

  const finishOnboardingOpeningHours = () => {
    void setOnboardingSkippedSteps({ opening_hours_finished: true })
  }

  return {
    currentOnboardingStep,
    currentOnboardingStepIndex,
    onboardingEstablishmentId,
    onboardingEstablishmentSlug,
    skipOnboardingAddress,
    finishOnboardingOpeningHours,
  }
}
