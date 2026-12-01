import { Button } from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'

import {
  type OnboardingGuidedStepType,
  OnboardingStep,
} from '../types/onboarding-step.type'

interface OnboardingStepNavigationButtonProps {
  currentOnboardingStep: OnboardingGuidedStepType
  onboardingEstablishmentSlug?: string
}

const OnboardingStepNavigationButton = ({
  currentOnboardingStep,
  onboardingEstablishmentSlug,
}: OnboardingStepNavigationButtonProps) => {
  const isOrganizationStep =
    currentOnboardingStep === OnboardingStep.ORGANIZATION ||
    currentOnboardingStep === OnboardingStep.ACTIVATE_ORGANIZATION

  if (isOrganizationStep) {
    return (
      <Button asChild size="sm" rounded="lg" colorPalette="brand">
        <Link to="/organization-profile">Configurar perfil empresarial</Link>
      </Button>
    )
  }

  if (!onboardingEstablishmentSlug) {
    return null
  }

  if (currentOnboardingStep === OnboardingStep.ADDRESS) {
    return (
      <Button asChild size="sm" rounded="lg" colorPalette="brand">
        <Link
          to="/dashboard/$slug/address"
          params={{ slug: onboardingEstablishmentSlug }}
        >
          Cadastrar endereço
        </Link>
      </Button>
    )
  }

  if (currentOnboardingStep === OnboardingStep.OPENING_HOURS) {
    return (
      <Button asChild size="sm" rounded="lg" colorPalette="brand">
        <Link
          to="/dashboard/$slug/opening-hours"
          params={{ slug: onboardingEstablishmentSlug }}
        >
          Definir horários
        </Link>
      </Button>
    )
  }

  return null
}

export default OnboardingStepNavigationButton
