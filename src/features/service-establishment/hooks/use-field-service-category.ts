import { createListCollection } from '@chakra-ui/react'
import { useQuery } from '@tanstack/react-query'
import { getRouteApi } from '@tanstack/react-router'
import { useMemo } from 'react'
import { useController, useFormContext } from 'react-hook-form'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import {
  activeCategoryOptionsQueryOptions,
  categoryDetailsQueryOptions,
} from '@/features/categories/queries/category.query-options'
import { resolveCategoryColorPalette } from '@/features/categories/types/category-color.type'
import { CategoryStatus } from '@/features/categories/types/category-status.type'

import type {
  ServiceEstablishmentFormData,
  ServiceEstablishmentFormInput,
} from '../types/form-service-establishment.type'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useFieldServiceCategory() {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const { data: session } = useAppSession()
  const {
    control,
    formState: { defaultValues, errors },
  } = useFormContext<
    ServiceEstablishmentFormInput,
    unknown,
    ServiceEstablishmentFormData
  >()

  const { field: fieldServiceCategory } = useController({
    name: 'categoryId',
    control,
  })

  const serviceCategoriesScope = {
    userId: session?.user.id,
    organizationId: session?.session.activeOrganizationId,
    establishmentId: establishment.id,
  }

  const {
    data: activeServiceCategories,
    isLoading: isLoadingActiveServiceCategories,
  } = useQuery(activeCategoryOptionsQueryOptions(serviceCategoriesScope))

  const { data: savedServiceCategory } = useQuery(
    categoryDetailsQueryOptions(
      serviceCategoriesScope,
      defaultValues?.categoryId || null,
    ),
  )

  const isSavedServiceCategoryInactive =
    savedServiceCategory?.status === CategoryStatus.INACTIVE

  const serviceCategoryCollection = useMemo(() => {
    const activeServiceCategoryItems = (activeServiceCategories ?? []).map(
      (activeServiceCategory) => ({
        label: activeServiceCategory.name,
        value: activeServiceCategory.id,
        colorPalette: resolveCategoryColorPalette(activeServiceCategory.color),
        disabled: false,
      }),
    )

    const orderListCategories = [...activeServiceCategoryItems].sort((a, b) =>
      a.label.localeCompare(b.label),
    )

    if (!savedServiceCategory || !isSavedServiceCategoryInactive) {
      return createListCollection({ items: orderListCategories })
    }

    const inactiveSavedServiceCategoryItem = {
      label: `${savedServiceCategory.name} (inativa)`,
      value: savedServiceCategory.id,
      colorPalette: resolveCategoryColorPalette(savedServiceCategory.color),
      disabled: true,
    }

    return createListCollection({
      items: [...orderListCategories, inactiveSavedServiceCategoryItem],
    })
  }, [
    activeServiceCategories,
    savedServiceCategory,
    isSavedServiceCategoryInactive,
  ])

  const selectedServiceCategoryIds = fieldServiceCategory.value
    ? [fieldServiceCategory.value]
    : []

  const changeServiceCategory = (selectedCategoryIds: string[]) => {
    const selectedCategoryId = selectedCategoryIds[0]
    fieldServiceCategory.onChange(selectedCategoryId ?? '')
  }

  return {
    serviceCategoryError: errors.categoryId,
    serviceCategoryCollection,
    selectedServiceCategoryIds,
    isLoadingActiveServiceCategories,
    isSavedServiceCategoryInactive,
    fieldServiceCategory,
    changeServiceCategory,
  }
}
