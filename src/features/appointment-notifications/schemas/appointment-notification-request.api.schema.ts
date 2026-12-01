import z from 'zod'

import { AppointmentNotificationTypeSchema } from '../types/appointment-notification-type.type'
import { AppointmentNotificationCursorApiResponseSchema } from './appointment-notification-response.api.schema'

export const AppointmentNotificationScopeApiRequestSchema = z.strictObject({
  organizationId: z.string().trim().min(1),
  establishmentId: z.uuid(),
})

export const ListAppointmentNotificationsApiRequestSchema =
  AppointmentNotificationScopeApiRequestSchema.extend({
    type: AppointmentNotificationTypeSchema.nullable(),
    cursor: AppointmentNotificationCursorApiResponseSchema.nullable(),
    limit: z.number().int().positive().optional(),
  })

export const AppointmentNotificationApiRequestSchema =
  AppointmentNotificationScopeApiRequestSchema.extend({
    notificationId: z.uuid(),
  })
