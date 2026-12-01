import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'

import { categoryMutationOptions } from '../queries/category.mutation-options'
import { CategoryFormSchema } from '../schemas/category-form.schema'
import type { CategoryListItemApiResponse } from '../types/category-api.type'
import { resolveCategoryColorPalette } from '../types/category-color.type'
import type { CategoryFormData } from '../types/category-form.type'
import { resolveCategoryDescriptionRequest } from '../utils/resolve-category-description-request'
import { useCategoryContext } from './use-category-context'

export function useFormUpdateCategory(
  category: CategoryListItemApiResponse,
  onDialogUpdateCategoryOpenChange: (open: boolean) => void,
) {
  const {
    establishment,
    isActiveOrganizationChanged,
    notifyActiveOrganizationChanged,
  } = useCategoryContext()

  const categoryFormDefaultValues = useMemo<CategoryFormData>(
    () => ({
      name: category.name,
      description: category.description ?? '',
      color: resolveCategoryColorPalette(category.color),
    }),
    [category.name, category.description, category.color],
  )

  const {
    control,
    register,
    reset,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(CategoryFormSchema),
    defaultValues: categoryFormDefaultValues,
  })

  useEffect(
    () => reset(categoryFormDefaultValues),
    [categoryFormDefaultValues, reset],
  )

  const updateCategoryMutationOptions = categoryMutationOptions.update()
  const { mutate: updateCategory, isPending: isPendingUpdateCategory } =
    useMutation({
      ...updateCategoryMutationOptions,
      onSuccess: async (...updateCategorySuccessParams) => {
        await updateCategoryMutationOptions.onSuccess?.(
          ...updateCategorySuccessParams,
        )

        toaster.success({ title: 'Categoria atualizada com sucesso' })
        onDialogUpdateCategoryOpenChange(false)
      },
      onError: (updateCategoryError) => {
        toaster.error({
          title: 'Erro ao atualizar a categoria',
          description: updateCategoryError.message,
        })
      },
    })

  const onSubmitUpdateCategory = (categoryFormData: CategoryFormData) => {
    if (isPendingUpdateCategory) {
      return
    }

    if (isActiveOrganizationChanged) {
      notifyActiveOrganizationChanged()

      return
    }

    if (!isDirty) {
      toaster.error({
        title: 'Nenhum dado foi alterado',
        description:
          'Altere o nome, a descrição ou a cor para atualizar a categoria',
      })

      return
    }

    updateCategory({
      establishmentId: establishment.id,
      categoryId: category.id,
      name: categoryFormData.name,
      description: resolveCategoryDescriptionRequest(
        categoryFormData.description,
      ),
      color: categoryFormData.color,
    })
  }

  const changeDialogUpdateCategoryOpen = (open: boolean) => {
    if (!open) {
      reset(categoryFormDefaultValues)
    }

    onDialogUpdateCategoryOpenChange(open)
  }

  return {
    control,
    register,
    errors,
    handleSubmit,
    isPendingUpdateCategory,
    onSubmitUpdateCategory,
    changeDialogUpdateCategoryOpen,
  }
}
