import { Select } from '@chakra-ui/react'

import { useProfessionalPortfolioFilters } from '../hooks/use-professional-portfolio-filters'
import ProfessionalPortfolioFilterSelectContent from './professional-portfolio-filter-select-content'
import ProfessionalPortfolioFilterSelectControl from './professional-portfolio-filter-select-control'

const ProfessionalPortfolioServiceFilter = () => {
  const {
    professionalPortfolioServicesCollection,
    professionalPortfolioServicePlaceholder,
    selectedProfessionalPortfolioServiceIds,
    selectProfessionalPortfolioService,
  } = useProfessionalPortfolioFilters()

  return (
    <Select.Root
      variant="subtle"
      size="sm"
      collection={professionalPortfolioServicesCollection}
      w={{ base: 'full', md: '220px' }}
      minW="0"
      maxW="full"
      aria-label="Serviço"
      value={selectedProfessionalPortfolioServiceIds}
      onValueChange={({ value }) => selectProfessionalPortfolioService(value)}
    >
      <ProfessionalPortfolioFilterSelectControl
        placeholder={professionalPortfolioServicePlaceholder}
        isClearable
      />
      <ProfessionalPortfolioFilterSelectContent />
    </Select.Root>
  )
}

export default ProfessionalPortfolioServiceFilter
