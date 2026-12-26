import type { OnboardingQueryScope } from '../types/get-onboarding.api.type'

export const onboardingQueryKeys = {
  all: ['onboarding'] as const,

  me: (onboardingQueryScope: OnboardingQueryScope) =>
    [
      ...onboardingQueryKeys.all,
      'me',
      {
        userId: onboardingQueryScope.userId ?? null,
        organizationId: onboardingQueryScope.organizationId ?? null,
      },
    ] as const,
} as const
