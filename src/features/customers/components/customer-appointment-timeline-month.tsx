import { Badge, Flex, For, Stack, Text, Timeline } from '@chakra-ui/react'

import type { CustomerAppointmentTimelineMonth as CustomerAppointmentTimelineMonthData } from '../types/customer-appointment-timeline.type'

interface CustomerAppointmentTimelineMonthProps {
  customerAppointmentMonth: CustomerAppointmentTimelineMonthData
}

const CustomerAppointmentTimelineMonth = ({
  customerAppointmentMonth,
}: CustomerAppointmentTimelineMonthProps) => {
  return (
    <Stack gap="3">
      <Text
        textStyle="xs"
        fontWeight="semibold"
        letterSpacing="wider"
        textTransform="uppercase"
        color="app.fgMuted"
      >
        {customerAppointmentMonth.monthLabel}
      </Text>

      <Timeline.Root size="sm" variant="solid">
        <For each={customerAppointmentMonth.appointments}>
          {(customerAppointment) => (
            <Timeline.Item key={customerAppointment.id}>
              <Timeline.Connector>
                <Timeline.Separator
                  borderColor={{ _light: 'slate.200', _dark: 'slate.700' }}
                />
                <Timeline.Indicator
                  colorPalette={customerAppointment.statusColorPalette}
                  outlineColor={{
                    _light: `${customerAppointment.statusColorPalette}.500/30`,
                    _dark: `${customerAppointment.statusColorPalette}.400/40`,
                  }}
                />
              </Timeline.Connector>

              <Timeline.Content flex="1">
                <Flex justify="space-between" align="flex-start" gap="3">
                  <Stack gap="0.5" minW="0">
                    <Timeline.Title textStyle="sm" fontWeight="semibold">
                      {customerAppointment.title}
                    </Timeline.Title>
                    <Timeline.Description>
                      {customerAppointment.description}
                    </Timeline.Description>
                  </Stack>

                  <Badge
                    size="sm"
                    rounded="lg"
                    variant="surface"
                    flexShrink="0"
                    colorPalette={customerAppointment.statusColorPalette}
                  >
                    {customerAppointment.statusLabel}
                  </Badge>
                </Flex>
              </Timeline.Content>
            </Timeline.Item>
          )}
        </For>
      </Timeline.Root>
    </Stack>
  )
}

export default CustomerAppointmentTimelineMonth
