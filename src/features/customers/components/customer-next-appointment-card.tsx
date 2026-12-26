import { Flex, Stack, Text } from '@chakra-ui/react'

import { useCustomerNextAppointment } from '../hooks/use-customer-next-appointment'

const CustomerNextAppointmentCard = () => {
  const { customerNextAppointmentCard } = useCustomerNextAppointment()

  if (!customerNextAppointmentCard) {
    return null
  }

  return (
    <Flex
      align="center"
      gap="4"
      p="4"
      rounded="xl"
      borderWidth="1px"
      borderColor={{
        _light: 'teal.200',
        _dark: 'teal.500/30',
      }}
      bg={{
        _light: 'teal.50',
        _dark: 'teal.500/10',
      }}
    >
      <Stack
        gap="0"
        align="center"
        justify="center"
        minW="16"
        py="2"
        rounded="lg"
        bg={{
          _light: 'teal.500',
          _dark: 'teal.400',
        }}
        color={{
          _light: 'white',
          _dark: 'gray.950',
        }}
      >
        <Text textStyle="xs" fontWeight="semibold">
          {customerNextAppointmentCard.monthLabel}
        </Text>
        <Text textStyle="2xl" fontWeight="bold" lineHeight="1">
          {customerNextAppointmentCard.dayLabel}
        </Text>
      </Stack>

      <Stack gap="0.5" minW="0">
        <Text
          textStyle="xs"
          fontWeight="semibold"
          letterSpacing="wider"
          textTransform="uppercase"
          color={{ _light: 'teal.700', _dark: 'teal.300' }}
        >
          Próximo agendamento
        </Text>
        <Text textStyle="lg" fontWeight="semibold">
          {customerNextAppointmentCard.title}
        </Text>
        <Text textStyle="sm" color="app.fgMuted">
          {customerNextAppointmentCard.schedule}
        </Text>
      </Stack>
    </Flex>
  )
}

export default CustomerNextAppointmentCard
