import { Button, Flex, HStack, Icon, Text } from '@chakra-ui/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { useProfessionalAppointments } from '../hooks/use-professional-appointments'

const ProfessionalAppointmentsPagination = () => {
  const {
    shownProfessionalAppointmentsDescription,
    isLoadingNextProfessionalAppointmentsPage,
    canGoToPreviousProfessionalAppointmentsPage,
    canGoToNextProfessionalAppointmentsPage,
    goToPreviousProfessionalAppointmentsPage,
    goToNextProfessionalAppointmentsPage,
  } = useProfessionalAppointments()

  return (
    <Flex
      justify="space-between"
      align="center"
      gap="3"
      flexWrap="wrap"
      w="full"
    >
      <Text textStyle="sm" color="app.fgMuted">
        {shownProfessionalAppointmentsDescription}
      </Text>

      <HStack gap="2">
        <Button
          size="sm"
          variant="outline"
          rounded="lg"
          disabled={!canGoToPreviousProfessionalAppointmentsPage}
          onClick={goToPreviousProfessionalAppointmentsPage}
        >
          <Icon as={ChevronLeft} boxSize="4" />
          Anterior
        </Button>

        <Button
          size="sm"
          variant="outline"
          rounded="lg"
          loading={isLoadingNextProfessionalAppointmentsPage}
          disabled={!canGoToNextProfessionalAppointmentsPage}
          onClick={goToNextProfessionalAppointmentsPage}
        >
          Próxima
          <Icon as={ChevronRight} boxSize="4" />
        </Button>
      </HStack>
    </Flex>
  )
}

export default ProfessionalAppointmentsPagination
