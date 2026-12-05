import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

import { toaster } from '@/components/ui/toaster'

import { customersMutationOptions } from '../queries/customers.mutation-options'
import { CustomerFormSchema } from '../schemas/customer-form.schema'
import type { CustomerFormData } from '../types/customer-form-data.type'
import type { CustomerApiResponse } from '../types/customer-response.api.type'
import {
  toCustomerFormValues,
  toCustomerRequestValues,
} from '../utils/customer-form-values'

export function useFormUpdateCustomer(customer: CustomerApiResponse) {
  const formUpdateCustomer = useForm<CustomerFormData>({
    resolver: zodResolver(CustomerFormSchema),
    defaultValues: toCustomerFormValues(customer),
  })
  const { isDirty: hasCustomerChanges, dirtyFields: changedCustomerFields } =
    formUpdateCustomer.formState

  const { mutate: updateCustomer, isPending: isPendingUpdateCustomer } =
    useMutation(customersMutationOptions.update())

  const onSubmitUpdateCustomer = formUpdateCustomer.handleSubmit(
    (customerFormData) => {
      if (isPendingUpdateCustomer) {
        return
      }

      if (!hasCustomerChanges) {
        toaster.warning({ title: 'Nenhuma alteração foi feita' })
        return
      }

      updateCustomer(
        {
          ...toCustomerRequestValues(customerFormData),
          gender: changedCustomerFields.gender
            ? (customerFormData.gender?.[0] ?? null)
            : customer.gender,
          id: customer.id,
          userId: customer.userId,
        },
        {
          onSuccess: (updatedCustomer) => {
            formUpdateCustomer.reset(toCustomerFormValues(updatedCustomer))
            toaster.success({ title: 'Cliente atualizado com sucesso' })
          },
          onError: (updateCustomerError) => {
            toaster.error({
              title: 'Erro ao atualizar cliente',
              description: updateCustomerError.message || 'Tente novamente',
            })
          },
        },
      )
    },
  )

  return { formUpdateCustomer, onSubmitUpdateCustomer, isPendingUpdateCustomer }
}
