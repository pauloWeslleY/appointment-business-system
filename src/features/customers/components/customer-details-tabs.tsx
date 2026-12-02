import { For, Icon, Tabs } from '@chakra-ui/react'

import { useCustomerDetailsTab } from '../hooks/use-customer-details-tab'

const CustomerDetailsTabs = () => {
  const {
    customerDetailsTab,
    customerDetailsTabItems,
    selectCustomerDetailsTab,
  } = useCustomerDetailsTab()

  return (
    <Tabs.Root
      size="sm"
      value={customerDetailsTab}
      onValueChange={({ value }) => selectCustomerDetailsTab(value)}
    >
      <Tabs.List
        aria-label="Seções do cliente"
        flexWrap="wrap"
        borderColor={{ _light: 'gray.100', _dark: 'slate.900' }}
      >
        <For each={customerDetailsTabItems}>
          {(customerDetailsTabItem) => (
            <Tabs.Trigger
              key={customerDetailsTabItem.value}
              value={customerDetailsTabItem.value}
            >
              <Icon
                as={customerDetailsTabItem.icon}
                boxSize="4"
                color={{ _light: 'sea.700', _dark: 'sea.300' }}
                mr="2"
              />
              {customerDetailsTabItem.label}
            </Tabs.Trigger>
          )}
        </For>
      </Tabs.List>
    </Tabs.Root>
  )
}

export default CustomerDetailsTabs
