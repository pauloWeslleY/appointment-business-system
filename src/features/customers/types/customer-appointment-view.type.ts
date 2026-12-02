import { CalendarClock, History, type LucideIcon } from 'lucide-react'
import { z } from 'zod'

export const CustomerAppointmentView = {
  HISTORY: 'history',
  UPCOMING: 'upcoming',
} as const

export const CUSTOMER_APPOINTMENT_VIEWS = Object.values(CustomerAppointmentView)

export const CustomerAppointmentViewSchema = z.enum(CustomerAppointmentView)

export type CustomerAppointmentViewType = z.infer<
  typeof CustomerAppointmentViewSchema
>

export const customerAppointmentViewLabel: Record<
  CustomerAppointmentViewType,
  string
> = {
  [CustomerAppointmentView.HISTORY]: 'Histórico',
  [CustomerAppointmentView.UPCOMING]: 'Próximos',
}

export const customerAppointmentViewIcon: Record<
  CustomerAppointmentViewType,
  LucideIcon
> = {
  [CustomerAppointmentView.HISTORY]: History,
  [CustomerAppointmentView.UPCOMING]: CalendarClock,
}
