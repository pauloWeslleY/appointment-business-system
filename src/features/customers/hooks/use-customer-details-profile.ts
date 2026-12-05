import { useQuery } from '@tanstack/react-query'

import { mapGenderLabel } from '@/shared/constants/map-label-gender-customer'
import { formattedPhone } from '@/shared/utils/formatted-mask'

import { customerByIdQueryOptions } from '../queries/customers.query-options'
import {
  formatCustomerBirthdayLabel,
  formatCustomerSinceLabel,
} from '../utils/customer-details-date'
import { useCustomerDetailsScope } from './use-customer-details-scope'

export function useCustomerDetailsProfile() {
  const { customerDetailsScope, establishmentTimezone } =
    useCustomerDetailsScope()
  const {
    data: customer,
    isPending: isLoadingCustomer,
    error: customerError,
  } = useQuery(
    customerByIdQueryOptions(
      customerDetailsScope.customerId,
      customerDetailsScope.userId,
      customerDetailsScope.organizationId ?? undefined,
    ),
  )

  const customerName = customer?.name ?? 'Cliente'
  const customerStatusLabel = customer?.active ? 'Ativo' : 'Inativo'
  const customerStatusColorPalette = customer?.active ? 'teal' : 'gray'
  const customerStatus = customer?.active ?? false
  const customerPhones = (customer?.phones ?? []).map(formattedPhone)
  const customerPhoneLabel = customerPhones[0]

  const customerBirthdayLabel = customer?.birthDate
    ? formatCustomerBirthdayLabel(customer.birthDate)
    : undefined

  const customerSinceLabel = customer
    ? formatCustomerSinceLabel(customer.createdAt, establishmentTimezone)
    : undefined

  const customerContacts = [
    customerPhoneLabel,
    customer?.email,
    customerBirthdayLabel,
    customerSinceLabel,
  ]

  const customerContactLabels = customerContacts.filter(
    (customerContactLabel) => customerContactLabel !== undefined,
  )

  const customerPersonalDataItems = [
    {
      label: 'Nome',
      value: customerName,
    },
    {
      label: 'E-mail',
      value: customer?.email ?? '—',
    },
    {
      label: 'Telefones',
      value: customerPhones.join(' · ') || '—',
    },
    {
      label: 'Gênero',
      value: customer?.gender
        ? (mapGenderLabel[customer.gender] ?? customer.gender)
        : '—',
    },
    {
      label: 'Aniversário',
      value: customerBirthdayLabel ?? '—',
    },
    {
      label: 'Cadastro',
      value: customerSinceLabel ?? '—',
    },
    {
      label: 'Situação',
      value: customerStatusLabel,
    },
  ]

  const customerNotes = customer?.notes?.trim() ?? ''
  const hasCustomerNotes = customerNotes.length > 0

  return {
    customer,
    customerName,
    customerStatusLabel,
    customerStatusColorPalette,
    customerContactLabels,
    customerPersonalDataItems,
    customerStatus,
    customerNotes,
    hasCustomerNotes,
    isLoadingCustomer,
    customerError,
  }
}
