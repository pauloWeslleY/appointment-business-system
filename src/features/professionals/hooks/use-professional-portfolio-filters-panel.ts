import { useProfessionalAppointmentsSearch } from './use-professional-appointments-search'
import { useProfessionalPortfolioFilters } from './use-professional-portfolio-filters'
import { useProfessionalPortfolioTab } from './use-professional-portfolio-tab'

export function useProfessionalPortfolioFiltersPanel() {
  const { isProfessionalCustomersTab } = useProfessionalPortfolioTab()
  const {
    activeProfessionalPortfolioListFiltersCount,
    clearProfessionalPortfolioListFilters,
  } = useProfessionalPortfolioFilters()
  const {
    activeProfessionalAppointmentsSearchFiltersCount,
    clearProfessionalAppointmentsSearchFilters,
  } = useProfessionalAppointmentsSearch()

  const activeProfessionalPortfolioFiltersCount = isProfessionalCustomersTab
    ? activeProfessionalPortfolioListFiltersCount
    : activeProfessionalPortfolioListFiltersCount +
      activeProfessionalAppointmentsSearchFiltersCount
  const hasActiveProfessionalPortfolioFilters =
    activeProfessionalPortfolioFiltersCount > 0

  const clearProfessionalPortfolioFilters = () => {
    clearProfessionalPortfolioListFilters()

    if (isProfessionalCustomersTab) {
      return
    }

    clearProfessionalAppointmentsSearchFilters()
  }

  return {
    activeProfessionalPortfolioFiltersCount,
    hasActiveProfessionalPortfolioFilters,
    clearProfessionalPortfolioFilters,
  }
}
