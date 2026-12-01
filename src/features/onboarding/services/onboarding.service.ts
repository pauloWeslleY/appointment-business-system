import { z } from 'zod'

import { BadRequestError } from '@/shared/errors'
import { httpDependencies } from '@/shared/factory/http-dependencies'
import { HttpMethod } from '@/shared/protocols'

import { GetOnboardingApiResponseSchema } from '../schemas/get-onboarding.api.schema'
import type { GetOnboardingApiResponse } from '../types/get-onboarding.api.type'

export async function getOnboardingService(
  signal?: AbortSignal,
): Promise<GetOnboardingApiResponse> {
  const { api, validate } = httpDependencies<GetOnboardingApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: '/me/onboarding',
    signal,
  })

  const validatedResponse = GetOnboardingApiResponseSchema.safeParse(
    validate.errors(response),
  )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}

export async function completeOnboardingService(): Promise<void> {
  const { api, validate } = httpDependencies<void>()
  const response = await api.request({
    method: HttpMethod.POST,
    url: '/me/onboarding/complete',
  })

  return validate.errors(response)
}
