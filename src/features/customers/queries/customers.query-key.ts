import type {
  CustomerAppointmentHistoryFilters,
  CustomerDetailsQueryScope,
} from '../types/customer-appointment-history-api.type'
import type { CustomerPageApiRequest } from '../types/customer-page-api.type'

export const customersQueryKeys = {
  all: () => ['customers'] as const,

  lists: () => [...customersQueryKeys.all(), 'list'] as const,

  page: (
    customerPageRequest: CustomerPageApiRequest,
    userId?: string,
    organizationId?: string,
  ) =>
    [
      ...customersQueryKeys.all(),
      'page',
      userId ?? null,
      organizationId ?? null,
      customerPageRequest,
    ] as const,

  detail: (customerId?: string, userId?: string, organizationId?: string) =>
    [
      ...customersQueryKeys.all(),
      'detail',
      userId ?? null,
      organizationId ?? null,
      customerId ?? null,
    ] as const,

  establishment: (
    establishmentId?: string,
    userId?: string,
    organizationId?: string,
  ) =>
    [
      ...customersQueryKeys.lists(),
      userId ?? null,
      organizationId ?? null,
      establishmentId ?? null,
    ] as const,

  appointmentHistory: (customerDetailsScope: CustomerDetailsQueryScope) =>
    [
      ...customersQueryKeys.all(),
      'appointment-history',
      customerDetailsScope.userId ?? null,
      customerDetailsScope.organizationId ?? null,
      customerDetailsScope.establishmentId,
      customerDetailsScope.customerId,
    ] as const,

  appointmentSummary: (customerDetailsScope: CustomerDetailsQueryScope) =>
    [
      ...customersQueryKeys.appointmentHistory(customerDetailsScope),
      'summary',
    ] as const,

  appointmentHistoryList: (
    customerDetailsScope: CustomerDetailsQueryScope,
    customerAppointmentHistoryFilters: CustomerAppointmentHistoryFilters,
  ) =>
    [
      ...customersQueryKeys.appointmentHistory(customerDetailsScope),
      'list',
      customerAppointmentHistoryFilters,
    ] as const,
}
