import { Button, Flex, HStack, Icon, Text } from '@chakra-ui/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { useProfessionalCustomers } from '../hooks/use-professional-customers'

const ProfessionalCustomersPagination = () => {
  const {
    shownProfessionalCustomersDescription,
    isLoadingNextProfessionalCustomersPage,
    canGoToPreviousProfessionalCustomersPage,
    canGoToNextProfessionalCustomersPage,
    goToPreviousProfessionalCustomersPage,
    goToNextProfessionalCustomersPage,
  } = useProfessionalCustomers()

  return (
    <Flex
      justify="space-between"
      align="center"
      gap="3"
      flexWrap="wrap"
      w="full"
    >
      <Text textStyle="sm" color="app.fgMuted">
        {shownProfessionalCustomersDescription}
      </Text>

      <HStack gap="2">
        <Button
          size="sm"
          variant="outline"
          rounded="lg"
          disabled={!canGoToPreviousProfessionalCustomersPage}
          onClick={goToPreviousProfessionalCustomersPage}
        >
          <Icon as={ChevronLeft} boxSize="4" />
          Anterior
        </Button>

        <Button
          size="sm"
          variant="outline"
          rounded="lg"
          loading={isLoadingNextProfessionalCustomersPage}
          disabled={!canGoToNextProfessionalCustomersPage}
          onClick={goToNextProfessionalCustomersPage}
        >
          Próxima
          <Icon as={ChevronRight} boxSize="4" />
        </Button>
      </HStack>
    </Flex>
  )
}

export default ProfessionalCustomersPagination
