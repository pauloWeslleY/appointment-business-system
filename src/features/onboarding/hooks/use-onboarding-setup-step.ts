import { useEstablishmentStaffingModeSelection } from '@/features/establishment/hooks/use-establishment-staffing-mode-selection'
import { establishmentStaffingModeLabel } from '@/features/establishment/types/establishment-staffing-mode.type'

import { OnboardingGuidedStep } from '../types/onboarding-step.type'
import { useOnboarding } from './use-onboarding'
import { useOnboardingCurrentStep } from './use-onboarding-current-step'

export function useOnboardingSetupStep() {
  const { onboarding, isLoadingOnboarding } = useOnboarding()
  const {
    currentOnboardingStep,
    onboardingEstablishmentId,
    skipOnboardingAddress,
    finishOnboardingOpeningHours,
  } = useOnboardingCurrentStep()
  const {
    selectedEstablishmentStaffingMode: selectedOnboardingStaffingMode,
    clearEstablishmentStaffingMode: clearOnboardingStaffingMode,
  } = useEstablishmentStaffingModeSelection()

  const labelSelectedOnboardingStaffingMode = selectedOnboardingStaffingMode
    ? establishmentStaffingModeLabel[selectedOnboardingStaffingMode]
    : 'Selecionar modo de atendimento'

  const onboardingSetupStep =
    currentOnboardingStep ?? OnboardingGuidedStep.ORGANIZATION
  const isOnboardingOrganizationStep =
    onboardingSetupStep === OnboardingGuidedStep.ORGANIZATION
  const isOnboardingActivationStep =
    onboardingSetupStep === OnboardingGuidedStep.ACTIVATE_ORGANIZATION
  const isOnboardingStaffingModeStep =
    onboardingSetupStep === OnboardingGuidedStep.STAFFING_MODE
  const isOnboardingEstablishmentStep =
    onboardingSetupStep === OnboardingGuidedStep.ESTABLISHMENT
  const isOnboardingAddressStep =
    onboardingSetupStep === OnboardingGuidedStep.ADDRESS
  const isOnboardingOpeningHoursStep =
    onboardingSetupStep === OnboardingGuidedStep.OPENING_HOURS
  const isOnboardingFinishStep =
    onboardingSetupStep === OnboardingGuidedStep.FINISH
  const hasOnboardingOpeningHours =
    onboarding?.steps.openingHoursCompleted ?? false
  const skipOnboardingOpeningHours = hasOnboardingOpeningHours
    ? undefined
    : finishOnboardingOpeningHours

  return {
    onboardingSetupStep,
    onboardingEstablishmentId,
    isLoadingOnboarding,
    isOnboardingOrganizationStep,
    isOnboardingActivationStep,
    isOnboardingStaffingModeStep,
    isOnboardingEstablishmentStep,
    isOnboardingAddressStep,
    isOnboardingOpeningHoursStep,
    isOnboardingFinishStep,
    hasOnboardingOpeningHours,
    labelSelectedOnboardingStaffingMode,
    clearOnboardingStaffingMode,
    skipOnboardingAddress,
    skipOnboardingOpeningHours,
    finishOnboardingOpeningHours,
  }
}
