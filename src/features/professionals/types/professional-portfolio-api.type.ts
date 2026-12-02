import type z from 'zod'

import type {
  ListProfessionalAppointmentsApiRequestSchema,
  ListProfessionalCustomersApiRequestSchema,
  ProfessionalMetricsApiRequestSchema,
} from '../schemas/professional-portfolio-request.api.schema'
import type {
  ListProfessionalAppointmentsApiResponseSchema,
  ListProfessionalCustomersApiResponseSchema,
  ProfessionalAppointmentApiResponseSchema,
  ProfessionalCustomerApiResponseSchema,
  ProfessionalMetricsApiResponseSchema,
} from '../schemas/professional-portfolio-response.api.schema'

export type ProfessionalMetricsApiRequest = z.infer<
  typeof ProfessionalMetricsApiRequestSchema
>

export type ProfessionalMetricsApiResponse = z.infer<
  typeof ProfessionalMetricsApiResponseSchema
>

export type ListProfessionalCustomersApiRequest = z.infer<
  typeof ListProfessionalCustomersApiRequestSchema
>

export type ListProfessionalAppointmentsApiRequest = z.infer<
  typeof ListProfessionalAppointmentsApiRequestSchema
>

export type ProfessionalCustomerApiResponse = z.infer<
  typeof ProfessionalCustomerApiResponseSchema
>

export type ListProfessionalCustomersApiResponse = z.infer<
  typeof ListProfessionalCustomersApiResponseSchema
>

export type ProfessionalAppointmentApiResponse = z.infer<
  typeof ProfessionalAppointmentApiResponseSchema
>

export type ListProfessionalAppointmentsApiResponse = z.infer<
  typeof ListProfessionalAppointmentsApiResponseSchema
>

export type ProfessionalPortfolioListFilters = Pick<
  ListProfessionalCustomersApiRequest,
  'serviceId' | 'startDate' | 'endDate'
>

export type ProfessionalCustomersFilters = Omit<
  ListProfessionalCustomersApiRequest,
  'professionalId' | 'establishmentId' | 'cursor'
>

export type ProfessionalAppointmentsFilters = Omit<
  ListProfessionalAppointmentsApiRequest,
  'professionalId' | 'establishmentId' | 'cursor'
>

export interface ProfessionalPortfolioQueryScope {
  userId?: string
  organizationId?: string | null
  establishmentId: string
  professionalId: string
}
