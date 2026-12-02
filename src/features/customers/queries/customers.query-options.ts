import {
  infiniteQueryOptions,
  queryOptions,
  skipToken,
} from '@tanstack/react-query'

import {
  getCustomerByIdService,
  getCustomersService,
} from '../services/customer.service'
import {
  getCustomerAppointmentSummaryService,
  listCustomerAppointmentHistoryService,
} from '../services/customer-appointment-history.service'
import type {
  CustomerAppointmentHistoryCursor,
  CustomerAppointmentHistoryFilters,
  CustomerDetailsQueryScope,
} from '../types/customer-appointment-history-api.type'
import { CustomerAppointmentView } from '../types/customer-appointment-view.type'
import { customersQueryKeys } from './customers.query-key'

export function customersByEstablishmentQueryOptions(
  establishmentId?: string,
  userId?: string,
  organizationId?: string,
) {
  const hasContext = !!establishmentId && !!userId && !!organizationId
  return queryOptions({
    queryKey: customersQueryKeys.establishment(
      establishmentId,
      userId,
      organizationId,
    ),
    queryFn: hasContext
      ? () => getCustomersService(establishmentId)
      : skipToken,
  })
}

export function customerByIdQueryOptions(
  customerId?: string,
  userId?: string,
  organizationId?: string,
) {
  const hasContext = !!customerId && !!userId && !!organizationId
  return queryOptions({
    queryKey: customersQueryKeys.detail(customerId, userId, organizationId),
    queryFn: hasContext ? () => getCustomerByIdService(customerId) : skipToken,
  })
}

function hasCustomerDetailsSessionScope(
  customerDetailsScope: CustomerDetailsQueryScope,
): boolean {
  return !!customerDetailsScope.userId && !!customerDetailsScope.organizationId
}

export function customerAppointmentSummaryQueryOptions(
  customerDetailsScope: CustomerDetailsQueryScope,
) {
  const canFetchCustomerAppointmentSummary =
    hasCustomerDetailsSessionScope(customerDetailsScope)

  return queryOptions({
    queryKey: customersQueryKeys.appointmentSummary(customerDetailsScope),
    queryFn: canFetchCustomerAppointmentSummary
      ? () =>
          getCustomerAppointmentSummaryService({
            customerId: customerDetailsScope.customerId,
            establishmentId: customerDetailsScope.establishmentId,
          })
      : skipToken,
  })
}

export function customerAppointmentHistoryQueryOptions(
  customerDetailsScope: CustomerDetailsQueryScope,
  customerAppointmentHistoryFilters: CustomerAppointmentHistoryFilters,
) {
  const canFetchCustomerAppointmentHistory =
    hasCustomerDetailsSessionScope(customerDetailsScope)

  return infiniteQueryOptions({
    queryKey: customersQueryKeys.appointmentHistoryList(
      customerDetailsScope,
      customerAppointmentHistoryFilters,
    ),
    initialPageParam: null as CustomerAppointmentHistoryCursor | null,
    queryFn: canFetchCustomerAppointmentHistory
      ? ({ pageParam: customerAppointmentHistoryCursor }) =>
          listCustomerAppointmentHistoryService({
            customerId: customerDetailsScope.customerId,
            establishmentId: customerDetailsScope.establishmentId,
            cursor: customerAppointmentHistoryCursor,
            ...customerAppointmentHistoryFilters,
          })
      : skipToken,
    getNextPageParam: (customerAppointmentHistoryPage) =>
      customerAppointmentHistoryPage.nextCursor,
  })
}

export function customerNextAppointmentQueryOptions(
  customerDetailsScope: CustomerDetailsQueryScope,
) {
  const customerNextAppointmentFilters: CustomerAppointmentHistoryFilters = {
    view: CustomerAppointmentView.UPCOMING,
    limit: 1,
  }
  const canFetchCustomerNextAppointment =
    hasCustomerDetailsSessionScope(customerDetailsScope)

  return queryOptions({
    queryKey: customersQueryKeys.appointmentHistoryList(
      customerDetailsScope,
      customerNextAppointmentFilters,
    ),
    queryFn: canFetchCustomerNextAppointment
      ? () =>
          listCustomerAppointmentHistoryService({
            customerId: customerDetailsScope.customerId,
            establishmentId: customerDetailsScope.establishmentId,
            cursor: null,
            ...customerNextAppointmentFilters,
          })
      : skipToken,
  })
}
