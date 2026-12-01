import z from 'zod'

export const CategoryColor = {
  GRAY: 'gray',
  RED: 'red',
  ORANGE: 'orange',
  YELLOW: 'yellow',
  GREEN: 'green',
  TEAL: 'teal',
  BLUE: 'blue',
  CYAN: 'cyan',
  PURPLE: 'purple',
  PINK: 'pink',
} as const

export const CATEGORY_COLORS = Object.values(CategoryColor)

export const CategoryColorSchema = z.enum(CategoryColor)

export type CategoryColorValue = z.infer<typeof CategoryColorSchema>

export const DEFAULT_CATEGORY_COLOR: CategoryColorValue = CategoryColor.TEAL

export const categoryColorLabel: Record<CategoryColorValue, string> = {
  [CategoryColor.GRAY]: 'Cinza',
  [CategoryColor.RED]: 'Vermelho',
  [CategoryColor.ORANGE]: 'Laranja',
  [CategoryColor.YELLOW]: 'Amarelo',
  [CategoryColor.GREEN]: 'Verde',
  [CategoryColor.TEAL]: 'Verde-água',
  [CategoryColor.BLUE]: 'Azul',
  [CategoryColor.CYAN]: 'Ciano',
  [CategoryColor.PURPLE]: 'Roxo',
  [CategoryColor.PINK]: 'Rosa',
}

export function resolveCategoryColorPalette(
  categoryColor: CategoryColorValue | null,
): CategoryColorValue {
  return categoryColor ?? DEFAULT_CATEGORY_COLOR
}
