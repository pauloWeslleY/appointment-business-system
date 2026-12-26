import { z } from 'zod'

export const ProfessionalCustomerSort = {
  LAST_CONCLUDED: 'last_concluded',
  NAME: 'name',
} as const

export const ProfessionalCustomerSortSchema = z.enum(ProfessionalCustomerSort)

export type ProfessionalCustomerSortType = z.infer<
  typeof ProfessionalCustomerSortSchema
>

export const professionalCustomerSortLabel: Record<
  ProfessionalCustomerSortType,
  string
> = {
  [ProfessionalCustomerSort.LAST_CONCLUDED]: 'Último atendimento',
  [ProfessionalCustomerSort.NAME]: 'Nome',
}

export const professionalCustomerSortOptions = Object.values(
  ProfessionalCustomerSort,
).map((professionalCustomerSort) => ({
  value: professionalCustomerSort,
  label: professionalCustomerSortLabel[professionalCustomerSort],
}))
