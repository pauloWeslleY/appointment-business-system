import { Stack, Textarea } from '@chakra-ui/react'
import {
  type Control,
  Controller,
  type FieldErrors,
  type UseFormRegister,
} from 'react-hook-form'

import InputField from '@/components/input-field'
import { Field } from '@/components/ui/field'
import { inputFieldCss } from '@/theme/styles/global-styles'

import { CATEGORY_CONSTRAINTS } from '../constants/category-constraints'
import type { CategoryFormData } from '../types/category-form.type'
import CategoryColorField from './category-color-field'

interface CategoryFormFieldsProps {
  control: Control<CategoryFormData>
  register: UseFormRegister<CategoryFormData>
  errors: FieldErrors<CategoryFormData>
}

const CategoryFormFields = ({
  control,
  register,
  errors,
}: CategoryFormFieldsProps) => {
  return (
    <Stack gap="4">
      <Field
        required
        label="Nome"
        invalid={Boolean(errors.name)}
        errorText={errors.name?.message}
      >
        <InputField
          {...register('name')}
          placeholder="Ex.: Cabelo"
          maxLength={CATEGORY_CONSTRAINTS.NAME_MAX_LENGTH}
        />
      </Field>

      <Field
        label="Descrição"
        optionalText=" (opcional)"
        helperText="Ajuda o cliente a entender o que encontra nesta categoria."
        invalid={Boolean(errors.description)}
        errorText={errors.description?.message}
      >
        <Textarea
          {...register('description')}
          variant="subtle"
          size="sm"
          rows={4}
          placeholder="Ex.: Cortes, escovas e tratamentos capilares"
          maxLength={CATEGORY_CONSTRAINTS.DESCRIPTION_MAX_LENGTH}
          {...inputFieldCss}
        />
      </Field>

      <Controller
        name="color"
        control={control}
        render={({ field }) => (
          <Field
            label="Cor"
            helperText="Identifica a categoria nos cards e na lista de serviços."
            invalid={Boolean(errors.color)}
            errorText={errors.color?.message}
          >
            <CategoryColorField
              selectedCategoryColor={field.value}
              onChangeCategoryColor={field.onChange}
              onBlurCategoryColor={field.onBlur}
            />
          </Field>
        )}
      />
    </Stack>
  )
}

export default CategoryFormFields
