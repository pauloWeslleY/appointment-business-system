import type {
  CategoriesListFilters,
  CategoriesQueryScope,
} from '../types/category-api.type'

export const categoryQueryKeys = {
  all: ['categories'] as const,

  scope: (categoriesScope: CategoriesQueryScope) =>
    [
      ...categoryQueryKeys.all,
      {
        userId: categoriesScope.userId ?? null,
        organizationId: categoriesScope.organizationId ?? null,
        establishmentId: categoriesScope.establishmentId,
      },
    ] as const,

  list: (
    categoriesScope: CategoriesQueryScope,
    categoriesListFilters: CategoriesListFilters,
  ) =>
    [
      ...categoryQueryKeys.scope(categoriesScope),
      'list',
      categoriesListFilters,
    ] as const,

  options: (categoriesScope: CategoriesQueryScope) =>
    [...categoryQueryKeys.scope(categoriesScope), 'options'] as const,

  activeOptions: (categoriesScope: CategoriesQueryScope) =>
    [...categoryQueryKeys.scope(categoriesScope), 'active-options'] as const,

  details: (categoriesScope: CategoriesQueryScope, categoryId: string | null) =>
    [
      ...categoryQueryKeys.scope(categoriesScope),
      'details',
      categoryId,
    ] as const,

  serviceCount: (categoriesScope: CategoriesQueryScope, categoryId: string) =>
    [
      ...categoryQueryKeys.scope(categoriesScope),
      'service-count',
      categoryId,
    ] as const,
}
