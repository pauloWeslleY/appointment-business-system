import {
  Badge,
  Box,
  Button,
  Card,
  Flex,
  HStack,
  Icon,
  Separator,
  Stack,
  Text,
} from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import dayjs from 'dayjs'
import { CalendarIcon, ClockIcon, HourglassIcon } from 'lucide-react'

import { cardCss } from '@/theme/styles/global-styles'

import { getBadgeAppointmentColor } from '../constants/get-badge-appointment-color'
import { useCardAppointment } from '../hooks/use-card-appointment'
import { appointmentStatusLabel } from '../types/appointment-status.type'
import type { GetAppointmentByEstablishmentModel } from '../types/get-appointment-by-establishment.model'
import AppointmentCustomerInfo from './appointment-customer-info'
import MenuCardAppointment from './menu-card-appointment'

dayjs.locale('pt-br')

interface CardAppointmentProps {
  appointment: GetAppointmentByEstablishmentModel
}

const establishmentPage = getRouteApi('/_app/_authenticated/dashboard/$slug')

const CardAppointment = ({ appointment }: CardAppointmentProps) => {
  const { establishment } = establishmentPage.useLoaderData()
  const {
    appointmentSummary,
    appointmentDuration,
    appointmentStatusColor,
    appointmentStatusAction,
    formatAppointmentDate,
    isUpdatingAppointmentStatus,
    applyAppointmentStatusAction,
  } = useCardAppointment(appointment, establishment)

  return (
    <Card.Root
      variant="subtle"
      display="flex"
      flexDir="column"
      justifyContent="center"
      alignItems="center"
      css={cardCss}
      borderLeftWidth="4px"
      borderLeftColor={{
        _light: `${appointmentStatusColor}.500`,
        _dark: `${appointmentStatusColor}.600`,
      }}
      outlineWidth="2px"
      outlineStyle="solid"
      outlineColor={{ _light: 'gray.200', _dark: 'secondary.500/30' }}
    >
      <Card.Header
        w="full"
        display="flex"
        flexDir="row"
        alignItems="center"
        justifyContent="space-between"
        p="0"
        mb="2"
        css={{
          '& h3': {
            color: { _light: 'sea.500', _dark: 'sea.300' },
            letterSpacing: 'wider',
            fontWeight: 'medium',
            minW: '0',
            overflowWrap: 'anywhere',
          },
        }}
      >
        <h3>{appointment.serviceName}</h3>
        <MenuCardAppointment appointment={appointment} />
      </Card.Header>
      <Card.Body p="0" w="full" display="flex" flexDir="column" flex="1">
        <Box spaceY="2" w="full" flex="1">
          <Stack direction="row" gap="2">
            <HStack color={{ _light: 'gray.600', _dark: 'gray.400' }}>
              <Icon as={CalendarIcon} boxSize="4" />
              <Text fontSize="sm" letterSpacing="wide" lineHeight="shorter">
                {formatAppointmentDate.date}
              </Text>
            </HStack>

            <HStack color={{ _light: 'gray.600', _dark: 'gray.400' }}>
              <Icon as={ClockIcon} boxSize="4" />
              <Text fontSize="sm" letterSpacing="wide" lineHeight="shorter">
                {formatAppointmentDate.time}
              </Text>
            </HStack>
          </Stack>

          <HStack color={{ _light: 'gray.600', _dark: 'gray.400' }}>
            <Text fontSize="sm" letterSpacing="wide" lineHeight="shorter">
              {appointmentSummary.service.price}
            </Text>

            <Flex gap="1" align="center">
              <Icon>
                <HourglassIcon size={14} aria-hidden="true" />
              </Icon>
              <Text fontSize="sm" letterSpacing="wide" lineHeight="shorter">
                {appointmentDuration}
              </Text>
            </Flex>
          </HStack>

          <AppointmentCustomerInfo
            name={appointment.customerName}
            phoneNumber={appointmentSummary.customer.phoneNumber}
            orientation="horizontal"
          />
        </Box>

        <Separator
          my="2"
          orientation="horizontal"
          borderColor={{ _light: 'gray.200', _dark: 'secondary.500/20' }}
        />

        <HStack align="center" justify="space-between" w="full" flexWrap="wrap">
          <Badge
            rounded="lg"
            variant="outline"
            colorPalette={getBadgeAppointmentColor[appointment.status]}
            w="fit-content"
          >
            {appointmentStatusLabel[appointment.status]}
          </Badge>

          {appointmentStatusAction && (
            <Button
              colorPalette={appointmentStatusAction.color}
              size="2xs"
              variant="surface"
              rounded="lg"
              minW="28"
              loading={isUpdatingAppointmentStatus}
              onClick={applyAppointmentStatusAction}
            >
              {appointmentStatusAction.label}
            </Button>
          )}
        </HStack>
      </Card.Body>
    </Card.Root>
  )
}

export default CardAppointment
