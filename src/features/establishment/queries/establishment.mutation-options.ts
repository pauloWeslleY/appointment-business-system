import { mutationOptions } from '@tanstack/react-query'

import { memberQueryKey } from '@/features/members/queries/member.query-key'
import { onboardingQueryKeys } from '@/features/onboarding/queries/onboarding.query-key'
import { professionalsQueryKeys } from '@/features/professionals/queries/professionals.query-key'

import {
  createEstablishmentService,
  updateEstablishmentService,
  updateEstablishmentStaffingModeService,
  uploadEstablishmentImage,
} from '../services/establishment.service'
import { saveEstablishmentSettingsService } from '../services/establishment-settings.service'
import { establishmentQueryKeys } from './establishment.query-key'

export const establishmentMutationOptions = {
  create: () =>
    mutationOptions({
      mutationKey: ['create-establishment'],
      mutationFn: createEstablishmentService,
      onSuccess: async (_data, _variables, _result, context) => {
        await Promise.all([
          context.client.invalidateQueries({
            queryKey: establishmentQueryKeys.lists(),
          }),
          context.client.invalidateQueries({
            queryKey: memberQueryKey.context(),
          }),
          context.client.invalidateQueries({
            queryKey: onboardingQueryKeys.all,
          }),
        ])
      },
    }),

  update: () =>
    mutationOptions({
      mutationKey: ['update-establishment'],
      mutationFn: updateEstablishmentService,
      onSuccess: async (_data, _variables, _result, context) => {
        await Promise.all([
          context.client.invalidateQueries({
            queryKey: establishmentQueryKeys.all,
          }),
          context.client.invalidateQueries({
            queryKey: memberQueryKey.context(),
          }),
        ])
      },
    }),

  updateStaffingMode: () =>
    mutationOptions({
      mutationKey: ['update-establishment-staffing-mode'],
      mutationFn: updateEstablishmentStaffingModeService,
      onSuccess: async (_data, _variables, _result, context) => {
        await Promise.all([
          context.client.invalidateQueries({
            queryKey: establishmentQueryKeys.all,
          }),
          context.client.invalidateQueries({
            queryKey: memberQueryKey.context(),
          }),
          context.client.invalidateQueries({
            queryKey: professionalsQueryKeys.all,
          }),
        ])
      },
    }),

  uploadImage: () =>
    mutationOptions({
      mutationKey: ['upload-establishment-image'],
      mutationFn: uploadEstablishmentImage,
      onSuccess: async (_data, _variables, _result, context) => {
        await context.client.invalidateQueries({
          queryKey: establishmentQueryKeys.all,
        })
      },
    }),

  uploadSettings: () =>
    mutationOptions({
      mutationKey: [...establishmentQueryKeys.settings(), 'update'],
      mutationFn: saveEstablishmentSettingsService,
      onSuccess: async (data, variables, _result, context) => {
        context.client.setQueryData(
          establishmentQueryKeys.settingsDetail(variables.scope),
          data,
        )

        await context.client.invalidateQueries({
          queryKey: establishmentQueryKeys.all,
        })
      },
    }),
}
