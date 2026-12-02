import { For, Icon, Tabs } from '@chakra-ui/react'

import { useCustomerAppointmentHistorySearch } from '../hooks/use-customer-appointment-history-search'
import {
  CUSTOMER_APPOINTMENT_VIEWS,
  customerAppointmentViewIcon,
  customerAppointmentViewLabel,
} from '../types/customer-appointment-view.type'

const CustomerAppointmentViewTabs = () => {
  const { customerAppointmentView, selectCustomerAppointmentView } =
    useCustomerAppointmentHistorySearch()

  return (
    <Tabs.Root
      size="sm"
      variant="subtle"
      colorPalette="secondary"
      value={customerAppointmentView}
      onValueChange={({ value }) => selectCustomerAppointmentView(value)}
    >
      <Tabs.List aria-label="Período dos agendamentos do cliente" gap="1">
        <For each={CUSTOMER_APPOINTMENT_VIEWS}>
          {(customerAppointmentViewOption) => (
            <Tabs.Trigger
              key={customerAppointmentViewOption}
              value={customerAppointmentViewOption}
              rounded="lg"
            >
              <Icon
                as={customerAppointmentViewIcon[customerAppointmentViewOption]}
                boxSize="4"
              />
              {customerAppointmentViewLabel[customerAppointmentViewOption]}
            </Tabs.Trigger>
          )}
        </For>
      </Tabs.List>
    </Tabs.Root>
  )
}

export default CustomerAppointmentViewTabs
