import {
  Badge,
  Box,
  HStack,
  Icon,
  IconButton,
  Stack,
  Switch,
  Table,
  Text,
} from '@chakra-ui/react'
import { ChevronDownIcon, ChevronRightIcon } from 'lucide-react'

import { tableRowsCss } from '@/theme/styles/global-styles'

import { useCategorySummary } from '../hooks/use-category-summary'
import { useChangeCategoryVisibility } from '../hooks/use-change-category-visibility'
import type { CategoryListItemApiResponse } from '../types/category-api.type'
import MenuActionCategoryTable from './menu-action-category-table'

interface CategoryTableRowProps {
  category: CategoryListItemApiResponse
  categoryDetailsId: string
  isCategoryExpanded: boolean
  onToggleCategoryDetails: (categoryId: string) => void
}

export default function CategoryTableRow({
  category,
  categoryDetailsId,
  isCategoryExpanded,
  onToggleCategoryDetails,
}: CategoryTableRowProps) {
  const {
    categoryColorPalette,
    categoryStatusLabel,
    categoryStatusColorPalette,
    categoryServicesCountLabel,
    categoryDurationRangeLabel,
    categoryPriceRangeLabel,
  } = useCategorySummary(category)
  const { submitCategoryVisibility, isPendingChangeCategoryVisibility } =
    useChangeCategoryVisibility(category)

  return (
    <Table.Row {...tableRowsCss}>
      <Table.Cell>
        <IconButton
          size="xs"
          variant="ghost"
          rounded="lg"
          aria-expanded={isCategoryExpanded}
          aria-controls={categoryDetailsId}
          aria-label={`${isCategoryExpanded ? 'Ocultar' : 'Exibir'} detalhes de ${category.name}`}
          onClick={() => onToggleCategoryDetails(category.id)}
        >
          <Icon as={isCategoryExpanded ? ChevronDownIcon : ChevronRightIcon} />
        </IconButton>
      </Table.Cell>

      <Table.Cell>
        <Stack gap="0" minW="0">
          <HStack gap="2" minW="0">
            <Box
              boxSize="2.5"
              flexShrink="0"
              rounded="full"
              bg={`${categoryColorPalette}.solid`}
            />
            <Text fontWeight="medium" lineClamp={1}>
              {category.name}
            </Text>
          </HStack>
          <Text
            fontSize="xs"
            color={{ _light: 'gray.600', _dark: 'gray.400' }}
            lineClamp={1}
          >
            {category.description ?? 'Sem descrição cadastrada.'}
          </Text>
        </Stack>
      </Table.Cell>

      <Table.Cell>
        <Text fontSize="sm">{categoryServicesCountLabel}</Text>
      </Table.Cell>

      <Table.Cell>
        <Text fontSize="sm">{categoryDurationRangeLabel}</Text>
      </Table.Cell>

      <Table.Cell>
        <Badge size="sm" variant="surface">
          {categoryPriceRangeLabel}
        </Badge>
      </Table.Cell>

      <Table.Cell>
        <Badge size="sm" colorPalette={categoryStatusColorPalette}>
          {categoryStatusLabel}
        </Badge>
      </Table.Cell>

      <Table.Cell>
        <HStack>
          <Switch.Root
            size="sm"
            colorPalette="brand"
            checked={category.isVisible}
            disabled={isPendingChangeCategoryVisibility}
            onCheckedChange={({ checked }) => submitCategoryVisibility(checked)}
          >
            <Switch.HiddenInput
              aria-label={`Visibilidade de ${category.name} no agendamento`}
            />
            <Switch.Control />
          </Switch.Root>
        </HStack>
      </Table.Cell>

      <Table.Cell textAlign="right">
        <MenuActionCategoryTable category={category} />
      </Table.Cell>
    </Table.Row>
  )
}
