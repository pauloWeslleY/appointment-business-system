import z from 'zod'

import { CATEGORY_CONSTRAINTS } from '../constants/category-constraints'
import { CategoryColorSchema } from '../types/category-color.type'

export const CategoryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Informe o nome da categoria')
    .max(
      CATEGORY_CONSTRAINTS.NAME_MAX_LENGTH,
      `O nome deve ter no máximo ${CATEGORY_CONSTRAINTS.NAME_MAX_LENGTH} caracteres`,
    ),
  description: z
    .string()
    .trim()
    .max(
      CATEGORY_CONSTRAINTS.DESCRIPTION_MAX_LENGTH,
      `A descrição deve ter no máximo ${CATEGORY_CONSTRAINTS.DESCRIPTION_MAX_LENGTH} caracteres`,
    ),
  color: CategoryColorSchema,
})
