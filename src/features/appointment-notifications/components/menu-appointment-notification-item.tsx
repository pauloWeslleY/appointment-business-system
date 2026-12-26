import {
  Box,
  chakra,
  Circle,
  Flex,
  Icon,
  IconButton,
  Menu,
  Text,
} from '@chakra-ui/react'
import type { Dayjs } from 'dayjs'
import { TrashIcon } from 'lucide-react'
import { motion } from 'motion/react'
import type { MouseEvent } from 'react'

import { useMenuAppointmentNotificationItem } from '../hooks/use-menu-appointment-notification-item'
import type { AppointmentNotificationApiResponse } from '../types/appointment-notification.api.type'

const NotificationsItem = chakra(Menu.Item, {
  className: 'notifications-item',
  base: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    rounded: 'lg',
    cursor: 'pointer',
    _hover: { bg: 'transparent' },
  },
})

interface MenuAppointmentNotificationItemProps {
  appointmentNotification: AppointmentNotificationApiResponse
  menuNotificationsCurrentTime: Dayjs
  onOpenAppointmentNotification: (
    appointmentNotification: AppointmentNotificationApiResponse,
  ) => void
  onDeleteAppointmentNotification: (notificationId: string) => void
}

const MenuAppointmentNotificationItem = ({
  appointmentNotification,
  menuNotificationsCurrentTime,
  onOpenAppointmentNotification,
  onDeleteAppointmentNotification,
}: MenuAppointmentNotificationItemProps) => {
  const {
    isUnreadAppointmentNotification,
    appointmentNotificationIcon,
    appointmentNotificationColorPalette,
    appointmentNotificationAction,
    appointmentNotificationDescription,
  } = useMenuAppointmentNotificationItem(
    appointmentNotification,
    menuNotificationsCurrentTime,
  )

  const deleteAppointmentNotification = (clickEvent: MouseEvent) => {
    clickEvent.stopPropagation()
    onDeleteAppointmentNotification(appointmentNotification.id)
  }

  return (
    <NotificationsItem
      value={appointmentNotification.id}
      closeOnSelect={false}
      asChild
      onSelect={() => onOpenAppointmentNotification(appointmentNotification)}
    >
      <motion.div initial="rest" whileHover="hover" animate="rest">
        <Flex
          flex="1"
          minW="0"
          justify="space-between"
          align="center"
          gap="3"
          py="2"
          px="1"
          rounded="lg"
          _hover={{
            bg: {
              _light: 'secondary.100',
              _dark: 'secondary.600',
            },
          }}
        >
          <Circle
            size="9"
            flexShrink="0"
            colorPalette={appointmentNotificationColorPalette}
            bg="colorPalette.subtle"
            color="colorPalette.fg"
          >
            <Icon as={appointmentNotificationIcon} boxSize="4" />
          </Circle>

          <Box flex="1" minW="0">
            <Text truncate>
              <Text as="span" fontWeight="semibold">
                {appointmentNotification.customerName}
              </Text>{' '}
              {appointmentNotificationAction}
            </Text>
            <Text fontSize="xs" color="muted" truncate>
              {appointmentNotificationDescription}
            </Text>
          </Box>

          {isUnreadAppointmentNotification && (
            <Circle size="2" bg="blue.600" flexShrink="0" />
          )}
        </Flex>

        <motion.div
          style={{
            overflow: 'hidden',
            display: 'flex',
            flexShrink: 0,
          }}
          variants={{
            rest: {
              width: 0,
              opacity: 0,
              scale: 0.6,
            },
            hover: {
              width: 'auto',
              opacity: 1,
              scale: 1,
            },
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 20,
          }}
        >
          <IconButton
            aria-label="Excluir notificação"
            colorPalette="red"
            size="2xs"
            variant="ghost"
            rounded="full"
            onClick={deleteAppointmentNotification}
          >
            <Icon as={TrashIcon} boxSize="4" />
          </IconButton>
        </motion.div>
      </motion.div>
    </NotificationsItem>
  )
}

export default MenuAppointmentNotificationItem
