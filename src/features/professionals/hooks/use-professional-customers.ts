import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'

import { professionalCustomersQueryOptions } from '../queries/professionals.query-options'
import { useProfessionalCustomersSearch } from './use-professional-customers-search'
import { useProfessionalPortfolioFilters } from './use-professional-portfolio-filters'
import { useProfessionalPortfolioPagination } from './use-professional-portfolio-pagination'
import { useProfessionalPortfolioScope } from './use-professional-portfolio-scope'

export function useProfessionalCustomers() {
  const { professionalPortfolioScope } = useProfessionalPortfolioScope()
  const {
    professionalCustomersSearch,
    professionalCustomerRelationship,
    professionalCustomerSort,
  } = useProfessionalCustomersSearch()
  const { professionalPortfolioListFilters } = useProfessionalPortfolioFilters()

  const {
    data: professionalCustomersPagesData,
    error: professionalCustomersError,
    isLoading: isLoadingProfessionalCustomers,
    hasNextPage: hasNextProfessionalCustomersPage,
    isFetchingNextPage: isLoadingNextProfessionalCustomersPage,
    fetchNextPage: fetchNextProfessionalCustomersPage,
    refetch: refetchProfessionalCustomers,
  } = useInfiniteQuery({
    ...professionalCustomersQueryOptions(professionalPortfolioScope, {
      search: professionalCustomersSearch,
      relationship: professionalCustomerRelationship,
      sortBy: professionalCustomerSort,
      ...professionalPortfolioListFilters,
    }),
    placeholderData: keepPreviousData,
  })

  const {
    currentPageItems: professionalCustomers,
    shownItemsUntilCurrentPage: shownProfessionalCustomersCount,
    canGoToPreviousPage: canGoToPreviousProfessionalCustomersPage,
    canGoToNextPage: canGoToNextProfessionalCustomersPage,
    goToPreviousPage: goToPreviousProfessionalCustomersPage,
    goToNextPage: goToNextProfessionalCustomersPage,
  } = useProfessionalPortfolioPagination({
    professionalPortfolioPages: professionalCustomersPagesData?.pages ?? [],
    hasNextProfessionalPortfolioPage: hasNextProfessionalCustomersPage,
    isFetchingNextProfessionalPortfolioPage:
      isLoadingNextProfessionalCustomersPage,
    fetchNextProfessionalPortfolioPage: fetchNextProfessionalCustomersPage,
  })

  const totalProfessionalCustomers =
    professionalCustomersPagesData?.pages[0]?.total ?? 0
  const hasProfessionalCustomers = professionalCustomers.length > 0
  const shownProfessionalCustomersDescription = `Mostrando ${shownProfessionalCustomersCount} de ${totalProfessionalCustomers} clientes`

  const retryProfessionalCustomers = () => {
    void refetchProfessionalCustomers()
  }

  return {
    professionalCustomers,
    hasProfessionalCustomers,
    shownProfessionalCustomersDescription,
    professionalCustomersError,
    isLoadingProfessionalCustomers,
    isLoadingNextProfessionalCustomersPage,
    canGoToPreviousProfessionalCustomersPage,
    canGoToNextProfessionalCustomersPage,
    goToPreviousProfessionalCustomersPage,
    goToNextProfessionalCustomersPage,
    retryProfessionalCustomers,
  }
}
