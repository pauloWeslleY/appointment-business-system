import { For, Steps } from '@chakra-ui/react'

import { useOnboardingCurrentStep } from '../hooks/use-onboarding-current-step'
import {
  ONBOARDING_GUIDED_STEPS,
  onboardingStepTitle,
} from '../types/onboarding-step.type'

const OnboardingStepsProgress = () => {
  const { currentOnboardingStepIndex } = useOnboardingCurrentStep()

  return (
    <Steps.Root
      step={currentOnboardingStepIndex}
      count={ONBOARDING_GUIDED_STEPS.length}
      variant="subtle"
      size="sm"
    >
      <Steps.List flexWrap="wrap" gap="3">
        <For each={ONBOARDING_GUIDED_STEPS}>
          {(onboardingStep, index) => (
            <Steps.Item
              key={onboardingStep}
              index={index}
              title={onboardingStepTitle[onboardingStep]}
              pointerEvents="none"
            >
              <Steps.Indicator
                _current={{
                  bg: { _light: 'sea.300', _dark: 'sea.700' },
                  color: { _light: 'navy.600', _dark: 'navy.900' },
                }}
                _incomplete={{
                  bg: { _light: 'slate.400/30', _dark: 'slate.900' },
                  color: { _light: 'gray.800', _dark: 'navy.200' },
                }}
              />
              <Steps.Title>{onboardingStepTitle[onboardingStep]}</Steps.Title>
              <Steps.Separator
                bg={{ _light: 'slate.200', _dark: 'slate.900' }}
              />
            </Steps.Item>
          )}
        </For>
      </Steps.List>
    </Steps.Root>
  )
}

export default OnboardingStepsProgress
