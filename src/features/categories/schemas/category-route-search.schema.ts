import { z } from 'zod'

import { CategoryStatusFilterSchema } from '../types/category-status.type'
import { CategoryViewModeSchema } from '../types/category-view-mode.type'

export const CategoryRouteSearchSchema = z.object({
  q: z.string().max(200).optional(),
  status: CategoryStatusFilterSchema.optional().catch(undefined),
  view: CategoryViewModeSchema.optional().catch(undefined),
})
