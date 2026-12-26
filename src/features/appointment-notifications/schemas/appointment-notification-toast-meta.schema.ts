import z from 'zod'

import { AppointmentNotificationTypeSchema } from '../types/appointment-notification-type.type'

export const AppointmentNotificationToastMetaSchema = z.strictObject({
  appointmentNotificationType: AppointmentNotificationTypeSchema,
  appointmentAgendaDate: z.iso.date(),
  establishmentSlug: z.string().optional(),
})

export type AppointmentNotificationToastMeta = z.infer<
  typeof AppointmentNotificationToastMetaSchema
>
