import z from 'zod'

import { AppointmentStatusSchema } from '@/features/appointment/types/appointment-status.type'

import { CustomerAppointmentHistoryCursorApiSchema } from './customer-appointment-history-request.api.schema'

const CustomerAppointmentCountApiSchema = z.number().int().nonnegative()

export const CustomerAppointmentSummaryApiResponseSchema = z.object({
  total: CustomerAppointmentCountApiSchema,
  pending: CustomerAppointmentCountApiSchema,
  confirmed: CustomerAppointmentCountApiSchema,
  concluded: CustomerAppointmentCountApiSchema,
  cancelled: CustomerAppointmentCountApiSchema,
  lastConcludedAppointmentAt: z.iso.datetime({ offset: true }).nullable(),
})

export const CustomerAppointmentHistoryItemApiResponseSchema = z.object({
  id: z.uuid(),
  serviceName: z.string(),
  professionalName: z.string().nullable(),
  startsAt: z.iso.datetime({ offset: true }),
  endsAt: z.iso.datetime({ offset: true }),
  status: AppointmentStatusSchema,
})

export const ListCustomerAppointmentHistoryApiResponseSchema = z.object({
  items: z.array(CustomerAppointmentHistoryItemApiResponseSchema),
  nextCursor: CustomerAppointmentHistoryCursorApiSchema.nullable(),
  hasNextPage: z.boolean(),
})
