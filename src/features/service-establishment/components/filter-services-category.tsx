import {
  Box,
  For,
  HStack,
  Portal,
  Select,
  type SelectRootProps,
  Spinner,
} from '@chakra-ui/react'

import { contentCss, inputFieldCss } from '@/theme/styles/global-styles'

import { useFilterServicesCategory } from '../hooks/use-filter-services-category'

interface FilterServicesCategoryProps extends Omit<
  SelectRootProps,
  'collection' | 'value' | 'onValueChange'
> {
  establishmentId: string
}

const FilterServicesCategory = ({
  establishmentId,
  ...props
}: FilterServicesCategoryProps) => {
  const {
    serviceCategoryCollection,
    selectedServiceCategoryIds,
    isLoadingServiceCategoryOptions,
    changeServiceCategoryFilter,
    clearServiceCategoryFilter,
  } = useFilterServicesCategory(establishmentId)

  return (
    <Select.Root
      variant="subtle"
      size="sm"
      collection={serviceCategoryCollection}
      w={{
        base: 'full',
        md: '250px',
      }}
      minW="0"
      maxW="full"
      value={selectedServiceCategoryIds}
      onValueChange={({ value }) => changeServiceCategoryFilter(value)}
      {...props}
    >
      <Select.HiddenSelect aria-label="Filtrar serviços por categoria" />
      <Select.Control>
        <Select.Trigger {...inputFieldCss}>
          <Select.ValueText placeholder="Selecione a categoria" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          {isLoadingServiceCategoryOptions && <Spinner size="xs" />}
          <Select.ClearTrigger onClick={clearServiceCategoryFilter} />
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content css={contentCss}>
            <For
              each={serviceCategoryCollection.items}
              fallback={
                <Box px="2" py="1.5" fontSize="sm" color="fg.muted">
                  Nenhuma categoria cadastrada
                </Box>
              }
            >
              {(serviceCategoryItem) => (
                <Select.Item
                  key={serviceCategoryItem.value}
                  item={serviceCategoryItem}
                  rounded="xl"
                  cursor="pointer"
                  _hover={{
                    bg: { base: 'gray.100', _dark: 'secondary.600' },
                  }}
                >
                  <HStack gap="2" minW="0">
                    <Box
                      boxSize="2"
                      flexShrink="0"
                      rounded="full"
                      bg={`${serviceCategoryItem.colorPalette}.solid`}
                    />
                    <Select.ItemText truncate>
                      {serviceCategoryItem.label}
                    </Select.ItemText>
                  </HStack>
                  <Select.ItemIndicator />
                </Select.Item>
              )}
            </For>
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  )
}

export default FilterServicesCategory
