import { mutationOptions } from '@tanstack/react-query'

import {
  deleteAppointmentNotificationService,
  readAppointmentNotificationService,
  unreadAppointmentNotificationService,
} from '../services/appointment-notification.service'
import { appointmentNotificationQueryKeys } from './appointment-notification.query-key'

export const appointmentNotificationMutationOptions = {
  read: () =>
    mutationOptions({
      mutationKey: ['read-appointment-notification'],
      mutationFn: readAppointmentNotificationService,
      onSuccess: async (_data, _variables, _result, context) => {
        await context.client.invalidateQueries({
          queryKey: appointmentNotificationQueryKeys.all,
        })
      },
    }),

  delete: () =>
    mutationOptions({
      mutationKey: ['delete-appointment-notification'],
      mutationFn: deleteAppointmentNotificationService,
      onSuccess: async (_data, _variables, _result, context) => {
        await context.client.invalidateQueries({
          queryKey: appointmentNotificationQueryKeys.all,
        })
      },
    }),

  unread: () =>
    mutationOptions({
      mutationKey: ['unread-appointment-notification'],
      mutationFn: unreadAppointmentNotificationService,
      onSuccess: async (_data, _variables, _result, context) => {
        await context.client.invalidateQueries({
          queryKey: appointmentNotificationQueryKeys.all,
        })
      },
    }),
}
