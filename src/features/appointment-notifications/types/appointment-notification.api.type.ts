import type z from 'zod'

import type {
  AppointmentNotificationApiRequestSchema,
  AppointmentNotificationScopeApiRequestSchema,
  ListAppointmentNotificationsApiRequestSchema,
} from '../schemas/appointment-notification-request.api.schema'
import type {
  AppointmentNotificationApiResponseSchema,
  AppointmentNotificationCursorApiResponseSchema,
  CountUnreadAppointmentNotificationsApiResponseSchema,
  DeleteAppointmentNotificationApiResponseSchema,
  GetAppointmentNotificationApiResponseSchema,
  ListAppointmentNotificationsApiResponseSchema,
  ReadAppointmentNotificationApiResponseSchema,
  UnreadAppointmentNotificationApiResponseSchema,
} from '../schemas/appointment-notification-response.api.schema'

export type AppointmentNotificationApiResponse = z.infer<
  typeof AppointmentNotificationApiResponseSchema
>

export type AppointmentNotificationCursorApiResponse = z.infer<
  typeof AppointmentNotificationCursorApiResponseSchema
>

export type ListAppointmentNotificationsApiResponse = z.infer<
  typeof ListAppointmentNotificationsApiResponseSchema
>

export type GetAppointmentNotificationApiResponse = z.infer<
  typeof GetAppointmentNotificationApiResponseSchema
>

export type ReadAppointmentNotificationApiResponse = z.infer<
  typeof ReadAppointmentNotificationApiResponseSchema
>

export type UnreadAppointmentNotificationApiResponse = z.infer<
  typeof UnreadAppointmentNotificationApiResponseSchema
>

export type DeleteAppointmentNotificationApiResponse = z.infer<
  typeof DeleteAppointmentNotificationApiResponseSchema
>

export type CountUnreadAppointmentNotificationsApiResponse = z.infer<
  typeof CountUnreadAppointmentNotificationsApiResponseSchema
>

export type AppointmentNotificationScopeApiRequest = z.infer<
  typeof AppointmentNotificationScopeApiRequestSchema
>

export type ListAppointmentNotificationsApiRequest = z.infer<
  typeof ListAppointmentNotificationsApiRequestSchema
>

export type AppointmentNotificationApiRequest = z.infer<
  typeof AppointmentNotificationApiRequestSchema
>

export interface AppointmentNotificationsQueryScope {
  userId?: string
  organizationId?: string | null
  establishmentId?: string
}
