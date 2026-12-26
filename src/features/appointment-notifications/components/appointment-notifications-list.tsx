import {
  Alert,
  Badge,
  Box,
  Button,
  Card,
  EmptyState,
  For,
  Heading,
  HStack,
  Skeleton,
  Stack,
  Text,
  VStack,
} from '@chakra-ui/react'
import { BellOffIcon } from 'lucide-react'

import { cardSectionCss } from '@/theme/styles/global-styles'

import { useAppointmentNotificationsList } from '../hooks/use-appointment-notifications-list'
import { useAppointmentNotificationsUnreadCount } from '../hooks/use-appointment-notifications-unread-count'
import AppointmentNotificationFilterTabs from './appointment-notification-filter-tabs'
import AppointmentNotificationListItem from './appointment-notification-list-item'

interface AppointmentNotificationsListProps {
  establishmentId: string
  isSwipeToReadEnabled: boolean
}

const AppointmentNotificationsList = ({
  establishmentId,
  isSwipeToReadEnabled,
}: AppointmentNotificationsListProps) => {
  const {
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
  } = useAppointmentNotificationsList(establishmentId)
  const {
    appointmentNotificationsUnreadCount,
    hasUnreadAppointmentNotifications,
  } = useAppointmentNotificationsUnreadCount(establishmentId)

  const hasNoAppointmentNotifications =
    !isLoadingAppointmentNotifications &&
    !appointmentNotificationsError &&
    !hasAppointmentNotifications

  return (
    <Card.Root variant="outline" css={cardSectionCss} overflow="hidden">
      <Card.Header gap="4" pb="4">
        <HStack justify="space-between" gap="3">
          <Heading size="lg">Notificações</Heading>

          {hasUnreadAppointmentNotifications && (
            <Badge colorPalette="blue" variant="subtle" rounded="full">
              {appointmentNotificationsUnreadCount} não lidas
            </Badge>
          )}
        </HStack>

        <AppointmentNotificationFilterTabs
          appointmentNotificationFilter={appointmentNotificationFilter}
          onChangeAppointmentNotificationFilter={
            changeAppointmentNotificationFilter
          }
        />
      </Card.Header>

      <Card.Body p="0">
        {appointmentNotificationsError && (
          <Box p="4">
            <Alert.Root status="error" rounded="lg">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>
                  Não foi possível carregar as notificações
                </Alert.Title>
                <Alert.Description>
                  {appointmentNotificationsError.message}
                </Alert.Description>
              </Alert.Content>
              <Button
                size="sm"
                rounded="lg"
                onClick={retryAppointmentNotifications}
              >
                Tentar novamente
              </Button>
            </Alert.Root>
          </Box>
        )}

        {isLoadingAppointmentNotifications && (
          <Stack gap="2" p="4">
            <For each={['first', 'second', 'third', 'fourth']}>
              {(notificationPlaceholder) => (
                <Skeleton key={notificationPlaceholder} h="64px" rounded="lg" />
              )}
            </For>
          </Stack>
        )}

        {hasNoAppointmentNotifications && (
          <EmptyState.Root size="sm">
            <EmptyState.Content>
              <EmptyState.Indicator>
                <BellOffIcon />
              </EmptyState.Indicator>
              <VStack textAlign="center">
                <EmptyState.Title>Nenhuma notificação</EmptyState.Title>
                <EmptyState.Description>
                  Novos agendamentos, reagendamentos e cancelamentos aparecem
                  aqui.
                </EmptyState.Description>
              </VStack>
            </EmptyState.Content>
          </EmptyState.Root>
        )}

        {hasAppointmentNotifications && (
          <Box>
            <For each={appointmentNotifications}>
              {(appointmentNotification) => (
                <AppointmentNotificationListItem
                  key={appointmentNotification.id}
                  appointmentNotification={appointmentNotification}
                  notificationsCurrentTime={notificationsCurrentTime}
                  isSelectedAppointmentNotification={
                    appointmentNotification.id ===
                    selectedAppointmentNotificationId
                  }
                  isSwipeToReadEnabled={isSwipeToReadEnabled}
                  onOpenAppointmentNotification={openAppointmentNotification}
                  onMarkAppointmentNotificationAsRead={
                    markAppointmentNotificationAsRead
                  }
                />
              )}
            </For>
          </Box>
        )}

        {hasMoreAppointmentNotifications && (
          <Box p="4" textAlign="center">
            <Button
              size="sm"
              rounded="lg"
              variant="subtle"
              loading={isLoadingMoreAppointmentNotifications}
              onClick={loadMoreAppointmentNotifications}
            >
              Carregar mais
            </Button>
          </Box>
        )}

        {isSwipeToReadEnabled && hasAppointmentNotifications && (
          <Text textStyle="xs" color="fg.muted" textAlign="center" p="4">
            Deslize para a esquerda para marcar como lida · toque para ver o
            detalhe
          </Text>
        )}
      </Card.Body>
    </Card.Root>
  )
}

export default AppointmentNotificationsList
