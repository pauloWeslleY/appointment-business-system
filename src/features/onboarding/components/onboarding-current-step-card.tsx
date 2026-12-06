import { Button, Card, Flex, Text } from '@chakra-ui/react'

import { cardSectionCss } from '@/theme/styles/global-styles'

import { useOnboardingCompletion } from '../hooks/use-onboarding-completion'
import { useOnboardingCurrentStep } from '../hooks/use-onboarding-current-step'
import {
  OnboardingStep,
  onboardingStepDescription,
  onboardingStepTitle,
} from '../types/onboarding-step.type'
import OnboardingStaffingModeOptions from './onboarding-staffing-mode-options'
import OnboardingStepNavigationButton from './onboarding-step-navigation-button'

const OnboardingCurrentStepCard = () => {
  const { currentOnboardingStep } = useOnboardingCurrentStep()
  const {
    canCompleteOnboarding,
    isFinishStep,
    isPendingCompleteOnboarding,
    confirmCompleteOnboarding,
  } = useOnboardingCompletion()

  if (!currentOnboardingStep) {
    return null
  }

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
              onClick={confirmCompleteOnboarding}
            >
              {isFinishStep ? 'Concluir configuração' : 'Pular e concluir'}
            </Button>
          )}

          <OnboardingStepNavigationButton />
        </Flex>
      </Card.Body>
    </Card.Root>
  )
}

export default OnboardingCurrentStepCard
