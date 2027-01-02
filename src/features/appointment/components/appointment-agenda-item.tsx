import {
  Badge,
  Button,
  Grid,
  HStack,
  Icon,
  SimpleGrid,
  Stack,
  Text,
  VStack,
} from '@chakra-ui/react'
import { CheckIcon } from 'lucide-react'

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
      templateColumns={{ base: 'minmax(0, 1fr)', md: '100px minmax(0, 1fr)' }}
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
        borderRightWidth={{ base: '0', md: '3px' }}
        borderColor={{
          _light: `${appointmentStatusColor}.300`,
          _dark: `${appointmentStatusColor}.500`,
        }}
      >
        <Text
          fontSize="xl"
          fontWeight="bold"
          lineHeight="short"
          color={{ _light: 'primary.600', _dark: 'primary.200' }}
        >
          {appointmentStartTime}
        </Text>
        <Text fontSize="sm" color={{ _light: 'gray.500', _dark: 'gray.400' }}>
          {appointmentDuration}
        </Text>
      </Stack>

      <SimpleGrid
        flex="1"
        columns={{ base: 1, md: 2, xl: 3 }}
        alignItems="center"
        gap={{ base: '3', xl: '2' }}
        css={{
          '& .service-info': {
            spaceY: 1.5,
          },
        }}
      >
        <div className="service-info">
          <Text
            truncate
            fontWeight="semibold"
            color={{ _light: 'sea.700', _dark: 'sea.400' }}
          >
            {appointmentSummary.service.name}
          </Text>

          <Text fontSize="sm" color={{ _light: 'gray.500', _dark: 'gray.400' }}>
            {appointmentSummary.service.price}
          </Text>
        </div>

        <VStack align="flex-start" gap="2">
          <AppointmentCustomerInfo
            name={appointmentSummary.customer.name}
            phoneNumber={appointmentSummary.customer.phoneNumber}
          />

          <Text
            css={{
              '& strong': {
                fontSize: 'sm',
                letterSpacing: 'wider',
                fontWeight: 'medium',
                color: { _light: 'sea.700', _dark: 'sea.400' },
              },
            }}
          >
            <strong>Profissional(a):</strong>
            <Text
              as="span"
              fontSize="xs"
              fontWeight="semibold"
              letterSpacing="wider"
              ml="1.5"
              color={{ _light: 'gray.700', _dark: 'gray.200' }}
            >
              {appointmentSummary.professionalName}
            </Text>
          </Text>
        </VStack>

        <HStack
          justify="flex-end"
          gap="3"
          flexShrink="0"
          flexWrap="wrap"
          gridColumn={{ md: '1 / -1', xl: 'auto' }}
        >
          <Stack justify="center" align="center">
            <Badge
              px="3"
              size="sm"
              rounded="md"
              variant="surface"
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
                <Icon as={CheckIcon} boxSize="4" />
                {appointmentStatusAction.label}
              </Button>
            )}
          </Stack>

          <MenuCardAppointment appointment={appointment} />
        </HStack>
      </SimpleGrid>
    </Grid>
  )
}

export default AppointmentAgendaItem
