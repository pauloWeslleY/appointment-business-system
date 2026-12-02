import z from 'zod'

import { CustomerAppointmentViewSchema } from '../types/customer-appointment-view.type'

export const CustomerAppointmentHistoryContextApiRequestSchema = z.object({
  customerId: z.uuid(),
  establishmentId: z.uuid(),
})

export const CustomerAppointmentHistoryCursorApiSchema = z.object({
  startsAt: z.iso.datetime({ offset: true }),
  id: z.uuid(),
})

export const ListCustomerAppointmentHistoryApiRequestSchema =
  CustomerAppointmentHistoryContextApiRequestSchema.extend({
    view: CustomerAppointmentViewSchema,
    professionalId: z.uuid().optional(),
    startsAt: z.iso.datetime({ offset: true }).optional(),
    endsAt: z.iso.datetime({ offset: true }).optional(),
    cursor: CustomerAppointmentHistoryCursorApiSchema.nullable(),
    limit: z.number().int().min(1).max(20).optional(),
  })
