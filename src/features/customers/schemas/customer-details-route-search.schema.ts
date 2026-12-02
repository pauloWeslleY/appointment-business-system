import { z } from 'zod'

import { CustomerAppointmentViewSchema } from '../types/customer-appointment-view.type'
import { CustomerDetailsTabSchema } from '../types/customer-details-tab.type'

export const CustomerDetailsRouteSearchSchema = z.object({
  tab: CustomerDetailsTabSchema.optional().catch(undefined),
  view: CustomerAppointmentViewSchema.optional().catch(undefined),
  professional_id: z.uuid().optional().catch(undefined),
  from: z.iso.date().optional().catch(undefined),
  to: z.iso.date().optional().catch(undefined),
})
