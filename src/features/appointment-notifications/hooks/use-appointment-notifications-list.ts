import { useInfiniteQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'

import { appointmentNotificationsListQueryOptions } from '../queries/appointment-notification.query-options'
import type { AppointmentNotificationApiResponse } from '../types/appointment-notification.api.type'
import { useAppointmentNotificationsScope } from './use-appointment-notifications-scope'
import { useAppointmentNotificationsSearch } from './use-appointment-notifications-search'
import { useReadAppointmentNotification } from './use-read-appointment-notification'

export function useAppointmentNotificationsList(establishmentId: string) {
  const { appointmentNotificationsScope } =
    useAppointmentNotificationsScope(establishmentId)
  const {
    selectedAppointmentNotificationId,
    appointmentNotificationFilter,
    selectAppointmentNotification,
    changeAppointmentNotificationFilter,
  } = useAppointmentNotificationsSearch()
  const { markAppointmentNotificationAsRead } =
    useReadAppointmentNotification(establishmentId)
  const {
    data: appointmentNotificationsPages,
    error: appointmentNotificationsError,
    isLoading: isLoadingAppointmentNotifications,
    isFetchingNextPage: isLoadingMoreAppointmentNotifications,
    hasNextPage: hasMoreAppointmentNotifications,
    fetchNextPage: fetchNextAppointmentNotificationsPage,
    refetch: refetchAppointmentNotifications,
  } = useInfiniteQuery(
    appointmentNotificationsListQueryOptions(
      appointmentNotificationsScope,
      appointmentNotificationFilter,
    ),
  )

  const appointmentNotifications =
    appointmentNotificationsPages?.pages.flatMap(
      (appointmentNotificationsPage) =>
        appointmentNotificationsPage.notifications,
    ) ?? []
  const hasAppointmentNotifications = appointmentNotifications.length > 0
  const notificationsCurrentTime = dayjs()

  const openAppointmentNotification = (
    appointmentNotification: AppointmentNotificationApiResponse,
  ) => {
    selectAppointmentNotification(appointmentNotification.id)
    markAppointmentNotificationAsRead(appointmentNotification)
  }

  const loadMoreAppointmentNotifications = () => {
    if (isLoadingMoreAppointmentNotifications) {
      return
    }

    void fetchNextAppointmentNotificationsPage()
  }

  const retryAppointmentNotifications = () => {
    void refetchAppointmentNotifications()
  }

  return {
    appointmentNotifications,
    appointmentNotificationsError,
    isLoadingAppointmentNotifications,
    isLoadingMoreAppointmentNotifications,
    hasAppointmentNotifications,
    hasMoreAppointmentNotifications,
    notificationsCurrentTime,
    selectedAppointmentNotificationId,
    appointmentNotificationFilter,
    changeAppointmentNotificationFilter,
    openAppointmentNotification,
    markAppointmentNotificationAsRead,
    loadMoreAppointmentNotifications,
    retryAppointmentNotifications,
  }
}
