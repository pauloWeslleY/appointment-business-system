import { mutationOptions } from '@tanstack/react-query'

import {
  createTaxInformationService,
  updateTaxInformationService,
} from '../services/tax-information.service'
import type { LegalEntityListItemApiResponseType } from '../types/tax-information-api-response.type'
import { taxInformationQueryKeys } from './tax-information.query-key'

export const taxInformationMutationOptions = {
  create: () => {
    return mutationOptions({
      mutationKey: ['create-tax-information'],
      mutationFn: createTaxInformationService,
      onSuccess: (createdTaxInformation, _variables, _result, context) => {
        context.client.invalidateQueries({
          queryKey: taxInformationQueryKeys.lists(
            createdTaxInformation.legalEntity.organizationId,
          ),
        })
      },
    })
  },

  update: () => {
    return mutationOptions({
      mutationKey: ['update-tax-information'],
      mutationFn: updateTaxInformationService,
      onSuccess: async (updatedLegalEntity, variables, _result, context) => {
        context.client.setQueryData<LegalEntityListItemApiResponseType>(
          taxInformationQueryKeys.summary(updatedLegalEntity.legalEntity.id),
          () => updatedLegalEntity.legalEntity,
        )

        await Promise.all([
          context.client.invalidateQueries({
            queryKey: taxInformationQueryKeys.document(variables.legalEntityId),
          }),
          context.client.invalidateQueries({
            queryKey: taxInformationQueryKeys.lists(
              updatedLegalEntity.legalEntity.organizationId,
            ),
          }),
        ])
      },
    })
  },
}
