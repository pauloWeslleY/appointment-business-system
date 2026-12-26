import { useMutation } from '@tanstack/react-query'

import { toaster } from '@/components/ui/toaster'

import { customersMutationOptions } from '../queries/customers.mutation-options'
import type { CustomerApiResponse } from '../types/customer-response.api.type'

export function useStatusCustomer(
  customer: CustomerApiResponse,
  onClose: () => void,
) {
  const { mutate: updateCustomerStatus, isPending: isPendingStatusCustomer } =
    useMutation(customersMutationOptions.status())

  const handleStatusCustomer = () => {
    updateCustomerStatus(
      {
        id: customer.id,
        status: !customer.status,
      },
      {
        onSuccess: () => {
          toaster.success({ title: 'Status do cliente atualizado com sucesso' })
          onClose()
        },
        onError: (updateCustomerStatusError) => {
          toaster.error({
            title: 'Erro ao atualizar status do cliente',
            description: updateCustomerStatusError.message || 'Tente novamente',
          })
        },
      },
    )
  }

  return {
    handleStatusCustomer,
    isPendingStatusCustomer,
  }
}
