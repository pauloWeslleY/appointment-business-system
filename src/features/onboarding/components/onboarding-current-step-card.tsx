import { Button, Card, Flex, Text } from '@chakra-ui/react'

import { cardSectionCss } from '@/theme/styles/global-styles'

import {
  type OnboardingGuidedStepType,
  OnboardingStep,
  onboardingStepDescription,
  onboardingStepTitle,
} from '../types/onboarding-step.type'
import OnboardingStaffingModeOptions from './onboarding-staffing-mode-options'
import OnboardingStepNavigationButton from './onboarding-step-navigation-button'

interface OnboardingCurrentStepCardProps {
  currentOnboardingStep: OnboardingGuidedStepType
  onboardingEstablishmentSlug?: string
  canCompleteOnboarding: boolean
  isFinishStep: boolean
  isPendingCompleteOnboarding: boolean
  onConfirmCompleteOnboarding: () => void
}

const OnboardingCurrentStepCard = ({
  currentOnboardingStep,
  onboardingEstablishmentSlug,
  canCompleteOnboarding,
  isFinishStep,
  isPendingCompleteOnboarding,
  onConfirmCompleteOnboarding,
}: OnboardingCurrentStepCardProps) => {
  const isStaffingModeStep =
    currentOnboardingStep === OnboardingStep.STAFFING_MODE

  return (
    <Card.Root variant="outline" css={cardSectionCss}>
      <Card.Header gap="1">
        <Card.Title>{onboardingStepTitle[currentOnboardingStep]}</Card.Title>
        <Text textStyle="sm" color="fg.muted">
          {onboardingStepDescription[currentOnboardingStep]}
        </Text>
      </Card.Header>

      <Card.Body gap="4">
        {isStaffingModeStep && <OnboardingStaffingModeOptions />}

        <Flex gap="2" justify="flex-end" flexWrap="wrap">
          {canCompleteOnboarding && (
            <Button
              size="sm"
              rounded="lg"
              colorPalette="brand"
              variant={isFinishStep ? 'solid' : 'outline'}
              loading={isPendingCompleteOnboarding}
              onClick={onConfirmCompleteOnboarding}
            >
              {isFinishStep ? 'Concluir configuração' : 'Pular e concluir'}
            </Button>
          )}

          <OnboardingStepNavigationButton
            currentOnboardingStep={currentOnboardingStep}
            onboardingEstablishmentSlug={onboardingEstablishmentSlug}
          />
        </Flex>
      </Card.Body>
    </Card.Root>
  )
}

export default OnboardingCurrentStepCard
