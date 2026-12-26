import { mutationOptions } from '@tanstack/react-query'

import { cacheSelectedMemberContext } from '@/features/members/queries/member-context-cache'
import { createMeContextService } from '@/features/members/services/member-context.service'

import { completeOnboardingService } from '../services/onboarding.service'
import { onboardingQueryKeys } from './onboarding.query-key'

export const onboardingMutationOptions = {
  complete: () =>
    mutationOptions({
      mutationKey: ['complete-onboarding'],
      mutationFn: completeOnboardingService,
      onSuccess: async (_data, _variables, _result, context) => {
        await context.client.invalidateQueries({
          queryKey: onboardingQueryKeys.all,
        })
      },
    }),

  activateOrganization: () =>
    mutationOptions({
      mutationKey: ['activate-onboarding-organization'],
      mutationFn: createMeContextService,
      onMutate: async (_variables, { client }) => {
        await client.cancelQueries()
      },
      onSuccess: async (data, _variables, _result, { client }) => {
        await cacheSelectedMemberContext(client, data)
      },
      onSettled: async (_data, _error, _variables, _result, { client }) => {
        await client.invalidateQueries({ queryKey: onboardingQueryKeys.all })
      },
    }),
}
