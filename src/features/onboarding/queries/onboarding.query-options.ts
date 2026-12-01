import { queryOptions, skipToken } from '@tanstack/react-query'

import { getOnboardingService } from '../services/onboarding.service'
import type { OnboardingQueryScope } from '../types/get-onboarding.api.type'
import { onboardingQueryKeys } from './onboarding.query-key'

const ONBOARDING_PROGRESS_STALE_TIME = 0

export function onboardingQueryOptions(
  onboardingQueryScope: OnboardingQueryScope,
) {
  const canFetchOnboarding = Boolean(onboardingQueryScope.userId)

  return queryOptions({
    queryKey: onboardingQueryKeys.me(onboardingQueryScope),
    queryFn: canFetchOnboarding
      ? ({ signal }) => getOnboardingService(signal)
      : skipToken,
    staleTime: ONBOARDING_PROGRESS_STALE_TIME,
  })
}
