import { CalendarClock, History, type LucideIcon } from 'lucide-react'
import { z } from 'zod'

export const ProfessionalAppointmentView = {
  UPCOMING: 'upcoming',
  HISTORY: 'history',
} as const

export const PROFESSIONAL_APPOINTMENT_VIEWS = Object.values(
  ProfessionalAppointmentView,
)

export const ProfessionalAppointmentViewSchema = z.enum(
  ProfessionalAppointmentView,
)

export type ProfessionalAppointmentViewType = z.infer<
  typeof ProfessionalAppointmentViewSchema
>

export const professionalAppointmentViewLabel: Record<
  ProfessionalAppointmentViewType,
  string
> = {
  [ProfessionalAppointmentView.UPCOMING]: 'Próximos',
  [ProfessionalAppointmentView.HISTORY]: 'Histórico',
}

export const professionalAppointmentViewIcon: Record<
  ProfessionalAppointmentViewType,
  LucideIcon
> = {
  [ProfessionalAppointmentView.UPCOMING]: CalendarClock,
  [ProfessionalAppointmentView.HISTORY]: History,
}
