import dayjs from 'dayjs'
import { useEffect, useRef } from 'react'

import {
  APPOINTMENT_NOTIFICATION_TOAST_DURATION_IN_MS,
  appointmentNotificationToaster,
} from '../helpers/appointment-notification-toaster'
import { buildAppointmentNotificationToastDescription } from '../helpers/build-appointment-notification-descriptions'
import { formatAppointmentNotificationAgendaDate } from '../helpers/format-appointment-notification-dates'
import type { AppointmentNotificationToastMeta } from '../schemas/appointment-notification-toast-meta.schema'
import type { AppointmentNotificationApiResponse } from '../types/appointment-notification.api.type'
import { appointmentNotificationTypeToastTitle } from '../types/appointment-notification-type.type'

function resolveNewestOccurredAt(
  latestSeenOccurredAt: string | null,
  latestAppointmentNotifications: AppointmentNotificationApiResponse[],
) {
  const [newestAppointmentNotification] = latestAppointmentNotifications

  if (!newestAppointmentNotification) {
    return latestSeenOccurredAt
  }

  const isNewerThanLatestSeen =
    latestSeenOccurredAt === null ||
    dayjs(newestAppointmentNotification.occurredAt).isAfter(
      latestSeenOccurredAt,
    )

  if (!isNewerThanLatestSeen) {
    return latestSeenOccurredAt
  }

  return newestAppointmentNotification.occurredAt
}

function isNewUnreadAppointmentNotification(
  appointmentNotification: AppointmentNotificationApiResponse,
  latestSeenOccurredAt: string | null,
) {
  const isUnreadAppointmentNotification =
    appointmentNotification.readAt === null
  const occurredAfterLatestSeen =
    latestSeenOccurredAt === null ||
    dayjs(appointmentNotification.occurredAt).isAfter(latestSeenOccurredAt)

  return isUnreadAppointmentNotification && occurredAfterLatestSeen
}

function showNewAppointmentNotificationToast(
  appointmentNotification: AppointmentNotificationApiResponse,
  establishmentSlug?: string,
) {
  const appointmentNotificationToastMeta: AppointmentNotificationToastMeta = {
    appointmentNotificationType: appointmentNotification.type,
    appointmentAgendaDate: formatAppointmentNotificationAgendaDate(
      appointmentNotification.startsAt,
      appointmentNotification.timezone,
    ),
    establishmentSlug,
  }

  appointmentNotificationToaster.create({
    id: appointmentNotification.id,
    title: appointmentNotificationTypeToastTitle[appointmentNotification.type],
    description: buildAppointmentNotificationToastDescription(
      appointmentNotification,
      dayjs(),
    ),
    duration: APPOINTMENT_NOTIFICATION_TOAST_DURATION_IN_MS,
    closable: true,
    meta: appointmentNotificationToastMeta,
  })
}

export function useNewAppointmentNotificationToast(
  establishmentId: string,
  establishmentSlug: string | undefined,
  latestAppointmentNotifications:
    AppointmentNotificationApiResponse[] | undefined,
) {
  const watchedEstablishmentIdRef = useRef<string | null>(null)
  const latestSeenOccurredAtRef = useRef<string | null>(null)

  useEffect(() => {
    if (!latestAppointmentNotifications) {
      return
    }

    const latestSeenOccurredAt = latestSeenOccurredAtRef.current
    const isWatchingNewEstablishment =
      watchedEstablishmentIdRef.current !== establishmentId

    latestSeenOccurredAtRef.current = resolveNewestOccurredAt(
      isWatchingNewEstablishment ? null : latestSeenOccurredAt,
      latestAppointmentNotifications,
    )

    if (isWatchingNewEstablishment) {
      watchedEstablishmentIdRef.current = establishmentId

      return
    }

    const newAppointmentNotifications = latestAppointmentNotifications.filter(
      (appointmentNotification) =>
        isNewUnreadAppointmentNotification(
          appointmentNotification,
          latestSeenOccurredAt,
        ),
    )

    for (const newAppointmentNotification of newAppointmentNotifications.toReversed()) {
      showNewAppointmentNotificationToast(
        newAppointmentNotification,
        establishmentSlug,
      )
    }
  }, [establishmentId, establishmentSlug, latestAppointmentNotifications])
}
