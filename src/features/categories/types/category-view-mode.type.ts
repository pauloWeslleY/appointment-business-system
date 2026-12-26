import { z } from 'zod'

export const CategoryViewMode = {
  CARD: 'card',
  TABLE: 'table',
} as const

export const CategoryViewModeSchema = z.enum(CategoryViewMode)

export type CategoryViewModeType = z.infer<typeof CategoryViewModeSchema>
