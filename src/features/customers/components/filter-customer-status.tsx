import {
  createListCollection,
  For,
  Portal,
  Select,
  type SelectRootProps,
} from '@chakra-ui/react'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'

import { contentCss, inputFieldCss } from '@/theme/styles/global-styles'

import { CustomerStatusFilter } from '../types/customer-status-filter.type'

const customerStatusCollection = createListCollection({
  items: [
    { label: 'Ativo', value: CustomerStatusFilter.ACTIVE },
    { label: 'Inativo', value: CustomerStatusFilter.INACTIVE },
  ],
})

const FilterCustomerStatus = (
  props: Omit<SelectRootProps, 'collection' | 'value' | 'onValueChange'>,
) => {
  const [{ status: customerStatusFilter }, setCustomerStatusSearch] =
    useQueryStates(
      {
        status: parseAsString.withDefault(''),
        page: parseAsInteger.withDefault(1),
      },
      { shallow: true },
    )

  const selectCustomerStatusFilter = (selectedCustomerStatuses: string[]) => {
    void setCustomerStatusSearch({
      status: selectedCustomerStatuses[0] ?? null,
      page: 1,
    })
  }

  const clearCustomerStatusFilter = () => {
    void setCustomerStatusSearch({ status: null, page: 1 })
  }

  return (
    <Select.Root
      variant="subtle"
      size="sm"
      collection={customerStatusCollection}
      w={{
        base: 'full',
        md: '250px',
      }}
      minW="0"
      maxW="full"
      value={[customerStatusFilter]}
      onValueChange={(customerStatusChange) =>
        selectCustomerStatusFilter(customerStatusChange.value)
      }
      {...props}
    >
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger {...inputFieldCss}>
          <Select.ValueText placeholder="Selecione o status" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.ClearTrigger onClick={clearCustomerStatusFilter} />
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content css={contentCss}>
            <For each={customerStatusCollection.items}>
              {(customerStatusOption) => (
                <Select.Item
                  key={customerStatusOption.value}
                  item={customerStatusOption}
                  rounded="xl"
                  cursor="pointer"
                  _hover={{
                    bg: { base: 'gray.100', _dark: 'secondary.600' },
                  }}
                >
                  <Select.ItemText>
                    {customerStatusOption.label}
                  </Select.ItemText>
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

export default FilterCustomerStatus
