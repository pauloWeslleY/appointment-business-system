export function resolveCategoryDescriptionRequest(categoryDescription: string) {
  const trimmedCategoryDescription = categoryDescription.trim()

  if (trimmedCategoryDescription.length === 0) {
    return null
  }

  return trimmedCategoryDescription
}
