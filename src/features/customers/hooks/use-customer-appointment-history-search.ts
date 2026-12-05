import { createListCollection } from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import { parseAsString, useQueryStates } from 'nuqs'
import { useMemo } from 'react'

import { appointmentRangeBoundary } from '@/features/appointment/helpers/appointment-date'
import { useProfessionalsList } from '@/features/professionals/hooks/use-professionals'

import type { CustomerAppointmentHistoryFilters } from '../types/customer-appointment-history-api.type'
import {
  CustomerAppointmentView,
  CustomerAppointmentViewSchema,
} from '../types/customer-appointment-view.type'
import { useCustomerDetailsScope } from './use-customer-details-scope'

const customerDetailsRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/customers/_pages/$customerId/',
)

export function useCustomerAppointmentHistorySearch() {
  const [, setCustomerAppointmentHistorySearch] = useQueryStates(
    {
      view: parseAsString,
      professional_id: parseAsString,
    },
    { shallow: true },
  )
  const {
    view: customerAppointmentView = CustomerAppointmentView.HISTORY,
    professional_id: customerAppointmentProfessionalId,
    from: customerAppointmentPeriodFrom,
    to: customerAppointmentPeriodTo,
  } = customerDetailsRoute.useSearch()

  const { establishmentId, establishmentTimezone } = useCustomerDetailsScope()

  const {
    data: establishmentProfessionalsList,
    isLoading: isLoadingCustomerAppointmentProfessionals,
  } = useProfessionalsList(establishmentId)

  const customerAppointmentProfessionalsCollection = useMemo(
    () =>
      createListCollection({
        items: (establishmentProfessionalsList?.professionals ?? []).map(
          (establishmentProfessional) => ({
            value: establishmentProfessional.id,
            label: establishmentProfessional.displayName,
          }),
        ),
      }),
    [establishmentProfessionalsList],
  )
  const customerAppointmentProfessionalPlaceholder =
    isLoadingCustomerAppointmentProfessionals
      ? 'Carregando profissionais...'
      : 'Profissional: Todos'

  const selectedCustomerAppointmentProfessionalIds =
    customerAppointmentProfessionalId ? [customerAppointmentProfessionalId] : []

  const customerAppointmentHistoryFilters: CustomerAppointmentHistoryFilters = {
    view: customerAppointmentView,
    professionalId: customerAppointmentProfessionalId,
    startsAt: customerAppointmentPeriodFrom
      ? appointmentRangeBoundary(
          customerAppointmentPeriodFrom,
          establishmentTimezone,
        )
      : undefined,
    endsAt: customerAppointmentPeriodTo
      ? appointmentRangeBoundary(
          customerAppointmentPeriodTo,
          establishmentTimezone,
          true,
        )
      : undefined,
  }
  const isCustomerAppointmentHistoryView =
    customerAppointmentView === CustomerAppointmentView.HISTORY

  const selectCustomerAppointmentView = (selectedValue: string) => {
    const customerAppointmentViewValidation =
      CustomerAppointmentViewSchema.safeParse(selectedValue)

    if (!customerAppointmentViewValidation.success) {
      return
    }

    void setCustomerAppointmentHistorySearch({
      view: customerAppointmentViewValidation.data,
    })
  }

  const selectCustomerAppointmentProfessional = (selectedValues: string[]) => {
    void setCustomerAppointmentHistorySearch({
      professional_id: selectedValues[0] ?? null,
    })
  }

  return {
    customerAppointmentView,
    isCustomerAppointmentHistoryView,
    customerAppointmentPeriodFrom,
    customerAppointmentPeriodTo,
    customerAppointmentProfessionalsCollection,
    customerAppointmentProfessionalPlaceholder,
    selectedCustomerAppointmentProfessionalIds,
    customerAppointmentHistoryFilters,
    selectCustomerAppointmentView,
    selectCustomerAppointmentProfessional,
  }
}
