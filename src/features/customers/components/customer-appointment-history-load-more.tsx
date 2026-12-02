import { Button, Flex } from '@chakra-ui/react'

import { useCustomerAppointmentHistory } from '../hooks/use-customer-appointment-history'

const CustomerAppointmentHistoryLoadMore = () => {
  const {
    loadMoreCustomerAppointmentsLabel,
    hasNextCustomerAppointmentHistoryPage,
    isLoadingNextCustomerAppointmentHistoryPage,
    loadMoreCustomerAppointments,
  } = useCustomerAppointmentHistory()

  if (!hasNextCustomerAppointmentHistoryPage) {
    return null
  }

  return (
    <Flex justify="center">
      <Button
        size="sm"
        variant="outline"
        rounded="lg"
        loading={isLoadingNextCustomerAppointmentHistoryPage}
        onClick={loadMoreCustomerAppointments}
      >
        {loadMoreCustomerAppointmentsLabel}
      </Button>
    </Flex>
  )
}

export default CustomerAppointmentHistoryLoadMore
