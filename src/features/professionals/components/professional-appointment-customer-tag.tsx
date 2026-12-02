import { Tag } from '@chakra-ui/react'

import { useProfessionalAppointments } from '../hooks/use-professional-appointments'
import { useProfessionalAppointmentsSearch } from '../hooks/use-professional-appointments-search'

const ProfessionalAppointmentCustomerTag = () => {
  const {
    hasProfessionalAppointmentCustomer,
    clearProfessionalAppointmentCustomer,
  } = useProfessionalAppointmentsSearch()
  const { professionalAppointmentCustomerName } = useProfessionalAppointments()

  if (!hasProfessionalAppointmentCustomer) {
    return null
  }

  return (
    <Tag.Root size="lg" rounded="lg" colorPalette="brand">
      <Tag.Label>Cliente: {professionalAppointmentCustomerName}</Tag.Label>
      <Tag.EndElement>
        <Tag.CloseTrigger
          aria-label="Remover filtro de cliente"
          onClick={clearProfessionalAppointmentCustomer}
        />
      </Tag.EndElement>
    </Tag.Root>
  )
}

export default ProfessionalAppointmentCustomerTag
