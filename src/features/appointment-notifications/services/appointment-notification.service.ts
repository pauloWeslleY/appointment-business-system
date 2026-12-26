import { z } from 'zod'

import { BadRequestError } from '@/shared/errors'
import { httpDependencies } from '@/shared/factory/http-dependencies'
import { HttpMethod } from '@/shared/protocols'

import {
  AppointmentNotificationApiRequestSchema,
  AppointmentNotificationScopeApiRequestSchema,
  ListAppointmentNotificationsApiRequestSchema,
} from '../schemas/appointment-notification-request.api.schema'
import {
  CountUnreadAppointmentNotificationsApiResponseSchema,
  DeleteAppointmentNotificationApiResponseSchema,
  GetAppointmentNotificationApiResponseSchema,
  ListAppointmentNotificationsApiResponseSchema,
  ReadAppointmentNotificationApiResponseSchema,
  UnreadAppointmentNotificationApiResponseSchema,
} from '../schemas/appointment-notification-response.api.schema'
import type {
  AppointmentNotificationApiRequest,
  AppointmentNotificationScopeApiRequest,
  CountUnreadAppointmentNotificationsApiResponse,
  DeleteAppointmentNotificationApiResponse,
  GetAppointmentNotificationApiResponse,
  ListAppointmentNotificationsApiRequest,
  ListAppointmentNotificationsApiResponse,
  ReadAppointmentNotificationApiResponse,
  UnreadAppointmentNotificationApiResponse,
} from '../types/appointment-notification.api.type'

const APPOINTMENT_NOTIFICATIONS_URL = '/admin/appointments/notifications'

export async function listAppointmentNotificationsService(
  listAppointmentNotificationsRequest: ListAppointmentNotificationsApiRequest,
  signal?: AbortSignal,
): Promise<ListAppointmentNotificationsApiResponse> {
  const { organizationId, establishmentId, type, cursor, limit } =
    ListAppointmentNotificationsApiRequestSchema.parse(
      listAppointmentNotificationsRequest,
    )
  const { api, validate } =
    httpDependencies<ListAppointmentNotificationsApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: APPOINTMENT_NOTIFICATIONS_URL,
    params: {
      organizationId,
      establishmentId,
      type: type ?? undefined,
      cursorOccurredAt: cursor?.occurredAt,
      cursorId: cursor?.id,
      limit,
    },
    signal,
  })

  const validatedResponse =
    ListAppointmentNotificationsApiResponseSchema.safeParse(
      validate.errors(response),
    )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}

export async function getAppointmentNotificationService(
  appointmentNotificationRequest: AppointmentNotificationApiRequest,
  signal?: AbortSignal,
): Promise<GetAppointmentNotificationApiResponse> {
  const { organizationId, establishmentId, notificationId } =
    AppointmentNotificationApiRequestSchema.parse(
      appointmentNotificationRequest,
    )
  const { api, validate } =
    httpDependencies<GetAppointmentNotificationApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `${APPOINTMENT_NOTIFICATIONS_URL}/${notificationId}`,
    params: { organizationId, establishmentId },
    signal,
  })

  const validatedResponse =
    GetAppointmentNotificationApiResponseSchema.safeParse(
      validate.errors(response),
    )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}

export async function readAppointmentNotificationService(
  appointmentNotificationRequest: AppointmentNotificationApiRequest,
): Promise<ReadAppointmentNotificationApiResponse> {
  const { organizationId, establishmentId, notificationId } =
    AppointmentNotificationApiRequestSchema.parse(
      appointmentNotificationRequest,
    )
  const { api, validate } =
    httpDependencies<ReadAppointmentNotificationApiResponse>()
  const response = await api.request({
    method: HttpMethod.PATCH,
    url: `${APPOINTMENT_NOTIFICATIONS_URL}/${notificationId}`,
    body: { organizationId, establishmentId },
  })

  const validatedResponse =
    ReadAppointmentNotificationApiResponseSchema.safeParse(
      validate.errors(response),
    )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}

export async function unreadAppointmentNotificationService(
  appointmentNotificationRequest: AppointmentNotificationApiRequest,
): Promise<UnreadAppointmentNotificationApiResponse> {
  const { organizationId, establishmentId, notificationId } =
    AppointmentNotificationApiRequestSchema.parse(
      appointmentNotificationRequest,
    )
  const { api, validate } =
    httpDependencies<UnreadAppointmentNotificationApiResponse>()
  const response = await api.request({
    method: HttpMethod.PATCH,
    url: `${APPOINTMENT_NOTIFICATIONS_URL}/${notificationId}/unread`,
    body: { organizationId, establishmentId },
  })

  const validatedResponse =
    UnreadAppointmentNotificationApiResponseSchema.safeParse(
      validate.errors(response),
    )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}

export async function deleteAppointmentNotificationService(
  appointmentNotificationRequest: AppointmentNotificationApiRequest,
): Promise<DeleteAppointmentNotificationApiResponse> {
  const { organizationId, establishmentId, notificationId } =
    AppointmentNotificationApiRequestSchema.parse(
      appointmentNotificationRequest,
    )
  const { api, validate } =
    httpDependencies<DeleteAppointmentNotificationApiResponse>()
  const response = await api.request({
    method: HttpMethod.DELETE,
    url: `${APPOINTMENT_NOTIFICATIONS_URL}/${notificationId}`,
    body: { organizationId, establishmentId },
  })

  const validatedResponse =
    DeleteAppointmentNotificationApiResponseSchema.safeParse(
      validate.errors(response),
    )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}

export async function countUnreadAppointmentNotificationsService(
  appointmentNotificationScopeRequest: AppointmentNotificationScopeApiRequest,
  signal?: AbortSignal,
): Promise<CountUnreadAppointmentNotificationsApiResponse> {
  const { organizationId, establishmentId } =
    AppointmentNotificationScopeApiRequestSchema.parse(
      appointmentNotificationScopeRequest,
    )
  const { api, validate } =
    httpDependencies<CountUnreadAppointmentNotificationsApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `${APPOINTMENT_NOTIFICATIONS_URL}/unread-count`,
    params: { organizationId, establishmentId },
    signal,
  })

  const validatedResponse =
    CountUnreadAppointmentNotificationsApiResponseSchema.safeParse(
      validate.errors(response),
    )

  if (!validatedResponse.success) {
    throw new BadRequestError(z.prettifyError(validatedResponse.error))
  }

  return validatedResponse.data
}
