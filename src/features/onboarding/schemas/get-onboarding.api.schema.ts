import z from 'zod'

import { OnboardingStepSchema } from '../types/onboarding-step.type'

export const OnboardingStepsProgressSchema = z.strictObject({
  organizationCreated: z.boolean(),
  organizationActive: z.boolean(),
  establishmentCreated: z.boolean(),
  addressCompleted: z.boolean(),
  openingHoursCompleted: z.boolean(),
})

export const GetOnboardingApiResponseSchema = z.strictObject({
  applicable: z.boolean(),
  nextStep: OnboardingStepSchema.nullable(),
  completedAt: z.iso.datetime({ offset: true }).nullable(),
  organizationId: z.string().nullable(),
  establishmentId: z.uuid().nullable(),
  steps: OnboardingStepsProgressSchema,
})
