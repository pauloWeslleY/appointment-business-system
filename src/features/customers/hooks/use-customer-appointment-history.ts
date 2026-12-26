import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { getBadgeAppointmentColor } from '@/features/appointment/constants/get-badge-appointment-color'
import { appointmentStatusLabel } from '@/features/appointment/types/appointment-status.type'

import { customerAppointmentHistoryQueryOptions } from '../queries/customers.query-options'
import type { CustomerAppointmentHistoryItemApiResponse } from '../types/customer-appointment-history-api.type'
import type {
  CustomerAppointmentTimelineItem,
  CustomerAppointmentTimelineMonth,
} from '../types/customer-appointment-timeline.type'
import {
  formatCustomerAppointmentDayAndTime,
  formatCustomerAppointmentDurationInMinutes,
  formatCustomerAppointmentMonthKey,
  formatCustomerAppointmentMonthLabel,
} from '../utils/customer-details-date'
import { useCustomerAppointmentHistorySearch } from './use-customer-appointment-history-search'
import { useCustomerDetailsScope } from './use-customer-details-scope'

export function useCustomerAppointmentHistory() {
  const { customerDetailsScope, establishmentTimezone } =
    useCustomerDetailsScope()
  const {
    customerAppointmentHistoryFilters,
    isCustomerAppointmentHistoryView,
  } = useCustomerAppointmentHistorySearch()

  const {
    data: customerAppointmentHistoryPagesData,
    error: customerAppointmentHistoryError,
    isLoading: isLoadingCustomerAppointmentHistory,
    hasNextPage: hasNextCustomerAppointmentHistoryPage,
    isFetchingNextPage: isLoadingNextCustomerAppointmentHistoryPage,
    fetchNextPage: fetchNextCustomerAppointmentHistoryPage,
    refetch: refetchCustomerAppointmentHistory,
  } = useInfiniteQuery({
    ...customerAppointmentHistoryQueryOptions(
      customerDetailsScope,
      customerAppointmentHistoryFilters,
    ),
    placeholderData: keepPreviousData,
  })

  const { customerAppointmentMonths, hasCustomerAppointments } = useMemo(() => {
    const customerAppointments = (
      customerAppointmentHistoryPagesData?.pages ?? []
    ).flatMap(
      (customerAppointmentHistoryPage) => customerAppointmentHistoryPage.items,
    )

    const hasCustomerAppointments = customerAppointments.length > 0

    const toCustomerAppointmentTimelineItem = (
      customerAppointment: CustomerAppointmentHistoryItemApiResponse,
    ): CustomerAppointmentTimelineItem => {
      const customerAppointmentDurationInMinutes =
        formatCustomerAppointmentDurationInMinutes(
          customerAppointment.startsAt,
          customerAppointment.endsAt,
        )

      const customerAppointmentDate = formatCustomerAppointmentDayAndTime(
        customerAppointment.startsAt,
        establishmentTimezone,
      )

      const customerAppointmentTitle = customerAppointment.professionalName
        ? `${customerAppointment.serviceName} · ${customerAppointment.professionalName}`
        : customerAppointment.serviceName

      return {
        id: customerAppointment.id,
        title: customerAppointmentTitle,
        description: `${customerAppointmentDate} · ${customerAppointmentDurationInMinutes} min`,
        statusLabel: appointmentStatusLabel[customerAppointment.status],
        statusColorPalette:
          getBadgeAppointmentColor[customerAppointment.status],
      }
    }

    const customerAppointmentMonths = customerAppointments.reduce<
      CustomerAppointmentTimelineMonth[]
    >((groupedCustomerAppointmentMonths, customerAppointment) => {
      const customerAppointmentMonthKey = formatCustomerAppointmentMonthKey(
        customerAppointment.startsAt,
        establishmentTimezone,
      )
      const lastCustomerAppointmentMonth =
        groupedCustomerAppointmentMonths.at(-1)
      const customerAppointmentTimelineItem =
        toCustomerAppointmentTimelineItem(customerAppointment)
      const isSameCustomerAppointmentMonth =
        lastCustomerAppointmentMonth?.monthKey === customerAppointmentMonthKey

      if (isSameCustomerAppointmentMonth) {
        lastCustomerAppointmentMonth.appointments.push(
          customerAppointmentTimelineItem,
        )

        return groupedCustomerAppointmentMonths
      }

      groupedCustomerAppointmentMonths.push({
        monthKey: customerAppointmentMonthKey,
        monthLabel: formatCustomerAppointmentMonthLabel(
          customerAppointment.startsAt,
          establishmentTimezone,
        ),
        appointments: [customerAppointmentTimelineItem],
      })

      return groupedCustomerAppointmentMonths
    }, [])

    return {
      customerAppointmentMonths,
      hasCustomerAppointments,
    }
  }, [customerAppointmentHistoryPagesData, establishmentTimezone])

  const customerAppointmentsEmptyTitle = isCustomerAppointmentHistoryView
    ? 'Nenhum agendamento no histórico'
    : 'Nenhum agendamento próximo'
  const loadMoreCustomerAppointmentsLabel = isCustomerAppointmentHistoryView
    ? 'Ver agendamentos anteriores'
    : 'Ver próximos agendamentos'

  const loadMoreCustomerAppointments = () => {
    const canLoadMoreCustomerAppointments =
      hasNextCustomerAppointmentHistoryPage &&
      !isLoadingNextCustomerAppointmentHistoryPage

    if (!canLoadMoreCustomerAppointments) {
      return
    }

    void fetchNextCustomerAppointmentHistoryPage()
  }

  const retryCustomerAppointmentHistory = () => {
    void refetchCustomerAppointmentHistory()
  }

  return {
    customerAppointmentMonths,
    hasCustomerAppointments,
    customerAppointmentsEmptyTitle,
    loadMoreCustomerAppointmentsLabel,
    hasNextCustomerAppointmentHistoryPage,
    isLoadingNextCustomerAppointmentHistoryPage,
    isLoadingCustomerAppointmentHistory,
    customerAppointmentHistoryError,
    loadMoreCustomerAppointments,
    retryCustomerAppointmentHistory,
  }
}
