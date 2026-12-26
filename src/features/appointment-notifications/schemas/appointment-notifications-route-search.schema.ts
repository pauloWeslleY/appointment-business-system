import z from 'zod'

import { AppointmentNotificationFilterSchema } from '../types/appointment-notification-filter.type'

export const AppointmentNotificationsRouteSearchSchema = z.object({
  notification: z.uuid().optional().catch(undefined),
  filter: AppointmentNotificationFilterSchema.optional().catch(undefined),
})

export const AdminAppointmentNotificationsRouteSearchSchema =
  AppointmentNotificationsRouteSearchSchema.extend({
    establishment: z.uuid().optional().catch(undefined),
  })
