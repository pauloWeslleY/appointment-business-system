import { For, Portal, Select, type SelectRootProps } from '@chakra-ui/react'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'

import { customerSexCollection } from '@/shared/constants/map-label-gender-customer'
import {
  contentCss,
  inputFieldCss,
  menuItemCss,
} from '@/theme/styles/global-styles'

const FilterCustomerSex = (
  props: Omit<SelectRootProps, 'collection' | 'value' | 'onValueChange'>,
) => {
  const [{ sex: customerSexFilter }, setCustomerSexSearch] = useQueryStates(
    {
      sex: parseAsString,
      page: parseAsInteger.withDefault(1),
    },
    {
      shallow: true,
    },
  )

  const selectCustomerSexFilter = (selectedCustomerSexes: string[]) => {
    void setCustomerSexSearch({
      sex: selectedCustomerSexes[0] ?? '',
      page: 1,
    })
  }

  const clearCustomerSexFilter = () => {
    void setCustomerSexSearch({
      sex: null,
      page: 1,
    })
  }

  return (
    <Select.Root
      variant="subtle"
      size="sm"
      collection={customerSexCollection}
      w={{ base: 'full', md: '250px' }}
      minW="0"
      maxW="full"
      value={[customerSexFilter ?? '']}
      onValueChange={(customerSexChange) =>
        selectCustomerSexFilter(customerSexChange.value)
      }
      {...props}
    >
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger {...inputFieldCss}>
          <Select.ValueText placeholder="Selecione o sexo" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.ClearTrigger onClick={clearCustomerSexFilter} />
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content css={contentCss}>
            <For each={customerSexCollection.items}>
              {(customerSexOption) => (
                <Select.Item
                  key={customerSexOption.value}
                  item={customerSexOption}
                  css={menuItemCss}
                >
                  <Select.ItemText>{customerSexOption.label}</Select.ItemText>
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

export default FilterCustomerSex
