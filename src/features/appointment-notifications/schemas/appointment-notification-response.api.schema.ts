import z from 'zod'

import { AppointmentNotificationActorOriginSchema } from '../types/appointment-notification-actor-origin.type'
import { AppointmentNotificationTypeSchema } from '../types/appointment-notification-type.type'

export const AppointmentNotificationApiResponseSchema = z.strictObject({
  id: z.uuid(),
  appointmentId: z.uuid(),
  type: AppointmentNotificationTypeSchema,
  actorOrigin: AppointmentNotificationActorOriginSchema,
  customerName: z.string(),
  serviceName: z.string(),
  professionalId: z.uuid().nullable(),
  professionalName: z.string().nullable(),
  startsAt: z.iso.datetime({ offset: true }),
  previousStartsAt: z.iso.datetime({ offset: true }).nullable(),
  cancellationReason: z.string().nullable(),
  timezone: z.string(),
  occurredAt: z.iso.datetime({ offset: true }),
  readAt: z.iso.datetime({ offset: true }).nullable(),
})

export const AppointmentNotificationCursorApiResponseSchema = z.strictObject({
  occurredAt: z.iso.datetime({ offset: true }),
  id: z.uuid(),
})

export const ListAppointmentNotificationsApiResponseSchema = z.strictObject({
  notifications: z.array(AppointmentNotificationApiResponseSchema),
  nextCursor: AppointmentNotificationCursorApiResponseSchema.nullable(),
})

export const GetAppointmentNotificationApiResponseSchema =
  AppointmentNotificationApiResponseSchema.extend({
    customerPhone: z.string().nullable(),
    professionalName: z.string().nullable(),
    durationInMinutes: z.number().int().positive(),
    endsAt: z.iso.datetime({ offset: true }),
    previousEndsAt: z.iso.datetime({ offset: true }).nullable(),
    customerMonthlyEventOrdinal: z.number().int().positive(),
  })

export const ReadAppointmentNotificationApiResponseSchema = z.strictObject({
  id: z.uuid(),
  readAt: z.iso.datetime({ offset: true }),
})

export const UnreadAppointmentNotificationApiResponseSchema = z.strictObject({
  id: z.uuid(),
  readAt: z.null(),
})

export const DeleteAppointmentNotificationApiResponseSchema = z.strictObject({
  id: z.uuid(),
  deletedAt: z.iso.datetime({ offset: true }),
})

export const CountUnreadAppointmentNotificationsApiResponseSchema =
  z.strictObject({
    unreadCount: z.number().int().nonnegative(),
  })
