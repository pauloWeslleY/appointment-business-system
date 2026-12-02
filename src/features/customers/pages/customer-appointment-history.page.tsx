import {
  Alert,
  Button,
  EmptyState,
  For,
  Skeleton,
  Stack,
  VStack,
} from '@chakra-ui/react'
import { CalendarX2 } from 'lucide-react'

import CustomerAppointmentHistoryLoadMore from '../components/customer-appointment-history-load-more'
import CustomerAppointmentTimelineMonth from '../components/customer-appointment-timeline-month'
import { useCustomerAppointmentHistory } from '../hooks/use-customer-appointment-history'

const CustomerAppointmentHistoryPage = () => {
  const {
    customerAppointmentMonths,
    hasCustomerAppointments,
    customerAppointmentsEmptyTitle,
    isLoadingCustomerAppointmentHistory,
    customerAppointmentHistoryError,
    retryCustomerAppointmentHistory,
  } = useCustomerAppointmentHistory()

  if (customerAppointmentHistoryError) {
    return (
      <Alert.Root status="error" rounded="lg">
        <Alert.Indicator />
        <Alert.Title>{customerAppointmentHistoryError.message}</Alert.Title>
        <Button
          rounded="lg"
          onClick={retryCustomerAppointmentHistory}
          size="sm"
        >
          Tentar novamente
        </Button>
      </Alert.Root>
    )
  }

  if (isLoadingCustomerAppointmentHistory) {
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

  if (!hasCustomerAppointments) {
    return (
      <EmptyState.Root>
        <EmptyState.Content>
          <EmptyState.Indicator>
            <CalendarX2 />
          </EmptyState.Indicator>
          <VStack textAlign="center">
            <EmptyState.Title>
              {customerAppointmentsEmptyTitle}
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
    <Stack gap="6" w="full">
      <For each={customerAppointmentMonths}>
        {(customerAppointmentMonth) => (
          <CustomerAppointmentTimelineMonth
            key={customerAppointmentMonth.monthKey}
            customerAppointmentMonth={customerAppointmentMonth}
          />
        )}
      </For>

      <CustomerAppointmentHistoryLoadMore />
    </Stack>
  )
}

export default CustomerAppointmentHistoryPage
