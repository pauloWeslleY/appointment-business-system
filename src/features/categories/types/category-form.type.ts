import type z from 'zod'

import type { CategoryFormSchema } from '../schemas/category-form.schema'

export type CategoryFormData = z.infer<typeof CategoryFormSchema>
