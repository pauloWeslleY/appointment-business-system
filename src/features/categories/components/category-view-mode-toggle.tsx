import { For, HStack, Icon, SegmentGroup } from '@chakra-ui/react'
import { LayoutGrid, Table } from 'lucide-react'

import {
  CategoryViewMode,
  CategoryViewModeSchema,
  type CategoryViewModeType,
} from '../types/category-view-mode.type'

interface CategoryViewModeToggleProps {
  categoryViewMode: CategoryViewModeType
  onCategoryViewModeChange: (selectedViewMode: CategoryViewModeType) => void
}

const CategoryViewModeToggle = ({
  categoryViewMode,
  onCategoryViewModeChange,
}: CategoryViewModeToggleProps) => {
  const selectCategoryViewMode = (selectedValue: string | null) => {
    const categoryViewModeValidation =
      CategoryViewModeSchema.safeParse(selectedValue)

    if (!categoryViewModeValidation.success) {
      return
    }

    onCategoryViewModeChange(categoryViewModeValidation.data)
  }

  return (
    <SegmentGroup.Root
      size="sm"
      colorPalette="brand"
      rounded="lg"
      bg="app.surface"
      borderWidth="1px"
      borderColor="app.border"
      shadow="xs"
      aria-label="Modo de visualização das categorias"
      value={categoryViewMode}
      onValueChange={({ value }) => selectCategoryViewMode(value)}
    >
      <SegmentGroup.Indicator bg="brand.solid" rounded="md" shadow="shape" />

      <For
        each={[
          {
            viewMode: CategoryViewMode.CARD,
            label: 'Cards',
            icon: LayoutGrid,
          },
          {
            viewMode: CategoryViewMode.TABLE,
            label: 'Tabela',
            icon: Table,
          },
        ]}
      >
        {(viewModeOption) => (
          <SegmentGroup.Item
            key={viewModeOption.viewMode}
            value={viewModeOption.viewMode}
            rounded="md"
            fontWeight="medium"
            color="app.fgMuted"
            cursor="pointer"
            _checked={{ color: 'brand.contrast' }}
          >
            <SegmentGroup.ItemText>
              <HStack gap="1.5">
                <Icon as={viewModeOption.icon} boxSize="3.5" />
                {viewModeOption.label}
              </HStack>
            </SegmentGroup.ItemText>
            <SegmentGroup.ItemHiddenInput />
          </SegmentGroup.Item>
        )}
      </For>
    </SegmentGroup.Root>
  )
}

export default CategoryViewModeToggle
