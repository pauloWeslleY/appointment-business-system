import { Select } from '@chakra-ui/react'

import { useProfessionalCustomersSearch } from '../hooks/use-professional-customers-search'
import ProfessionalPortfolioFilterSelectContent from './professional-portfolio-filter-select-content'
import ProfessionalPortfolioFilterSelectControl from './professional-portfolio-filter-select-control'

const ProfessionalCustomerSortFilter = () => {
  const {
    professionalCustomerSortCollection,
    selectedProfessionalCustomerSorts,
    selectProfessionalCustomerSort,
  } = useProfessionalCustomersSearch()

  return (
    <Select.Root
      variant="subtle"
      size="sm"
      collection={professionalCustomerSortCollection}
      w={{ base: 'full', md: '220px' }}
      minW="0"
      maxW="full"
      aria-label="Ordenação da carteira"
      value={selectedProfessionalCustomerSorts}
      onValueChange={({ value }) => selectProfessionalCustomerSort(value)}
    >
      <ProfessionalPortfolioFilterSelectControl placeholder="Ordenar por" />
      <ProfessionalPortfolioFilterSelectContent />
    </Select.Root>
  )
}

export default ProfessionalCustomerSortFilter
