import {
  Alert,
  Button,
  For,
  SimpleGrid,
  Skeleton,
  Stat,
} from '@chakra-ui/react'

import { useCustomerAppointmentSummary } from '../hooks/use-customer-appointment-summary'

const CustomerAppointmentSummaryStats = () => {
  const {
    customerAppointmentSummaryCards,
    customerAppointmentSummarySkeletonCards,
    isLoadingCustomerAppointmentSummary,
    customerAppointmentSummaryError,
    retryCustomerAppointmentSummary,
  } = useCustomerAppointmentSummary()

  if (customerAppointmentSummaryError) {
    return (
      <Alert.Root status="error" rounded="lg">
        <Alert.Indicator />
        <Alert.Title>{customerAppointmentSummaryError.message}</Alert.Title>
        <Button
          size="sm"
          rounded="lg"
          onClick={retryCustomerAppointmentSummary}
        >
          Tentar novamente
        </Button>
      </Alert.Root>
    )
  }

  return (
    <>
      {isLoadingCustomerAppointmentSummary && (
        <SimpleGrid
          columns={{ base: 1, sm: 2, xl: 4 }}
          gap="4"
          w="full"
          role="status"
          aria-label="Carregando resumo de agendamentos do cliente"
        >
          <For each={customerAppointmentSummarySkeletonCards}>
            {(customerAppointmentSummarySkeletonIndex) => (
              <Skeleton
                key={customerAppointmentSummarySkeletonIndex}
                h="20"
                rounded="xl"
              />
            )}
          </For>
        </SimpleGrid>
      )}

      {!isLoadingCustomerAppointmentSummary && (
        <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap="4" w="full">
          <For each={customerAppointmentSummaryCards}>
            {(customerAppointmentSummaryCard) => (
              <Stat.Root
                key={customerAppointmentSummaryCard.title}
                p="4"
                rounded="xl"
                bg={{ base: 'gray.50', _dark: 'gray.950/40' }}
                outlineWidth="1px"
                outlineStyle="solid"
                outlineColor={{ base: 'gray.200', _dark: 'secondary.500/20' }}
              >
                <Stat.Label>{customerAppointmentSummaryCard.title}</Stat.Label>
                <Stat.ValueText
                  color={customerAppointmentSummaryCard.valueColor}
                >
                  {customerAppointmentSummaryCard.value}
                </Stat.ValueText>
              </Stat.Root>
            )}
          </For>
        </SimpleGrid>
      )}
    </>
  )
}

export default CustomerAppointmentSummaryStats
