import {
  Button,
  Circle,
  Flex,
  Float,
  For,
  Icon,
  IconButton,
  Menu,
  Portal,
  Separator,
  Text,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { BellIcon, XIcon } from 'lucide-react'

import AppointmentNotificationToaster from '@/features/appointment-notifications/components/appointment-notification-toaster'
import MenuAppointmentNotificationItem from '@/features/appointment-notifications/components/menu-appointment-notification-item'
import { useMenuAppointmentNotifications } from '@/features/appointment-notifications/hooks/use-menu-appointment-notifications'
import { contentCss } from '@/theme/styles/global-styles'

interface MenuNotificationsProps {
  establishment?: {
    id: string
    slug: string
  }
}

const MenuNotifications = ({ establishment }: MenuNotificationsProps) => {
  const {
    isMenuNotificationsOpen,
    currentEstablishmentSlug,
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
  } = useMenuAppointmentNotifications(establishment)

  return (
    <>
      <Menu.Root
        positioning={{ placement: 'bottom-end' }}
        open={isMenuNotificationsOpen}
        onOpenChange={(menuOpenChange) =>
          changeMenuNotificationsOpen(menuOpenChange.open)
        }
      >
        <Menu.Trigger asChild>
          <IconButton
            aria-label="Notifications"
            variant="ghost"
            size="sm"
            rounded="full"
            focusRing="outside"
          >
            <Icon as={BellIcon} boxSize="5" />
            {hasUnreadAppointmentNotifications && (
              <Float>
                <Circle size="4" bg="red.600" color="white" fontSize="xs">
                  {appointmentNotificationsUnreadBadge}
                </Circle>
              </Float>
            )}
          </IconButton>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content css={contentCss} shadow="md" minW="400px">
              <Flex align="center" justify="space-between" px="2" py="3.5">
                <Text>Notificações</Text>

                <IconButton
                  aria-label="Fechar notificações"
                  size="2xs"
                  variant="ghost"
                  rounded="full"
                  onClick={closeMenuNotifications}
                >
                  <Icon as={XIcon} boxSize="4" />
                </IconButton>
              </Flex>

              <Separator
                w="full"
                orientation="horizontal"
                mb="2"
                borderColor={{ _light: 'gray.200', _dark: 'secondary.500/20' }}
              />

              {hasMenuAppointmentNotifications && (
                <For each={menuAppointmentNotifications}>
                  {(appointmentNotification) => (
                    <MenuAppointmentNotificationItem
                      key={appointmentNotification.id}
                      appointmentNotification={appointmentNotification}
                      menuNotificationsCurrentTime={
                        menuNotificationsCurrentTime
                      }
                      onOpenAppointmentNotification={
                        openMenuAppointmentNotification
                      }
                      onDeleteAppointmentNotification={
                        deleteMenuAppointmentNotification
                      }
                    />
                  )}
                </For>
              )}

              {hasNoMenuAppointmentNotifications && (
                <Text fontSize="sm" color="muted" px="2" py="3">
                  Nenhuma notificação
                </Text>
              )}

              <Separator
                w="full"
                orientation="horizontal"
                my="2"
                borderColor={{ _light: 'gray.200', _dark: 'secondary.500/20' }}
              />

              <Button asChild size="xs" w="full" rounded="lg" variant="surface">
                {currentEstablishmentSlug ? (
                  <Link
                    to="/dashboard/$slug/notifications"
                    params={{ slug: currentEstablishmentSlug }}
                    onClick={closeMenuNotifications}
                  >
                    Ver todas
                  </Link>
                ) : (
                  <Link
                    to="/notifications"
                    search={{ establishment: notificationsEstablishmentId }}
                    onClick={closeMenuNotifications}
                  >
                    Ver todas
                  </Link>
                )}
              </Button>
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>

      <AppointmentNotificationToaster />
    </>
  )
}

export default MenuNotifications
