import { defineStyle, For, Tabs } from '@chakra-ui/react'

import {
  CATEGORY_STATUS_FILTERS,
  categoryStatusFilterColorPalette,
  categoryStatusFilterLabel,
  CategoryStatusFilterSchema,
  type CategoryStatusFilterValue,
} from '../types/category-status.type'

interface CategoryStatusFilterTabsProps {
  categoryStatusFilter: CategoryStatusFilterValue
  onChangeCategoryStatusFilter: (
    selectedCategoryStatusFilter: CategoryStatusFilterValue,
  ) => void
}

const applyStyleCategoryStatusFilterTab = (color: string) => {
  return defineStyle({
    shadow: 'sm',
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: `${color}.500/40`,
  })
}

const CategoryStatusFilterTabs = ({
  categoryStatusFilter,
  onChangeCategoryStatusFilter,
}: CategoryStatusFilterTabsProps) => {
  const selectCategoryStatusFilter = (selectedValue: string) => {
    const categoryStatusFilterValidation =
      CategoryStatusFilterSchema.safeParse(selectedValue)

    if (!categoryStatusFilterValidation.success) {
      return
    }

    onChangeCategoryStatusFilter(categoryStatusFilterValidation.data)
  }

  return (
    <Tabs.Root
      size="sm"
      variant="subtle"
      colorPalette="secondary"
      fitted
      w={{
        base: '2xs',
        md: 'xs',
      }}
      value={categoryStatusFilter}
      onValueChange={({ value }) => selectCategoryStatusFilter(value)}
    >
      <Tabs.List w="full" gap="1">
        <For each={CATEGORY_STATUS_FILTERS}>
          {(categoryStatusFilterOption) => (
            <Tabs.Trigger
              key={categoryStatusFilterOption}
              value={categoryStatusFilterOption}
              rounded="lg"
              px="2"
              minW="0"
              colorPalette={
                categoryStatusFilterColorPalette[categoryStatusFilterOption]
              }
              _selected={applyStyleCategoryStatusFilterTab(
                categoryStatusFilterColorPalette[categoryStatusFilterOption],
              )}
            >
              {categoryStatusFilterLabel[categoryStatusFilterOption]}
            </Tabs.Trigger>
          )}
        </For>
      </Tabs.List>
    </Tabs.Root>
  )
}

export default CategoryStatusFilterTabs
