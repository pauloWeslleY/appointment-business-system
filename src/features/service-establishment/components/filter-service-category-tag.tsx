import { Icon, Tag } from '@chakra-ui/react'
import { TagIcon } from 'lucide-react'

import { useServiceCategoryFilter } from '../hooks/use-service-category-filter'

interface FilterServiceCategoryTagProps {
  establishmentId: string
}

const FilterServiceCategoryTag = ({
  establishmentId,
}: FilterServiceCategoryTagProps) => {
  const {
    hasServiceCategoryFilter,
    serviceCategoryFilterName,
    serviceCategoryFilterColorPalette,
    clearServiceCategoryFilter,
  } = useServiceCategoryFilter(establishmentId)

  if (!hasServiceCategoryFilter) {
    return null
  }

  return (
    <Tag.Root
      size="xl"
      variant="surface"
      colorPalette={serviceCategoryFilterColorPalette}
      rounded="lg"
      h="9"
      maxW="full"
    >
      <Tag.StartElement
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Icon as={TagIcon} />
      </Tag.StartElement>
      <Tag.Label>Categoria: {serviceCategoryFilterName}</Tag.Label>
      <Tag.EndElement
        display="flex"
        alignItems="center"
        justifyContent="center"
        ms="0"
      >
        <Tag.CloseTrigger
          boxSize="4"
          aria-label="Remover filtro de categoria"
          cursor="pointer"
          onClick={clearServiceCategoryFilter}
        />
      </Tag.EndElement>
    </Tag.Root>
  )
}

export default FilterServiceCategoryTag
