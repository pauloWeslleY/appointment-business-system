import FilterDatePicker from '@/components/layout/filter-date-picker/filter-date-picker'

import { useProfessionalPortfolioFilters } from '../hooks/use-professional-portfolio-filters'

const ProfessionalPortfolioPeriodFilter = () => {
  const { professionalPortfolioPeriodFrom, professionalPortfolioPeriodTo } =
    useProfessionalPortfolioFilters()

  return (
    <FilterDatePicker
      from={professionalPortfolioPeriodFrom}
      to={professionalPortfolioPeriodTo}
      resetPagination
    />
  )
}

export default ProfessionalPortfolioPeriodFilter
