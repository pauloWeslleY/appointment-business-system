import { createListCollection } from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'
import { useMemo } from 'react'

import {
  AppointmentStatus,
  appointmentStatusLabel,
  AppointmentStatusSchema,
} from '@/features/appointment/types/appointment-status.type'

import {
  ProfessionalAppointmentView,
  ProfessionalAppointmentViewSchema,
} from '../types/professional-appointment-view.type'

const professionalPortfolioRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/professionals/_pages/$professionalId/',
)

export function useProfessionalAppointmentsSearch() {
  const [, setProfessionalAppointmentsSearch] = useQueryStates(
    {
      view: parseAsString,
      status: parseAsString,
      customer_id: parseAsString,
      service_id: parseAsString,
      from: parseAsString,
      to: parseAsString,
      page: parseAsInteger,
    },
    { shallow: true },
  )
  const {
    view: professionalAppointmentView = ProfessionalAppointmentView.UPCOMING,
    status: requestedProfessionalAppointmentStatus,
    customer_id: professionalAppointmentCustomerId,
  } = professionalPortfolioRoute.useSearch()

  const isProfessionalAppointmentHistoryView =
    professionalAppointmentView === ProfessionalAppointmentView.HISTORY
  const professionalAppointmentStatus = isProfessionalAppointmentHistoryView
    ? requestedProfessionalAppointmentStatus
    : undefined
  const hasProfessionalAppointmentCustomer = Boolean(
    professionalAppointmentCustomerId,
  )
  const activeProfessionalAppointmentsSearchFiltersCount =
    Number(Boolean(professionalAppointmentStatus)) +
    Number(hasProfessionalAppointmentCustomer)

  const professionalAppointmentStatusCollection = useMemo(
    () =>
      createListCollection({
        items: Object.values(AppointmentStatus).map((appointmentStatus) => ({
          value: appointmentStatus,
          label: appointmentStatusLabel[appointmentStatus],
        })),
      }),
    [],
  )
  const selectedProfessionalAppointmentStatuses = professionalAppointmentStatus
    ? [professionalAppointmentStatus]
    : []

  const selectProfessionalAppointmentView = (selectedValue: string) => {
    const professionalAppointmentViewValidation =
      ProfessionalAppointmentViewSchema.safeParse(selectedValue)

    if (!professionalAppointmentViewValidation.success) {
      return
    }

    void setProfessionalAppointmentsSearch({
      view: professionalAppointmentViewValidation.data,
      status: null,
      customer_id: null,
      service_id: null,
      from: null,
      to: null,
      page: null,
    })
  }

  const selectProfessionalAppointmentStatus = (selectedValues: string[]) => {
    const professionalAppointmentStatusValidation =
      AppointmentStatusSchema.safeParse(selectedValues[0])
    const selectedProfessionalAppointmentStatus =
      professionalAppointmentStatusValidation.success
        ? professionalAppointmentStatusValidation.data
        : null

    void setProfessionalAppointmentsSearch({
      status: selectedProfessionalAppointmentStatus,
      page: null,
    })
  }

  const clearProfessionalAppointmentCustomer = () => {
    void setProfessionalAppointmentsSearch({ customer_id: null, page: null })
  }

  const clearProfessionalAppointmentsSearchFilters = () => {
    void setProfessionalAppointmentsSearch({
      status: null,
      customer_id: null,
      page: null,
    })
  }

  return {
    professionalAppointmentView,
    isProfessionalAppointmentHistoryView,
    professionalAppointmentStatus,
    professionalAppointmentStatusCollection,
    selectedProfessionalAppointmentStatuses,
    professionalAppointmentCustomerId,
    hasProfessionalAppointmentCustomer,
    activeProfessionalAppointmentsSearchFiltersCount,
    selectProfessionalAppointmentView,
    selectProfessionalAppointmentStatus,
    clearProfessionalAppointmentCustomer,
    clearProfessionalAppointmentsSearchFilters,
  }
}
