import { defineStyle, For, Tabs, Text } from '@chakra-ui/react'

import {
  APPOINTMENT_NOTIFICATION_FILTERS,
  appointmentNotificationFilterColorPalette,
  appointmentNotificationFilterLabel,
  appointmentNotificationFilterShortLabel,
  type AppointmentNotificationFilterValue,
} from '../types/appointment-notification-filter.type'

interface AppointmentNotificationFilterTabsProps {
  appointmentNotificationFilter: AppointmentNotificationFilterValue
  onChangeAppointmentNotificationFilter: (
    selectedFilter: AppointmentNotificationFilterValue,
  ) => void
}

const applyStyleAppointmentNotificationFilterTab = (color: string) => {
  return defineStyle({
    shadow: 'sm',
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: `${color}.500/40`,
  })
}

const AppointmentNotificationFilterTabs = ({
  appointmentNotificationFilter,
  onChangeAppointmentNotificationFilter,
}: AppointmentNotificationFilterTabsProps) => {
  return (
    <Tabs.Root
      size="sm"
      variant="subtle"
      colorPalette="secondary"
      fitted
      value={appointmentNotificationFilter}
      onValueChange={(selectedTab) => {
        const selectedFilter = APPOINTMENT_NOTIFICATION_FILTERS.find(
          (notificationFilter) => notificationFilter === selectedTab.value,
        )

        if (selectedFilter) {
          onChangeAppointmentNotificationFilter(selectedFilter)
        }
      }}
    >
      <Tabs.List w="full" gap="1">
        <For each={APPOINTMENT_NOTIFICATION_FILTERS}>
          {(notificationFilter) => (
            <Tabs.Trigger
              key={notificationFilter}
              value={notificationFilter}
              rounded="lg"
              px="2"
              minW="0"
              colorPalette={
                appointmentNotificationFilterColorPalette[notificationFilter]
              }
              _selected={applyStyleAppointmentNotificationFilterTab(
                appointmentNotificationFilterColorPalette[notificationFilter],
              )}
            >
              <Text as="span" truncate hideBelow="md" hideFrom="lg">
                {appointmentNotificationFilterLabel[notificationFilter]}
              </Text>
              <Text as="span" truncate display={{ md: 'none', lg: 'inline' }}>
                {appointmentNotificationFilterShortLabel[notificationFilter]}
              </Text>
            </Tabs.Trigger>
          )}
        </For>
      </Tabs.List>
    </Tabs.Root>
  )
}

export default AppointmentNotificationFilterTabs
