import { Box, For, HStack, RadioGroup } from '@chakra-ui/react'

import {
  CATEGORY_COLORS,
  categoryColorLabel,
  CategoryColorSchema,
  type CategoryColorValue,
} from '../types/category-color.type'

interface CategoryColorFieldProps {
  selectedCategoryColor: CategoryColorValue
  onChangeCategoryColor: (selectedCategoryColor: CategoryColorValue) => void
  onBlurCategoryColor: () => void
}

const CategoryColorField = ({
  selectedCategoryColor,
  onChangeCategoryColor,
  onBlurCategoryColor,
}: CategoryColorFieldProps) => {
  const selectCategoryColor = (selectedValue: string | null) => {
    const categoryColorValidation = CategoryColorSchema.safeParse(selectedValue)

    if (!categoryColorValidation.success) {
      return
    }

    onChangeCategoryColor(categoryColorValidation.data)
  }

  return (
    <RadioGroup.Root
      value={selectedCategoryColor}
      onValueChange={({ value }) => selectCategoryColor(value)}
      aria-label="Cor da categoria"
    >
      <HStack gap="2.5" flexWrap="wrap">
        <For each={CATEGORY_COLORS}>
          {(categoryColor) => (
            <RadioGroup.Item
              key={categoryColor}
              value={categoryColor}
              cursor="pointer"
              title={categoryColorLabel[categoryColor]}
            >
              <RadioGroup.ItemHiddenInput
                aria-label={categoryColorLabel[categoryColor]}
                onBlur={onBlurCategoryColor}
              />
              <Box
                boxSize="8"
                rounded="full"
                bg={`${categoryColor}.solid`}
                outlineWidth="2px"
                outlineStyle="solid"
                outlineOffset="2px"
                outlineColor={
                  selectedCategoryColor === categoryColor
                    ? `${categoryColor}.solid`
                    : 'transparent'
                }
                transition="outline-color 0.2s"
              />
            </RadioGroup.Item>
          )}
        </For>
      </HStack>
    </RadioGroup.Root>
  )
}

export default CategoryColorField
