import { Badge, Box, Flex, For, Stack, Text } from '@chakra-ui/react'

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

      <Stack
        as="ol"
        gap="4"
        ms="1.5"
        ps="5"
        borderStartWidth="1px"
        borderColor={{ _light: 'gray.200', _dark: 'slate.800' }}
      >
        <For each={customerAppointmentMonth.appointments}>
          {(customerAppointment) => (
            <Flex
              as="li"
              key={customerAppointment.id}
              position="relative"
              justify="space-between"
              align="flex-start"
              gap="3"
            >
              <Box
                position="absolute"
                insetStart="-6"
                top="1.5"
                boxSize="2.5"
                rounded="full"
                bg={customerAppointment.statusDotColor}
              />

              <Stack gap="0.5" minW="0">
                <Text fontWeight="semibold">{customerAppointment.title}</Text>
                <Text textStyle="sm" color="app.fgMuted">
                  {customerAppointment.description}
                </Text>
              </Stack>

              <Badge
                size="sm"
                rounded="lg"
                variant="surface"
                colorPalette={customerAppointment.statusTextColor}
              >
                {customerAppointment.statusLabel}
              </Badge>
            </Flex>
          )}
        </For>
      </Stack>
    </Stack>
  )
}

export default CustomerAppointmentTimelineMonth
