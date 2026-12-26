import { useQuery } from '@tanstack/react-query'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { onboardingQueryOptions } from '../queries/onboarding.query-options'
import { OnboardingStep } from '../types/onboarding-step.type'

export function useOnboarding() {
  const { data: session } = useAppSession()
  const {
    data: onboarding,
    error: onboardingError,
    isLoading: isLoadingOnboarding,
    refetch: refetchOnboarding,
  } = useQuery(
    onboardingQueryOptions({
      userId: session?.user.id,
      organizationId: session?.session.activeOrganizationId,
    }),
  )

  const isOnboardingApplicable = onboarding?.applicable ?? false
  const isOnboardingCompleted =
    onboarding?.nextStep === OnboardingStep.COMPLETED
  const isOnboardingPending = isOnboardingApplicable && !isOnboardingCompleted

  const retryOnboarding = () => {
    void refetchOnboarding()
  }

  return {
    onboarding,
    onboardingError,
    isLoadingOnboarding,
    isOnboardingApplicable,
    isOnboardingCompleted,
    isOnboardingPending,
    retryOnboarding,
  }
}
