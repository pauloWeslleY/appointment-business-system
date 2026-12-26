import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'

import { professionalAppointmentsQueryOptions } from '../queries/professionals.query-options'
import { useProfessionalAppointmentsSearch } from './use-professional-appointments-search'
import { useProfessionalPortfolioFilters } from './use-professional-portfolio-filters'
import { useProfessionalPortfolioPagination } from './use-professional-portfolio-pagination'
import { useProfessionalPortfolioScope } from './use-professional-portfolio-scope'

export function useProfessionalAppointments() {
  const { professionalPortfolioScope } = useProfessionalPortfolioScope()
  const {
    professionalAppointmentView,
    isProfessionalAppointmentHistoryView,
    professionalAppointmentStatus,
    professionalAppointmentCustomerId,
  } = useProfessionalAppointmentsSearch()
  const { professionalPortfolioListFilters } = useProfessionalPortfolioFilters()

  const {
    data: professionalAppointmentsPagesData,
    error: professionalAppointmentsError,
    isLoading: isLoadingProfessionalAppointments,
    hasNextPage: hasNextProfessionalAppointmentsPage,
    isFetchingNextPage: isLoadingNextProfessionalAppointmentsPage,
    fetchNextPage: fetchNextProfessionalAppointmentsPage,
    refetch: refetchProfessionalAppointments,
  } = useInfiniteQuery({
    ...professionalAppointmentsQueryOptions(professionalPortfolioScope, {
      view: professionalAppointmentView,
      status: professionalAppointmentStatus,
      customerId: professionalAppointmentCustomerId,
      ...professionalPortfolioListFilters,
    }),
    placeholderData: keepPreviousData,
  })

  const {
    currentPageItems: professionalAppointments,
    shownItemsUntilCurrentPage: shownProfessionalAppointmentsCount,
    canGoToPreviousPage: canGoToPreviousProfessionalAppointmentsPage,
    canGoToNextPage: canGoToNextProfessionalAppointmentsPage,
    goToPreviousPage: goToPreviousProfessionalAppointmentsPage,
    goToNextPage: goToNextProfessionalAppointmentsPage,
  } = useProfessionalPortfolioPagination({
    professionalPortfolioPages: professionalAppointmentsPagesData?.pages ?? [],
    hasNextProfessionalPortfolioPage: hasNextProfessionalAppointmentsPage,
    isFetchingNextProfessionalPortfolioPage:
      isLoadingNextProfessionalAppointmentsPage,
    fetchNextProfessionalPortfolioPage: fetchNextProfessionalAppointmentsPage,
  })

  const hasProfessionalAppointments = professionalAppointments.length > 0
  const shownProfessionalAppointmentsDescription = `Mostrando ${shownProfessionalAppointmentsCount} agendamentos`
  const professionalAppointmentsEmptyTitle =
    isProfessionalAppointmentHistoryView
      ? 'Nenhum agendamento no histórico'
      : 'Nenhum agendamento próximo'
  const professionalAppointmentCustomerName =
    professionalAppointmentsPagesData?.pages[0]?.items[0]?.customer.name ??
    'cliente selecionado'

  const retryProfessionalAppointments = () => {
    void refetchProfessionalAppointments()
  }

  return {
    professionalAppointments,
    hasProfessionalAppointments,
    shownProfessionalAppointmentsDescription,
    professionalAppointmentsEmptyTitle,
    professionalAppointmentCustomerName,
    professionalAppointmentsError,
    isLoadingProfessionalAppointments,
    isLoadingNextProfessionalAppointmentsPage,
    canGoToPreviousProfessionalAppointmentsPage,
    canGoToNextProfessionalAppointmentsPage,
    goToPreviousProfessionalAppointmentsPage,
    goToNextProfessionalAppointmentsPage,
    retryProfessionalAppointments,
  }
}
