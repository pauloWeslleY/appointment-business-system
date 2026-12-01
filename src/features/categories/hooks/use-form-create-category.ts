import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'

import { categoryMutationOptions } from '../queries/category.mutation-options'
import { CategoryFormSchema } from '../schemas/category-form.schema'
import { DEFAULT_CATEGORY_COLOR } from '../types/category-color.type'
import type { CategoryFormData } from '../types/category-form.type'
import { resolveCategoryDescriptionRequest } from '../utils/resolve-category-description-request'
import { useCategoryContext } from './use-category-context'

export function useFormCreateCategory(
  onDialogCreateCategoryOpenChange: (open: boolean) => void,
) {
  const {
    establishment,
    isActiveOrganizationChanged,
    notifyActiveOrganizationChanged,
  } = useCategoryContext()

  const {
    control,
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(CategoryFormSchema),
    defaultValues: {
      name: '',
      description: '',
      color: DEFAULT_CATEGORY_COLOR,
    },
  })

  const createCategoryMutationOptions = categoryMutationOptions.create()
  const { mutate: createCategory, isPending: isPendingCreateCategory } =
    useMutation({
      ...createCategoryMutationOptions,
      onSuccess: async (...createCategorySuccessParams) => {
        await createCategoryMutationOptions.onSuccess?.(
          ...createCategorySuccessParams,
        )

        toaster.success({ title: 'Categoria criada com sucesso' })
        reset()
        onDialogCreateCategoryOpenChange(false)
      },
      onError: (createCategoryError) => {
        toaster.error({
          title: 'Erro ao criar a categoria',
          description: createCategoryError.message,
        })
      },
    })

  const onSubmitCreateCategory = (categoryFormData: CategoryFormData) => {
    if (isPendingCreateCategory) {
      return
    }

    if (isActiveOrganizationChanged) {
      notifyActiveOrganizationChanged()

      return
    }

    createCategory({
      establishmentId: establishment.id,
      name: categoryFormData.name,
      description: resolveCategoryDescriptionRequest(
        categoryFormData.description,
      ),
      color: categoryFormData.color,
    })
  }

  const changeDialogCreateCategoryOpen = (open: boolean) => {
    if (!open) {
      reset()
    }

    onDialogCreateCategoryOpenChange(open)
  }

  return {
    control,
    register,
    errors,
    handleSubmit,
    isPendingCreateCategory,
    onSubmitCreateCategory,
    changeDialogCreateCategoryOpen,
  }
}
