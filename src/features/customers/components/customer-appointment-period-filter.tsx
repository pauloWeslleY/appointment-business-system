import FilterDatePicker from '@/components/layout/filter-date-picker/filter-date-picker'

import { useCustomerAppointmentHistorySearch } from '../hooks/use-customer-appointment-history-search'

const CustomerAppointmentPeriodFilter = () => {
  const { customerAppointmentPeriodFrom, customerAppointmentPeriodTo } =
    useCustomerAppointmentHistorySearch()

  return (
    <FilterDatePicker
      from={customerAppointmentPeriodFrom}
      to={customerAppointmentPeriodTo}
    />
  )
}

export default CustomerAppointmentPeriodFilter
