import {
  Badge,
  Button,
  // Flex,
  Grid,
  HStack,
  Icon,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react'
import { Check } from 'lucide-react'

import { useAppointmentAgendaItem } from '../hooks/use-appointment-agenda-item'
import { appointmentStatusLabel } from '../types/appointment-status.type'
import type { GetAppointmentByEstablishmentModel } from '../types/get-appointment-by-establishment.model'
import AppointmentCustomerInfo from './appointment-customer-info'
import MenuCardAppointment from './menu-card-appointment'

interface AppointmentAgendaItemProps {
  appointment: GetAppointmentByEstablishmentModel
}

const AppointmentAgendaItem = ({ appointment }: AppointmentAgendaItemProps) => {
  const {
    appointmentStatusAction,
    appointmentStatusColor,
    appointmentStartTime,
    appointmentDuration,
    appointmentSummary,
    isUpdatingAppointmentStatus,
    applyAppointmentStatusAction,
  } = useAppointmentAgendaItem(appointment)

  return (
    <Grid
      templateColumns={{ base: '1fr', md: '100px 1fr' }}
      as="li"
      py="4"
      px={{ base: '4', md: '6' }}
      gap={{ base: '3', md: '6' }}
      _notLast={{
        borderBottomWidth: '1px',
        borderColor: { _light: 'gray.300', _dark: 'secondary.500/20' },
      }}
    >
      <Stack
        gap="0"
        color={{ _light: 'gray.700', _dark: 'gray.200' }}
        pe={{ base: '0', md: '6' }}
        borderRightWidth={{ base: '0', md: '1px' }}
        borderColor={{ _light: 'gray.300', _dark: 'secondary.500/20' }}
      >
        <Text fontSize="xl" fontWeight="bold" lineHeight="short">
          {appointmentStartTime}
        </Text>
        <Text fontSize="sm" color={{ _light: 'gray.500', _dark: 'gray.400' }}>
          {appointmentDuration}
        </Text>
      </Stack>

      <SimpleGrid
        flex="1"
        columns={{ base: 1, md: 4 }}
        alignItems="center"
        gap="0"
      >
        <div>
          <Text
            truncate
            fontWeight="semibold"
            color={{ _light: 'sea.700', _dark: 'sea.200' }}
          >
            {appointmentSummary.service.name}
          </Text>
          <Badge size="sm" rounded="md" variant="outline" colorPalette="gray">
            {appointmentSummary.service.price}
          </Badge>
        </div>

        <AppointmentCustomerInfo
          name={appointmentSummary.customer.name}
          phoneNumber={appointmentSummary.customer.phoneNumber}
          orientation="vertical"
        />

        <Text
          css={{
            '& strong': {
              letterSpacing: 'wider',
              fontWeight: 'medium',
              color: { _light: 'sea.700', _dark: 'sea.200' },
            },
          }}
        >
          <strong>Profissional(a)</strong>
          <Text
            as="span"
            display="block"
            fontSize="xs"
            fontWeight="semibold"
            letterSpacing="wider"
            color={{ _light: 'navy.700', _dark: 'navy.200' }}
          >
            {appointmentSummary.professionalName}
          </Text>
        </Text>

        <HStack
          justify="flex-end"
          gap="3"
          flexShrink="0"
          ms={{ base: 'auto', md: '0' }}
        >
          <Badge
            px="3"
            size="sm"
            rounded="lg"
            variant="subtle"
            colorPalette={appointmentStatusColor}
          >
            {appointmentStatusLabel[appointment.status]}
          </Badge>

          {appointmentStatusAction && (
            <Button
              colorPalette={appointmentStatusAction.color}
              size="2xs"
              variant="ghost"
              rounded="lg"
              minW="28"
              loading={isUpdatingAppointmentStatus}
              onClick={applyAppointmentStatusAction}
            >
              <Icon as={Check} boxSize="4" />
              {appointmentStatusAction.label}
            </Button>
          )}

          <MenuCardAppointment appointment={appointment} />
        </HStack>
      </SimpleGrid>
    </Grid>
  )
}

export default AppointmentAgendaItem
