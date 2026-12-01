import { useMutation, useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'

import { toaster } from '@/components/ui/toaster'

import { buildAppointmentNotificationWhatsAppLink } from '../helpers/build-appointment-notification-whatsapp-link'
import {
  formatAppointmentNotificationAgendaDate,
  formatAppointmentNotificationLongDay,
  formatAppointmentNotificationOccurredAt,
  formatAppointmentNotificationTimeRange,
} from '../helpers/format-appointment-notification-dates'
import { appointmentNotificationMutationOptions } from '../queries/appointment-notification.mutation-options'
import { appointmentNotificationDetailsQueryOptions } from '../queries/appointment-notification.query-options'
import { appointmentNotificationActorOriginLabel } from '../types/appointment-notification-actor-origin.type'
import {
  appointmentNotificationTypeColorPalette,
  appointmentNotificationTypeLabel,
  appointmentNotificationTypeMonthlyLabel,
  appointmentNotificationTypeTitleAction,
} from '../types/appointment-notification-type.type'
import { useAppointmentNotificationsScope } from './use-appointment-notifications-scope'
import { useAppointmentNotificationsSearch } from './use-appointment-notifications-search'

const CUSTOMER_INITIALS_LIMIT = 2

function buildCustomerInitials(customerName: string) {
  return customerName
    .split(' ')
    .filter((customerNamePart) => customerNamePart.length > 0)
    .slice(0, CUSTOMER_INITIALS_LIMIT)
    .map((customerNamePart) => customerNamePart.charAt(0).toUpperCase())
    .join('')
}

export function useAppointmentNotificationDetails(establishmentId: string) {
  const { organizationId, appointmentNotificationsScope } =
    useAppointmentNotificationsScope(establishmentId)
  const { selectedAppointmentNotificationId } =
    useAppointmentNotificationsSearch()
  const {
    data: appointmentNotificationDetails,
    error: appointmentNotificationDetailsError,
    isLoading: isLoadingAppointmentNotificationDetails,
    refetch: refetchAppointmentNotificationDetails,
  } = useQuery(
    appointmentNotificationDetailsQueryOptions(
      appointmentNotificationsScope,
      selectedAppointmentNotificationId,
    ),
  )
  const {
    mutate: unreadAppointmentNotification,
    isPending: isPendingUnreadAppointmentNotification,
  } = useMutation(appointmentNotificationMutationOptions.unread())

  const notificationDetailsCurrentTime = dayjs()
  const isAppointmentNotificationRead = Boolean(
    appointmentNotificationDetails?.readAt,
  )
  const appointmentNotificationTypeBadge = appointmentNotificationDetails
    ? appointmentNotificationTypeLabel[appointmentNotificationDetails.type]
    : ''
  const appointmentNotificationColorPalette = appointmentNotificationDetails
    ? appointmentNotificationTypeColorPalette[
        appointmentNotificationDetails.type
      ]
    : undefined
  const appointmentNotificationTitle = appointmentNotificationDetails
    ? `${appointmentNotificationDetails.customerName} ${appointmentNotificationTypeTitleAction[appointmentNotificationDetails.type]}`
    : ''
  const appointmentNotificationOrigin = appointmentNotificationDetails
    ? `${appointmentNotificationActorOriginLabel[appointmentNotificationDetails.actorOrigin]} · ${formatAppointmentNotificationOccurredAt(appointmentNotificationDetails.occurredAt, appointmentNotificationDetails.timezone, notificationDetailsCurrentTime)}`
    : ''
  const appointmentScheduleDay = appointmentNotificationDetails
    ? formatAppointmentNotificationLongDay(
        appointmentNotificationDetails.startsAt,
        appointmentNotificationDetails.timezone,
      )
    : ''
  const appointmentScheduleTimeRange = appointmentNotificationDetails
    ? formatAppointmentNotificationTimeRange(
        appointmentNotificationDetails.startsAt,
        appointmentNotificationDetails.endsAt,
        appointmentNotificationDetails.timezone,
      )
    : ''
  const previousAppointmentScheduleDay =
    appointmentNotificationDetails?.previousStartsAt
      ? formatAppointmentNotificationLongDay(
          appointmentNotificationDetails.previousStartsAt,
          appointmentNotificationDetails.timezone,
        )
      : null
  const previousAppointmentScheduleTimeRange =
    appointmentNotificationDetails?.previousStartsAt &&
    appointmentNotificationDetails.previousEndsAt
      ? formatAppointmentNotificationTimeRange(
          appointmentNotificationDetails.previousStartsAt,
          appointmentNotificationDetails.previousEndsAt,
          appointmentNotificationDetails.timezone,
        )
      : null
  const hasPreviousAppointmentSchedule = previousAppointmentScheduleDay !== null
  const customerInitials = appointmentNotificationDetails
    ? buildCustomerInitials(appointmentNotificationDetails.customerName)
    : ''
  const customerMonthlyEventDescription = appointmentNotificationDetails
    ? `${appointmentNotificationDetails.customerMonthlyEventOrdinal}º ${appointmentNotificationTypeMonthlyLabel[appointmentNotificationDetails.type]}`
    : ''
  const customerContactDescription =
    appointmentNotificationDetails?.customerPhone
      ? `${appointmentNotificationDetails.customerPhone} · ${customerMonthlyEventDescription}`
      : customerMonthlyEventDescription
  const appointmentNotificationWhatsAppLink = appointmentNotificationDetails
    ? buildAppointmentNotificationWhatsAppLink(appointmentNotificationDetails)
    : null
  const appointmentAgendaDate = appointmentNotificationDetails
    ? formatAppointmentNotificationAgendaDate(
        appointmentNotificationDetails.startsAt,
        appointmentNotificationDetails.timezone,
      )
    : undefined

  const retryAppointmentNotificationDetails = () => {
    void refetchAppointmentNotificationDetails()
  }

  const markAppointmentNotificationAsUnread = () => {
    const canMarkAppointmentNotificationAsUnread =
      selectedAppointmentNotificationId !== null &&
      organizationId !== null &&
      !isPendingUnreadAppointmentNotification

    if (!canMarkAppointmentNotificationAsUnread) {
      return
    }

    unreadAppointmentNotification(
      {
        organizationId,
        establishmentId,
        notificationId: selectedAppointmentNotificationId,
      },
      {
        onSuccess: () => {
          toaster.success({ title: 'Notificação marcada como não lida' })
        },
        onError: (unreadAppointmentNotificationError) => {
          toaster.error({
            title: 'Não foi possível marcar a notificação como não lida',
            description: unreadAppointmentNotificationError.message,
          })
        },
      },
    )
  }

  return {
    appointmentNotificationDetails,
    appointmentNotificationDetailsError,
    isLoadingAppointmentNotificationDetails,
    isAppointmentNotificationRead,
    isPendingUnreadAppointmentNotification,
    appointmentNotificationTypeBadge,
    appointmentNotificationColorPalette,
    appointmentNotificationTitle,
    appointmentNotificationOrigin,
    appointmentScheduleDay,
    appointmentScheduleTimeRange,
    previousAppointmentScheduleDay,
    previousAppointmentScheduleTimeRange,
    hasPreviousAppointmentSchedule,
    customerInitials,
    customerContactDescription,
    appointmentNotificationWhatsAppLink,
    appointmentAgendaDate,
    retryAppointmentNotificationDetails,
    markAppointmentNotificationAsUnread,
  }
}
