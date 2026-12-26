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
import { SearchXIcon } from 'lucide-react'

import ProfessionalCustomersPagination from '../components/professional-customers-pagination'
import ProfessionalCustomersTable from '../components/professional-customers-table'
import { useProfessionalCustomers } from '../hooks/use-professional-customers'

const ProfessionalCustomersPage = () => {
  const {
    professionalCustomers,
    hasProfessionalCustomers,
    professionalCustomersError,
    isLoadingProfessionalCustomers,
    retryProfessionalCustomers,
  } = useProfessionalCustomers()

  if (professionalCustomersError) {
    return (
      <Alert.Root status="error" rounded="lg">
        <Alert.Indicator />
        <Alert.Title>{professionalCustomersError.message}</Alert.Title>
        <Button rounded="lg" onClick={retryProfessionalCustomers} size="sm">
          Tentar novamente
        </Button>
      </Alert.Root>
    )
  }

  if (isLoadingProfessionalCustomers) {
    return (
      <Stack gap="2" w="full">
        <For each={[1, 2, 3]}>
          {(skeletonItem) => (
            <Skeleton
              key={skeletonItem}
              height="60px"
              rounded="lg"
              bg={{ base: 'gray.200', _dark: 'gray.700/70' }}
            />
          )}
        </For>
      </Stack>
    )
  }

  if (!hasProfessionalCustomers) {
    return (
      <EmptyState.Root>
        <EmptyState.Content>
          <EmptyState.Indicator>
            <SearchXIcon />
          </EmptyState.Indicator>
          <VStack textAlign="center">
            <EmptyState.Title>Nenhum cliente na carteira</EmptyState.Title>
            <EmptyState.Description>
              Nenhum cliente corresponde aos filtros selecionados.
            </EmptyState.Description>
          </VStack>
        </EmptyState.Content>
      </EmptyState.Root>
    )
  }

  return (
    <Box spaceY="4" w="full">
      <ProfessionalCustomersTable
        professionalCustomers={professionalCustomers}
      />
      <ProfessionalCustomersPagination />
    </Box>
  )
}

export default ProfessionalCustomersPage
