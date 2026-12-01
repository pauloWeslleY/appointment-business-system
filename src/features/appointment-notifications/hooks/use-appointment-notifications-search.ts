import { parseAsString, parseAsStringLiteral, useQueryStates } from 'nuqs'

import {
  APPOINTMENT_NOTIFICATION_FILTERS,
  AppointmentNotificationFilter,
  type AppointmentNotificationFilterValue,
} from '../types/appointment-notification-filter.type'

export function useAppointmentNotificationsSearch() {
  const [appointmentNotificationsSearch, setAppointmentNotificationsSearch] =
    useQueryStates({
      notification: parseAsString,
      filter: parseAsStringLiteral(
        APPOINTMENT_NOTIFICATION_FILTERS,
      ).withDefault(AppointmentNotificationFilter.ALL),
    })

  const selectedAppointmentNotificationId =
    appointmentNotificationsSearch.notification
  const appointmentNotificationFilter = appointmentNotificationsSearch.filter
  const hasSelectedAppointmentNotification =
    selectedAppointmentNotificationId !== null

  const selectAppointmentNotification = (notificationId: string) => {
    void setAppointmentNotificationsSearch({ notification: notificationId })
  }

  const clearSelectedAppointmentNotification = () => {
    void setAppointmentNotificationsSearch({ notification: null })
  }

  const changeAppointmentNotificationFilter = (
    selectedFilter: AppointmentNotificationFilterValue,
  ) => {
    void setAppointmentNotificationsSearch({
      filter: selectedFilter,
      notification: null,
    })
  }

  return {
    selectedAppointmentNotificationId,
    appointmentNotificationFilter,
    hasSelectedAppointmentNotification,
    selectAppointmentNotification,
    clearSelectedAppointmentNotification,
    changeAppointmentNotificationFilter,
  }
}
