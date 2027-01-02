import {
  Alert,
  Box,
  Button,
  EmptyState,
  For,
  Skeleton,
  Stack,
  VStack,
} from '@chakra-ui/react'
import { CalendarX2 } from 'lucide-react'

import ProfessionalAppointmentsPagination from '../components/professional-appointments-pagination'
import ProfessionalAppointmentsTable from '../components/professional-appointments-table'
import { useProfessionalAppointments } from '../hooks/use-professional-appointments'

const ProfessionalAppointmentsPage = () => {
  const {
    professionalAppointments,
    hasProfessionalAppointments,
    professionalAppointmentsEmptyTitle,
    professionalAppointmentsError,
    isLoadingProfessionalAppointments,
    retryProfessionalAppointments,
  } = useProfessionalAppointments()

  if (professionalAppointmentsError) {
    return (
      <Alert.Root status="error" rounded="lg">
        <Alert.Indicator />
        <Alert.Title>{professionalAppointmentsError.message}</Alert.Title>
        <Button rounded="lg" onClick={retryProfessionalAppointments} size="sm">
          Tentar novamente
        </Button>
      </Alert.Root>
    )
  }

  if (isLoadingProfessionalAppointments) {
    return (
      <Stack gap="2" w="full">
        <For each={[1, 2, 3]}>
          {(skeletonItem) => (
            <Skeleton
              key={skeletonItem}
              height="60px"
              rounded="lg"
              bg={{ _light: 'gray.200', _dark: 'gray.700/70' }}
            />
          )}
        </For>
      </Stack>
    )
  }

  if (!hasProfessionalAppointments) {
    return (
      <EmptyState.Root>
        <EmptyState.Content>
          <EmptyState.Indicator>
            <CalendarX2 />
          </EmptyState.Indicator>
          <VStack textAlign="center">
            <EmptyState.Title>
              {professionalAppointmentsEmptyTitle}
            </EmptyState.Title>
            <EmptyState.Description>
              Nenhum agendamento corresponde aos filtros selecionados.
            </EmptyState.Description>
          </VStack>
        </EmptyState.Content>
      </EmptyState.Root>
    )
  }

  return (
    <Box spaceY="4" w="full">
      <ProfessionalAppointmentsTable
        professionalAppointments={professionalAppointments}
      />
      <ProfessionalAppointmentsPagination />
    </Box>
  )
}

export default ProfessionalAppointmentsPage
