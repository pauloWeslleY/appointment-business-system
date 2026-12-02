import { For, Portal, Select } from '@chakra-ui/react'

import { contentCss, inputFieldCss } from '@/theme/styles/global-styles'

import { useCustomerAppointmentHistorySearch } from '../hooks/use-customer-appointment-history-search'

const CustomerAppointmentProfessionalFilter = () => {
  const {
    customerAppointmentProfessionalsCollection,
    customerAppointmentProfessionalPlaceholder,
    selectedCustomerAppointmentProfessionalIds,
    selectCustomerAppointmentProfessional,
  } = useCustomerAppointmentHistorySearch()

  return (
    <Select.Root
      variant="subtle"
      size="sm"
      collection={customerAppointmentProfessionalsCollection}
      w={{ base: 'full', md: '220px' }}
      minW="0"
      maxW="full"
      aria-label="Profissional"
      value={selectedCustomerAppointmentProfessionalIds}
      onValueChange={({ value }) =>
        selectCustomerAppointmentProfessional(value)
      }
    >
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger {...inputFieldCss}>
          <Select.ValueText
            placeholder={customerAppointmentProfessionalPlaceholder}
          />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.ClearTrigger />
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content css={contentCss}>
            <For each={customerAppointmentProfessionalsCollection.items}>
              {(customerAppointmentProfessional) => (
                <Select.Item
                  key={customerAppointmentProfessional.value}
                  item={customerAppointmentProfessional}
                  rounded="xl"
                  cursor="pointer"
                  _hover={{
                    bg: { base: 'gray.100', _dark: 'secondary.600' },
                  }}
                >
                  <Select.ItemText>
                    {customerAppointmentProfessional.label}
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

export default CustomerAppointmentProfessionalFilter
