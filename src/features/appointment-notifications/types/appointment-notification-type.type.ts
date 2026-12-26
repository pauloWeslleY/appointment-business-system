import {
  CalendarPlusIcon,
  CalendarXIcon,
  type LucideIcon,
  RefreshCwIcon,
} from 'lucide-react'
import z from 'zod'

export const AppointmentNotificationType = {
  SCHEDULED: 'appointment.scheduled',
  RESCHEDULED: 'appointment.rescheduled',
  CANCELLED: 'appointment.cancelled',
} as const

export const AppointmentNotificationTypeSchema = z.enum(
  AppointmentNotificationType,
)

export type AppointmentNotificationTypeValue = z.infer<
  typeof AppointmentNotificationTypeSchema
>

export const appointmentNotificationTypeLabel: Record<
  AppointmentNotificationTypeValue,
  string
> = {
  [AppointmentNotificationType.SCHEDULED]: 'Novo agendamento',
  [AppointmentNotificationType.RESCHEDULED]: 'Reagendamento',
  [AppointmentNotificationType.CANCELLED]: 'Cancelamento',
}

export const appointmentNotificationTypeActionLabel: Record<
  AppointmentNotificationTypeValue,
  string
> = {
  [AppointmentNotificationType.SCHEDULED]: 'Novo',
  [AppointmentNotificationType.RESCHEDULED]: 'Reagendou',
  [AppointmentNotificationType.CANCELLED]: 'Cancelou',
}

export const appointmentNotificationTypeTitleAction: Record<
  AppointmentNotificationTypeValue,
  string
> = {
  [AppointmentNotificationType.SCHEDULED]: 'fez um novo agendamento',
  [AppointmentNotificationType.RESCHEDULED]: 'mudou o horário',
  [AppointmentNotificationType.CANCELLED]: 'cancelou o agendamento',
}

export const appointmentNotificationTypeMonthlyLabel: Record<
  AppointmentNotificationTypeValue,
  string
> = {
  [AppointmentNotificationType.SCHEDULED]: 'agendamento este mês',
  [AppointmentNotificationType.RESCHEDULED]: 'reagendamento este mês',
  [AppointmentNotificationType.CANCELLED]: 'cancelamento este mês',
}

export const appointmentNotificationTypeColorPalette: Record<
  AppointmentNotificationTypeValue,
  string
> = {
  [AppointmentNotificationType.SCHEDULED]: 'teal',
  [AppointmentNotificationType.RESCHEDULED]: 'purple',
  [AppointmentNotificationType.CANCELLED]: 'red',
}

export const appointmentNotificationTypeSummaryAction: Record<
  AppointmentNotificationTypeValue,
  string
> = {
  [AppointmentNotificationType.SCHEDULED]: 'agendou',
  [AppointmentNotificationType.RESCHEDULED]: 'reagendou',
  [AppointmentNotificationType.CANCELLED]: 'cancelou',
}

export const appointmentNotificationTypeToastTitle: Record<
  AppointmentNotificationTypeValue,
  string
> = {
  [AppointmentNotificationType.SCHEDULED]: 'Novo agendamento agora',
  [AppointmentNotificationType.RESCHEDULED]: 'Reagendamento agora',
  [AppointmentNotificationType.CANCELLED]: 'Cancelamento agora',
}

export const appointmentNotificationTypeIcon: Record<
  AppointmentNotificationTypeValue,
  LucideIcon
> = {
  [AppointmentNotificationType.SCHEDULED]: CalendarPlusIcon,
  [AppointmentNotificationType.RESCHEDULED]: RefreshCwIcon,
  [AppointmentNotificationType.CANCELLED]: CalendarXIcon,
}
