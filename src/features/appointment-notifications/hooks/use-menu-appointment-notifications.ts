import { useMutation, useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import dayjs from 'dayjs'
import { useState } from 'react'

import { toaster } from '@/components/ui/toaster'
import { establishmentByIdQueryOptions } from '@/features/establishment/queries/establishment.query-options'
import { useMemberContext } from '@/features/members/hooks/use-member-context'

import { appointmentNotificationMutationOptions } from '../queries/appointment-notification.mutation-options'
import { latestAppointmentNotificationsQueryOptions } from '../queries/appointment-notification.query-options'
import type { AppointmentNotificationApiResponse } from '../types/appointment-notification.api.type'
import { useAppointmentNotificationsScope } from './use-appointment-notifications-scope'
import { useAppointmentNotificationsUnreadCount } from './use-appointment-notifications-unread-count'
import { useNewAppointmentNotificationToast } from './use-new-appointment-notification-toast'
import { useReadAppointmentNotification } from './use-read-appointment-notification'

const UNREAD_BADGE_LIMIT = 9

interface MenuAppointmentNotificationsEstablishment {
  id: string
  slug: string
}

export function useMenuAppointmentNotifications(
  currentEstablishment?: MenuAppointmentNotificationsEstablishment,
) {
  const memberContext = useMemberContext()
  const navigate = useNavigate()
  const [isMenuNotificationsOpen, setIsMenuNotificationsOpen] = useState(false)

  const [firstMemberEstablishment] = memberContext?.establishments ?? []
  const memberEstablishmentId =
    memberContext?.establishmentId ?? firstMemberEstablishment?.id ?? ''
  const notificationsEstablishmentId =
    currentEstablishment?.id ?? memberEstablishmentId

  const { data: memberEstablishment } = useQuery(
    establishmentByIdQueryOptions(
      currentEstablishment ? '' : memberEstablishmentId,
    ),
  )
  const { organizationId, appointmentNotificationsScope } =
    useAppointmentNotificationsScope(notificationsEstablishmentId)
  const {
    data: latestAppointmentNotificationsResponse,
    isLoading: isLoadingLatestAppointmentNotifications,
  } = useQuery(
    latestAppointmentNotificationsQueryOptions(appointmentNotificationsScope),
  )
  const {
    appointmentNotificationsUnreadCount,
    hasUnreadAppointmentNotifications,
  } = useAppointmentNotificationsUnreadCount(notificationsEstablishmentId)
  const { markAppointmentNotificationAsRead } = useReadAppointmentNotification(
    notificationsEstablishmentId,
  )
  const {
    mutate: deleteAppointmentNotification,
    isPending: isPendingDeleteAppointmentNotification,
  } = useMutation(appointmentNotificationMutationOptions.delete())

  const notificationsEstablishmentSlug =
    currentEstablishment?.slug ?? memberEstablishment?.slug
  const latestAppointmentNotifications =
    latestAppointmentNotificationsResponse?.notifications
  const menuAppointmentNotifications = latestAppointmentNotifications ?? []
  const hasMenuAppointmentNotifications =
    menuAppointmentNotifications.length > 0
  const hasNoMenuAppointmentNotifications =
    !isLoadingLatestAppointmentNotifications && !hasMenuAppointmentNotifications
  const appointmentNotificationsUnreadBadge =
    appointmentNotificationsUnreadCount > UNREAD_BADGE_LIMIT
      ? `${UNREAD_BADGE_LIMIT}+`
      : String(appointmentNotificationsUnreadCount)
  const menuNotificationsCurrentTime = dayjs()

  useNewAppointmentNotificationToast(
    notificationsEstablishmentId,
    notificationsEstablishmentSlug,
    latestAppointmentNotifications,
  )

  const changeMenuNotificationsOpen = (open: boolean) => {
    setIsMenuNotificationsOpen(open)
  }

  const closeMenuNotifications = () => {
    setIsMenuNotificationsOpen(false)
  }

  const openMenuAppointmentNotification = (
    appointmentNotification: AppointmentNotificationApiResponse,
  ) => {
    markAppointmentNotificationAsRead(appointmentNotification)
    closeMenuNotifications()

    if (currentEstablishment) {
      void navigate({
        to: '/dashboard/$slug/notifications',
        params: { slug: currentEstablishment.slug },
        search: { notification: appointmentNotification.id },
      })

      return
    }

    void navigate({
      to: '/notifications',
      search: {
        establishment: notificationsEstablishmentId,
        notification: appointmentNotification.id,
      },
    })
  }

  const deleteMenuAppointmentNotification = (notificationId: string) => {
    const canDeleteAppointmentNotification =
      organizationId !== null && !isPendingDeleteAppointmentNotification

    if (!canDeleteAppointmentNotification) {
      return
    }

    deleteAppointmentNotification(
      {
        organizationId,
        establishmentId: notificationsEstablishmentId,
        notificationId,
      },
      {
        onError: (deleteAppointmentNotificationError) => {
          toaster.error({
            title: 'Não foi possível excluir a notificação',
            description: deleteAppointmentNotificationError.message,
          })
        },
      },
    )
  }

  return {
    isMenuNotificationsOpen,
    currentEstablishmentSlug: currentEstablishment?.slug,
    notificationsEstablishmentId,
    menuAppointmentNotifications,
    hasMenuAppointmentNotifications,
    hasNoMenuAppointmentNotifications,
    hasUnreadAppointmentNotifications,
    appointmentNotificationsUnreadBadge,
    menuNotificationsCurrentTime,
    changeMenuNotificationsOpen,
    closeMenuNotifications,
    openMenuAppointmentNotification,
    deleteMenuAppointmentNotification,
  }
}
