import { DataList, For } from '@chakra-ui/react'

import { useCustomerDetailsProfile } from '../hooks/use-customer-details-profile'

const CustomerPersonalDataPage = () => {
  const { customerPersonalDataItems } = useCustomerDetailsProfile()

  return (
    <DataList.Root orientation="horizontal" gap="3" minW="0">
      <For each={customerPersonalDataItems}>
        {(customerPersonalDataItem) => (
          <DataList.Item key={customerPersonalDataItem.label}>
            <DataList.ItemLabel>
              {customerPersonalDataItem.label}
            </DataList.ItemLabel>
            <DataList.ItemValue>
              {customerPersonalDataItem.value}
            </DataList.ItemValue>
          </DataList.Item>
        )}
      </For>
    </DataList.Root>
  )
}

export default CustomerPersonalDataPage
