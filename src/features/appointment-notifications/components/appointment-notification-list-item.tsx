import { Box, chakra, Flex, HStack, Icon, Stack, Text } from '@chakra-ui/react'
import type { Dayjs } from 'dayjs'
import { CheckIcon, ChevronRightIcon } from 'lucide-react'
import { motion } from 'motion/react'

import { useAppointmentNotificationListItem } from '../hooks/use-appointment-notification-list-item'
import type { AppointmentNotificationApiResponse } from '../types/appointment-notification.api.type'

const MotionAppointmentNotificationRow = chakra(motion.div)

interface AppointmentNotificationListItemProps {
  appointmentNotification: AppointmentNotificationApiResponse
  notificationsCurrentTime: Dayjs
  isSelectedAppointmentNotification: boolean
  isSwipeToReadEnabled: boolean
  onOpenAppointmentNotification: (
    appointmentNotification: AppointmentNotificationApiResponse,
  ) => void
  onMarkAppointmentNotificationAsRead: (
    appointmentNotification: AppointmentNotificationApiResponse,
  ) => void
}

const AppointmentNotificationListItem = ({
  appointmentNotification,
  notificationsCurrentTime,
  isSelectedAppointmentNotification,
  isSwipeToReadEnabled,
  onOpenAppointmentNotification,
  onMarkAppointmentNotificationAsRead,
}: AppointmentNotificationListItemProps) => {
  const {
    isUnreadAppointmentNotification,
    appointmentNotificationColorPalette,
    appointmentNotificationElapsedTime,
    appointmentNotificationSummary,
    markAppointmentNotificationAsReadBySwipe,
  } = useAppointmentNotificationListItem(
    appointmentNotification,
    notificationsCurrentTime,
    onMarkAppointmentNotificationAsRead,
  )

  return (
    <Box
      position="relative"
      overflow="hidden"
      borderBottomWidth="1px"
      borderColor="border.muted"
    >
      {isSwipeToReadEnabled && (
        <Flex
          position="absolute"
          insetY="0"
          right="0"
          w="120px"
          direction="column"
          align="center"
          justify="center"
          gap="1"
          bg="teal.700"
          color="white"
          fontSize="sm"
          fontWeight="semibold"
        >
          <Icon as={CheckIcon} boxSize="5" />
          Marcar lida
        </Flex>
      )}

      <MotionAppointmentNotificationRow
        position="relative"
        bg={isSelectedAppointmentNotification ? 'bg.muted' : 'bg.panel'}
        cursor="pointer"
        drag={isSwipeToReadEnabled ? 'x' : false}
        dragConstraints={{ left: -120, right: 0 }}
        dragElastic={0.1}
        dragSnapToOrigin
        onDragEnd={markAppointmentNotificationAsReadBySwipe}
        role="button"
        tabIndex={0}
        aria-label={`Abrir notificação de ${appointmentNotification.customerName}`}
        onClick={() => onOpenAppointmentNotification(appointmentNotification)}
        onKeyDown={(keyboardEvent) => {
          if (keyboardEvent.key === 'Enter') {
            onOpenAppointmentNotification(appointmentNotification)
          }
        }}
        _hover={{ bg: 'bg.muted' }}
      >
        <HStack gap="3" px="4" py="3.5" align="stretch">
          <Box
            w="1"
            flexShrink="0"
            rounded="full"
            colorPalette={appointmentNotificationColorPalette}
            bg={
              isUnreadAppointmentNotification
                ? 'colorPalette.solid'
                : 'colorPalette.muted'
            }
          />

          <Stack gap="0.5" flex="1" minW="0">
            <HStack justify="space-between" gap="2">
              <Text
                truncate
                fontWeight={isUnreadAppointmentNotification ? 'bold' : 'medium'}
                color={isUnreadAppointmentNotification ? 'fg' : 'fg.muted'}
              >
                {appointmentNotification.customerName}
              </Text>
              <Text textStyle="xs" color="fg.muted" flexShrink="0">
                {appointmentNotificationElapsedTime}
              </Text>
            </HStack>

            <Text truncate textStyle="sm" color="fg.muted">
              {appointmentNotificationSummary}
            </Text>
          </Stack>

          <Icon
            as={ChevronRightIcon}
            boxSize="4"
            color="fg.subtle"
            alignSelf="center"
            hideFrom="lg"
          />
        </HStack>
      </MotionAppointmentNotificationRow>
    </Box>
  )
}

export default AppointmentNotificationListItem
