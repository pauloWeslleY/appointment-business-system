import { getRouteApi } from '@tanstack/react-router'
import { parseAsString, useQueryStates } from 'nuqs'

import {
  CUSTOMER_DETAILS_TABS,
  CustomerDetailsTab,
  customerDetailsTabIcon,
  customerDetailsTabLabel,
  CustomerDetailsTabSchema,
} from '../types/customer-details-tab.type'
import { useCustomerAppointmentSummary } from './use-customer-appointment-summary'

const customerDetailsRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/customers/_pages/$customerId/',
)

export function useCustomerDetailsTab() {
  const [, setCustomerDetailsTabSearch] = useQueryStates(
    {
      tab: parseAsString,
      view: parseAsString,
      professional_id: parseAsString,
      from: parseAsString,
      to: parseAsString,
    },
    { shallow: true },
  )
  const { tab: customerDetailsTab = CustomerDetailsTab.APPOINTMENTS } =
    customerDetailsRoute.useSearch()
  const { totalCustomerAppointments } = useCustomerAppointmentSummary()

  const isCustomerAppointmentsTab =
    customerDetailsTab === CustomerDetailsTab.APPOINTMENTS
  const isCustomerPersonalDataTab =
    customerDetailsTab === CustomerDetailsTab.PERSONAL_DATA

  const isCustomerNotesTab = customerDetailsTab === CustomerDetailsTab.NOTES

  const customerDetailsTabItems = CUSTOMER_DETAILS_TABS.map(
    (customerDetailsTabOption) => {
      const isAppointmentsTabOption =
        customerDetailsTabOption === CustomerDetailsTab.APPOINTMENTS
      const hasAppointmentsCount =
        isAppointmentsTabOption && totalCustomerAppointments !== undefined
      const customerDetailsTabCountText = hasAppointmentsCount
        ? ` · ${totalCustomerAppointments}`
        : ''

      return {
        value: customerDetailsTabOption,
        label: `${customerDetailsTabLabel[customerDetailsTabOption]}${customerDetailsTabCountText}`,
        icon: customerDetailsTabIcon[customerDetailsTabOption],
      }
    },
  )

  const selectCustomerDetailsTab = (selectedValue: string) => {
    const customerDetailsTabValidation =
      CustomerDetailsTabSchema.safeParse(selectedValue)

    if (!customerDetailsTabValidation.success) {
      return
    }

    void setCustomerDetailsTabSearch({
      tab: customerDetailsTabValidation.data,
      view: null,
      professional_id: null,
      from: null,
      to: null,
    })
  }

  return {
    customerDetailsTab,
    customerDetailsTabItems,
    isCustomerAppointmentsTab,
    isCustomerPersonalDataTab,
    isCustomerNotesTab,
    selectCustomerDetailsTab,
  }
}
