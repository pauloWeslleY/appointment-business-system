import z from 'zod'

import { AppointmentStatusSchema } from '@/features/appointment/types/appointment-status.type'

import { PROFESSIONAL_PORTFOLIO_SEARCH_MAX_LENGTH } from '../constants/professional-portfolio-search-max-length'
import { ProfessionalAppointmentViewSchema } from '../types/professional-appointment-view.type'
import { ProfessionalCustomerRelationshipSchema } from '../types/professional-customer-relationship.type'
import { ProfessionalCustomerSortSchema } from '../types/professional-customer-sort.type'

export const ProfessionalMetricsApiRequestSchema = z.object({
  professionalId: z.uuid(),
  establishmentId: z.uuid(),
})

const ProfessionalPortfolioListApiRequestSchema =
  ProfessionalMetricsApiRequestSchema.extend({
    serviceId: z.uuid().optional(),
    startDate: z.iso.datetime({ offset: true }).optional(),
    endDate: z.iso.datetime({ offset: true }).optional(),
    cursor: z.string().min(1).max(512).nullable(),
  })

export const ListProfessionalCustomersApiRequestSchema =
  ProfessionalPortfolioListApiRequestSchema.extend({
    search: z.string().max(PROFESSIONAL_PORTFOLIO_SEARCH_MAX_LENGTH).optional(),
    relationship: ProfessionalCustomerRelationshipSchema,
    sortBy: ProfessionalCustomerSortSchema,
  })

export const ListProfessionalAppointmentsApiRequestSchema =
  ProfessionalPortfolioListApiRequestSchema.extend({
    view: ProfessionalAppointmentViewSchema,
    customerId: z.uuid().optional(),
    status: AppointmentStatusSchema.optional(),
  })
