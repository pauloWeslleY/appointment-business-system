import { Badge, Box } from '@chakra-ui/react'

import { resolveCategoryColorPalette } from '@/features/categories/types/category-color.type'

import type { ServicePageItemModel } from '../types/service-page-api.type'

interface ServiceCategoryBadgeProps {
  serviceCategory: ServicePageItemModel['category']
}

const ServiceCategoryBadge = ({
  serviceCategory,
}: ServiceCategoryBadgeProps) => {
  return (
    <Badge
      size="sm"
      variant="subtle"
      rounded="md"
      gap="1.5"
      maxW="full"
      colorPalette={resolveCategoryColorPalette(serviceCategory.color)}
    >
      <Box
        boxSize="1.5"
        flexShrink="0"
        rounded="full"
        bg="colorPalette.solid"
      />
      <Box as="span" truncate>
        {serviceCategory.name}
      </Box>
    </Badge>
  )
}

export default ServiceCategoryBadge
