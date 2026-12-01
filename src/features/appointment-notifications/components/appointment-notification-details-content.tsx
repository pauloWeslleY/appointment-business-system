import {
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Flex,
  For,
  HStack,
  Icon,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'
import { ArrowDownIcon, ArrowRightIcon, BellIcon } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

import { useAppointmentNotificationDetails } from '../hooks/use-appointment-notification-details'

interface AppointmentNotificationDetailsContentProps {
  establishmentId: string
  establishmentSlug?: string
}

const AppointmentNotificationDetailsContent = ({
  establishmentId,
  establishmentSlug,
}: AppointmentNotificationDetailsContentProps) => {
  const {
    appointmentNotificationDetails,
    appointmentNotificationDetailsError,
    isLoadingAppointmentNotificationDetails,
    isAppointmentNotificationRead,
    isPendingUnreadAppointmentNotification,
    appointmentNotificationTypeBadge,
    appointmentNotificationColorPalette,
    appointmentNotificationTitle,
    appointmentNotificationOrigin,
    appointmentScheduleDay,
    appointmentScheduleTimeRange,
    previousAppointmentScheduleDay,
    previousAppointmentScheduleTimeRange,
    hasPreviousAppointmentSchedule,
    customerInitials,
    customerContactDescription,
    appointmentNotificationWhatsAppLink,
    appointmentAgendaDate,
    retryAppointmentNotificationDetails,
    markAppointmentNotificationAsUnread,
  } = useAppointmentNotificationDetails(establishmentId)

  if (isLoadingAppointmentNotificationDetails) {
    return (
      <Stack gap="4">
        <Skeleton h="28px" w="160px" rounded="full" />
        <Skeleton h="36px" w="70%" rounded="lg" />
        <Skeleton h="96px" rounded="xl" />
        <Skeleton h="72px" rounded="xl" />
      </Stack>
    )
  }

  if (appointmentNotificationDetailsError) {
    return (
      <Alert.Root status="error" rounded="lg">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Não foi possível carregar a notificação</Alert.Title>
          <Alert.Description>
            {appointmentNotificationDetailsError.message}
          </Alert.Description>
        </Alert.Content>
        <Button
          size="sm"
          rounded="lg"
          onClick={retryAppointmentNotificationDetails}
        >
          Tentar novamente
        </Button>
      </Alert.Root>
    )
  }

  if (!appointmentNotificationDetails) {
    return null
  }

  return (
    <Stack gap="6" colorPalette={appointmentNotificationColorPalette}>
      <Stack gap="2">
        <Badge
          alignSelf="flex-start"
          rounded="full"
          px="3"
          py="1"
          variant="subtle"
        >
          <Icon as={BellIcon} boxSize="3.5" />
          {appointmentNotificationTypeBadge}
        </Badge>
        <Text textStyle={{ base: 'xl', md: '2xl' }} fontWeight="bold">
          {appointmentNotificationTitle}
        </Text>
        <Text textStyle="sm" color="fg.muted">
          {appointmentNotificationOrigin}
        </Text>
      </Stack>

      <Flex
        direction={{ base: 'column', md: 'row' }}
        align={{ base: 'stretch', md: 'center' }}
        gap="3"
      >
        {hasPreviousAppointmentSchedule && (
          <Box
            flex="1"
            p="4"
            rounded="xl"
            borderWidth="1px"
            borderStyle="dashed"
            borderColor="border.emphasized"
          >
            <Text
              textStyle="xs"
              fontWeight="bold"
              color="fg.muted"
              textTransform="uppercase"
            >
              Horário anterior
            </Text>
            <Text
              fontWeight="semibold"
              color="fg.muted"
              textDecoration="line-through"
            >
              {previousAppointmentScheduleDay}
            </Text>
            <Text textStyle="sm" color="fg.muted" textDecoration="line-through">
              {previousAppointmentScheduleTimeRange}
            </Text>
          </Box>
        )}

        {hasPreviousAppointmentSchedule && (
          <Icon
            as={ArrowRightIcon}
            boxSize="5"
            color="colorPalette.fg"
            alignSelf="center"
            hideBelow="md"
          />
        )}

        {hasPreviousAppointmentSchedule && (
          <Icon
            as={ArrowDownIcon}
            boxSize="5"
            color="colorPalette.fg"
            alignSelf="center"
            hideFrom="md"
          />
        )}

        <Box
          flex="1"
          p="4"
          rounded="xl"
          borderWidth="1px"
          borderColor="colorPalette.emphasized"
          bg="colorPalette.subtle"
        >
          <Text
            textStyle="xs"
            fontWeight="bold"
            color="colorPalette.fg"
            textTransform="uppercase"
          >
            {hasPreviousAppointmentSchedule ? 'Novo horário' : 'Horário'}
          </Text>
          <Text textStyle="lg" fontWeight="bold">
            {appointmentScheduleDay}
          </Text>
          <Text textStyle="sm">{appointmentScheduleTimeRange}</Text>
        </Box>
      </Flex>

      <SimpleGrid columns={{ base: 1, md: 3 }} gap="3">
        <For
          each={[
            {
              label: 'Serviço',
              value: appointmentNotificationDetails.serviceName,
            },
            {
              label: 'Profissional',
              value:
                appointmentNotificationDetails.professionalName ??
                'Sem profissional',
            },
            {
              label: 'Duração',
              value: `${appointmentNotificationDetails.durationInMinutes} min`,
            },
          ]}
        >
          {(appointmentInformation) => (
            <Box
              key={appointmentInformation.label}
              p="4"
              rounded="xl"
              bg="bg.muted"
            >
              <Text textStyle="xs" color="fg.muted">
                {appointmentInformation.label}
              </Text>
              <Text fontWeight="semibold">{appointmentInformation.value}</Text>
            </Box>
          )}
        </For>
      </SimpleGrid>

      <Card.Root variant="outline" rounded="xl">
        <Card.Body>
          <HStack gap="4">
            <Avatar.Root size="lg" colorPalette="teal">
              <Avatar.Fallback>{customerInitials}</Avatar.Fallback>
            </Avatar.Root>
            <Stack gap="0" minW="0">
              <Text fontWeight="semibold" truncate>
                {appointmentNotificationDetails.customerName}
              </Text>
              <Text textStyle="sm" color="fg.muted">
                {customerContactDescription}
              </Text>
            </Stack>
          </HStack>
        </Card.Body>
      </Card.Root>

      {appointmentNotificationDetails.cancellationReason && (
        <Alert.Root status="warning" rounded="lg">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Motivo do cancelamento</Alert.Title>
            <Alert.Description>
              {appointmentNotificationDetails.cancellationReason}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      <Flex
        gap="3"
        wrap="wrap"
        direction={{ base: 'column', md: 'row' }}
        pt="4"
        borderTopWidth="1px"
        borderColor="border.muted"
      >
        {establishmentSlug && (
          <Button asChild rounded="lg" colorPalette="teal">
            <Link
              to="/dashboard/$slug/appointment"
              params={{ slug: establishmentSlug }}
              search={{
                from: appointmentAgendaDate,
                to: appointmentAgendaDate,
              }}
            >
              Abrir na agenda
            </Link>
          </Button>
        )}

        {appointmentNotificationWhatsAppLink && (
          <Button asChild rounded="lg" variant="outline">
            <a
              href={appointmentNotificationWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon as={FaWhatsapp} boxSize="4" />
              Enviar mensagem ao cliente
            </a>
          </Button>
        )}

        {isAppointmentNotificationRead && (
          <Button
            rounded="lg"
            variant="ghost"
            loading={isPendingUnreadAppointmentNotification}
            onClick={markAppointmentNotificationAsUnread}
          >
            Marcar como não lida
          </Button>
        )}
      </Flex>
    </Stack>
  )
}

export default AppointmentNotificationDetailsContent
