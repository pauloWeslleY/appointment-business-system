import z from 'zod'

export const AppointmentNotificationActorOrigin = {
  CUSTOMER: 'customer',
  ADMIN: 'admin',
} as const

export const AppointmentNotificationActorOriginSchema = z.enum(
  AppointmentNotificationActorOrigin,
)

export type AppointmentNotificationActorOriginValue = z.infer<
  typeof AppointmentNotificationActorOriginSchema
>

export const appointmentNotificationActorOriginLabel: Record<
  AppointmentNotificationActorOriginValue,
  string
> = {
  [AppointmentNotificationActorOrigin.CUSTOMER]:
    'Feito pelo cliente no link de agendamento',
  [AppointmentNotificationActorOrigin.ADMIN]: 'Feito pela equipe no painel',
}
