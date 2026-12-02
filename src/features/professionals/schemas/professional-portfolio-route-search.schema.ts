import { z } from 'zod'

import { AppointmentStatusSchema } from '@/features/appointment/types/appointment-status.type'

import { PROFESSIONAL_PORTFOLIO_SEARCH_MAX_LENGTH } from '../constants/professional-portfolio-search-max-length'
import { ProfessionalAppointmentViewSchema } from '../types/professional-appointment-view.type'
import { ProfessionalCustomerRelationshipSchema } from '../types/professional-customer-relationship.type'
import { ProfessionalCustomerSortSchema } from '../types/professional-customer-sort.type'
import { ProfessionalPortfolioTabSchema } from '../types/professional-portfolio-tab.type'

export const ProfessionalPortfolioRouteSearchSchema = z.object({
  tab: ProfessionalPortfolioTabSchema.optional().catch(undefined),
  q: z
    .string()
    .max(PROFESSIONAL_PORTFOLIO_SEARCH_MAX_LENGTH)
    .optional()
    .catch(undefined),
  relationship:
    ProfessionalCustomerRelationshipSchema.optional().catch(undefined),
  sort_by: ProfessionalCustomerSortSchema.optional().catch(undefined),
  view: ProfessionalAppointmentViewSchema.optional().catch(undefined),
  status: AppointmentStatusSchema.optional().catch(undefined),
  customer_id: z.uuid().optional().catch(undefined),
  service_id: z.uuid().optional().catch(undefined),
  from: z.iso.date().optional().catch(undefined),
  to: z.iso.date().optional().catch(undefined),
  page: z.coerce.number().int().positive().optional().catch(undefined),
})
