import { useCustomerDetailsScope } from './use-customer-details-scope'
import { useCustomerDetailsTab } from './use-customer-details-tab'

export function useCustomerDetailsPage() {
  const { customerDetailsScopeKey } = useCustomerDetailsScope()
  const {
    isCustomerAppointmentsTab,
    isCustomerPersonalDataTab,
    isCustomerNotesTab,
  } = useCustomerDetailsTab()

  return {
    customerDetailsScopeKey,
    isCustomerAppointmentsTab,
    isCustomerPersonalDataTab,
    isCustomerNotesTab,
  }
}
