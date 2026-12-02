import { Select } from '@chakra-ui/react'

import { useProfessionalAppointmentsSearch } from '../hooks/use-professional-appointments-search'
import ProfessionalPortfolioFilterSelectContent from './professional-portfolio-filter-select-content'
import ProfessionalPortfolioFilterSelectControl from './professional-portfolio-filter-select-control'

const ProfessionalAppointmentStatusFilter = () => {
  const {
    isProfessionalAppointmentHistoryView,
    professionalAppointmentStatusCollection,
    selectedProfessionalAppointmentStatuses,
    selectProfessionalAppointmentStatus,
  } = useProfessionalAppointmentsSearch()

  if (!isProfessionalAppointmentHistoryView) {
    return null
  }

  return (
    <Select.Root
      variant="subtle"
      size="sm"
      collection={professionalAppointmentStatusCollection}
      w={{ base: 'full', md: '220px' }}
      minW="0"
      maxW="full"
      aria-label="Status do agendamento"
      value={selectedProfessionalAppointmentStatuses}
      onValueChange={({ value }) => selectProfessionalAppointmentStatus(value)}
    >
      <ProfessionalPortfolioFilterSelectControl
        placeholder="Todos os status"
        isClearable
      />
      <ProfessionalPortfolioFilterSelectContent />
    </Select.Root>
  )
}

export default ProfessionalAppointmentStatusFilter
