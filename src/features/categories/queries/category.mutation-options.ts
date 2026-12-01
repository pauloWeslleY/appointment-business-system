import { mutationOptions } from '@tanstack/react-query'

import { serviceEstablishmentQueryKeys } from '@/features/service-establishment/queries/service-establishment.query-key'

import {
  changeCategoryStatusService,
  changeCategoryVisibilityService,
  createCategoryService,
  updateCategoryService,
} from '../services/category.service'
import { categoryQueryKeys } from './category.query-key'

export const categoryMutationOptions = {
  create: () =>
    mutationOptions({
      mutationKey: [...categoryQueryKeys.all, 'create'],
      mutationFn: createCategoryService,
      onSuccess: async (_data, _variables, _result, context) => {
        await context.client.invalidateQueries({
          queryKey: categoryQueryKeys.all,
        })
      },
    }),
  update: () =>
    mutationOptions({
      mutationKey: [...categoryQueryKeys.all, 'update'],
      mutationFn: updateCategoryService,
      onSuccess: async (_data, _variables, _result, context) => {
        await Promise.all([
          context.client.invalidateQueries({
            queryKey: categoryQueryKeys.all,
          }),
          context.client.invalidateQueries({
            queryKey: serviceEstablishmentQueryKeys.all,
          }),
        ])
      },
    }),
  status: () =>
    mutationOptions({
      mutationKey: [...categoryQueryKeys.all, 'status'],
      mutationFn: changeCategoryStatusService,
      onSuccess: async (_data, _variables, _result, context) => {
        await Promise.all([
          context.client.invalidateQueries({
            queryKey: categoryQueryKeys.all,
          }),
          context.client.invalidateQueries({
            queryKey: serviceEstablishmentQueryKeys.all,
          }),
        ])
      },
    }),
  visibility: () =>
    mutationOptions({
      mutationKey: [...categoryQueryKeys.all, 'visibility'],
      mutationFn: changeCategoryVisibilityService,
      onSuccess: async (_data, _variables, _result, context) => {
        await context.client.invalidateQueries({
          queryKey: categoryQueryKeys.all,
        })
      },
    }),
}
