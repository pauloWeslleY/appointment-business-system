import {
  infiniteQueryOptions,
  queryOptions,
  skipToken,
} from '@tanstack/react-query'

import {
  countUnreadAppointmentNotificationsService,
  getAppointmentNotificationService,
  listAppointmentNotificationsService,
} from '../services/appointment-notification.service'
import type {
  AppointmentNotificationCursorApiResponse,
  AppointmentNotificationsQueryScope,
} from '../types/appointment-notification.api.type'
import {
  type AppointmentNotificationFilterValue,
  resolveAppointmentNotificationFilterType,
} from '../types/appointment-notification-filter.type'
import { appointmentNotificationQueryKeys } from './appointment-notification.query-key'

export const LATEST_APPOINTMENT_NOTIFICATIONS_LIMIT = 4
export const APPOINTMENT_NOTIFICATIONS_POLLING_INTERVAL_IN_MS = 30_000

export function appointmentNotificationsListQueryOptions(
  appointmentNotificationsScope: AppointmentNotificationsQueryScope,
  appointmentNotificationFilter: AppointmentNotificationFilterValue,
) {
  const { userId, organizationId, establishmentId } =
    appointmentNotificationsScope

  return infiniteQueryOptions({
    queryKey: appointmentNotificationQueryKeys.list(
      appointmentNotificationsScope,
      appointmentNotificationFilter,
    ),
    queryFn:
      userId && organizationId && establishmentId
        ? ({ pageParam, signal }) =>
            listAppointmentNotificationsService(
              {
                organizationId,
                establishmentId,
                type: resolveAppointmentNotificationFilterType(
                  appointmentNotificationFilter,
                ),
                cursor: pageParam,
              },
              signal,
            )
        : skipToken,
    initialPageParam: null as AppointmentNotificationCursorApiResponse | null,
    getNextPageParam: (appointmentNotificationsPage) =>
      appointmentNotificationsPage.nextCursor,
  })
}

export function latestAppointmentNotificationsQueryOptions(
  appointmentNotificationsScope: AppointmentNotificationsQueryScope,
) {
  const { userId, organizationId, establishmentId } =
    appointmentNotificationsScope

  return queryOptions({
    queryKey: appointmentNotificationQueryKeys.latest(
      appointmentNotificationsScope,
    ),
    queryFn:
      userId && organizationId && establishmentId
        ? ({ signal }) =>
            listAppointmentNotificationsService(
              {
                organizationId,
                establishmentId,
                type: null,
                cursor: null,
                limit: LATEST_APPOINTMENT_NOTIFICATIONS_LIMIT,
              },
              signal,
            )
        : skipToken,
    refetchInterval: APPOINTMENT_NOTIFICATIONS_POLLING_INTERVAL_IN_MS,
  })
}

export function appointmentNotificationsUnreadCountQueryOptions(
  appointmentNotificationsScope: AppointmentNotificationsQueryScope,
) {
  const { userId, organizationId, establishmentId } =
    appointmentNotificationsScope

  return queryOptions({
    queryKey: appointmentNotificationQueryKeys.unreadCount(
      appointmentNotificationsScope,
    ),
    queryFn:
      userId && organizationId && establishmentId
        ? ({ signal }) =>
            countUnreadAppointmentNotificationsService(
              { organizationId, establishmentId },
              signal,
            )
        : skipToken,
    refetchInterval: APPOINTMENT_NOTIFICATIONS_POLLING_INTERVAL_IN_MS,
  })
}

export function appointmentNotificationDetailsQueryOptions(
  appointmentNotificationsScope: AppointmentNotificationsQueryScope,
  notificationId?: string | null,
) {
  const { userId, organizationId, establishmentId } =
    appointmentNotificationsScope

  return queryOptions({
    queryKey: appointmentNotificationQueryKeys.details(
      appointmentNotificationsScope,
      notificationId,
    ),
    queryFn:
      userId && organizationId && establishmentId && notificationId
        ? ({ signal }) =>
            getAppointmentNotificationService(
              { organizationId, establishmentId, notificationId },
              signal,
            )
        : skipToken,
  })
}
