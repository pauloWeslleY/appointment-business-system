import type z from 'zod'

import type {
  GetOnboardingApiResponseSchema,
  OnboardingStepsProgressSchema,
} from '../schemas/get-onboarding.api.schema'

export type OnboardingStepsProgress = z.infer<
  typeof OnboardingStepsProgressSchema
>

export type GetOnboardingApiResponse = z.infer<
  typeof GetOnboardingApiResponseSchema
>

export interface OnboardingQueryScope {
  userId?: string
  organizationId?: string | null
}
