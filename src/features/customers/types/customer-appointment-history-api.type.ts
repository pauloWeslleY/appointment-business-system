import type z from 'zod'

import type {
  CustomerAppointmentHistoryContextApiRequestSchema,
  CustomerAppointmentHistoryCursorApiSchema,
  ListCustomerAppointmentHistoryApiRequestSchema,
} from '../schemas/customer-appointment-history-request.api.schema'
import type {
  CustomerAppointmentHistoryItemApiResponseSchema,
  CustomerAppointmentSummaryApiResponseSchema,
  ListCustomerAppointmentHistoryApiResponseSchema,
} from '../schemas/customer-appointment-history-response.api.schema'

export type CustomerAppointmentHistoryContextApiRequest = z.infer<
  typeof CustomerAppointmentHistoryContextApiRequestSchema
>

export type CustomerAppointmentHistoryCursor = z.infer<
  typeof CustomerAppointmentHistoryCursorApiSchema
>

export type ListCustomerAppointmentHistoryApiRequest = z.infer<
  typeof ListCustomerAppointmentHistoryApiRequestSchema
>

export type CustomerAppointmentSummaryApiResponse = z.infer<
  typeof CustomerAppointmentSummaryApiResponseSchema
>

export type CustomerAppointmentHistoryItemApiResponse = z.infer<
  typeof CustomerAppointmentHistoryItemApiResponseSchema
>

export type ListCustomerAppointmentHistoryApiResponse = z.infer<
  typeof ListCustomerAppointmentHistoryApiResponseSchema
>

export type CustomerAppointmentHistoryFilters = Omit<
  ListCustomerAppointmentHistoryApiRequest,
  'customerId' | 'establishmentId' | 'cursor'
>

export interface CustomerDetailsQueryScope {
  userId?: string
  organizationId?: string | null
  establishmentId: string
  customerId: string
}
