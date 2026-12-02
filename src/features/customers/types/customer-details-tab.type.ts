import {
  CalendarDays,
  type LucideIcon,
  NotebookPen,
  UserRound,
} from 'lucide-react'
import { z } from 'zod'

export const CustomerDetailsTab = {
  APPOINTMENTS: 'appointments',
  PERSONAL_DATA: 'personal_data',
  NOTES: 'notes',
} as const

export const CUSTOMER_DETAILS_TABS = Object.values(CustomerDetailsTab)

export const CustomerDetailsTabSchema = z.enum(CustomerDetailsTab)

export type CustomerDetailsTabType = z.infer<typeof CustomerDetailsTabSchema>

export const customerDetailsTabLabel: Record<CustomerDetailsTabType, string> = {
  [CustomerDetailsTab.APPOINTMENTS]: 'Agendamentos',
  [CustomerDetailsTab.PERSONAL_DATA]: 'Dados pessoais',
  [CustomerDetailsTab.NOTES]: 'Anotações',
}

export const customerDetailsTabIcon: Record<
  CustomerDetailsTabType,
  LucideIcon
> = {
  [CustomerDetailsTab.APPOINTMENTS]: CalendarDays,
  [CustomerDetailsTab.PERSONAL_DATA]: UserRound,
  [CustomerDetailsTab.NOTES]: NotebookPen,
}
