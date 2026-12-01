import { mutationOptions } from '@tanstack/react-query'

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
}
