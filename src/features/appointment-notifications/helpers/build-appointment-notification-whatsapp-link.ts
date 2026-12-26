import { linkWhatsAppClient } from '@/shared/helpers/link-whatsapp'

import type { GetAppointmentNotificationApiResponse } from '../types/appointment-notification.api.type'
import {
  AppointmentNotificationType,
  type AppointmentNotificationTypeValue,
} from '../types/appointment-notification-type.type'
import {
  formatAppointmentNotificationLongDay,
  formatAppointmentNotificationTime,
} from './format-appointment-notification-dates'

const BRAZIL_COUNTRY_CODE = '55'
const NATIONAL_PHONE_MAX_LENGTH = 11

interface AppointmentNotificationWhatsAppMessageParams {
  customerName: string
  serviceName: string
  scheduleDay: string
  scheduleTime: string
}

const appointmentNotificationWhatsAppMessage: Record<
  AppointmentNotificationTypeValue,
  (messageParams: AppointmentNotificationWhatsAppMessageParams) => string
> = {
  [AppointmentNotificationType.SCHEDULED]: (messageParams) =>
    `Olá, ${messageParams.customerName}! Recebemos o seu agendamento de ${messageParams.serviceName} para ${messageParams.scheduleDay} às ${messageParams.scheduleTime}. Até breve!`,
  [AppointmentNotificationType.RESCHEDULED]: (messageParams) =>
    `Olá, ${messageParams.customerName}! Vimos que você reagendou ${messageParams.serviceName} para ${messageParams.scheduleDay} às ${messageParams.scheduleTime}. Qualquer dúvida, estamos à disposição.`,
  [AppointmentNotificationType.CANCELLED]: (messageParams) =>
    `Olá, ${messageParams.customerName}! Vimos que você cancelou ${messageParams.serviceName} de ${messageParams.scheduleDay} às ${messageParams.scheduleTime}. Quer escolher um novo horário?`,
}

function normalizeWhatsAppCellphone(customerPhone: string) {
  const customerPhoneDigits = customerPhone.replace(/\D/g, '')
  const isNationalPhone =
    customerPhoneDigits.length <= NATIONAL_PHONE_MAX_LENGTH

  if (isNationalPhone) {
    return `${BRAZIL_COUNTRY_CODE}${customerPhoneDigits}`
  }

  return customerPhoneDigits
}

export function buildAppointmentNotificationWhatsAppLink(
  appointmentNotification: GetAppointmentNotificationApiResponse,
) {
  if (!appointmentNotification.customerPhone) {
    return null
  }

  const message = appointmentNotificationWhatsAppMessage[
    appointmentNotification.type
  ]({
    customerName: appointmentNotification.customerName,
    serviceName: appointmentNotification.serviceName,
    scheduleDay: formatAppointmentNotificationLongDay(
      appointmentNotification.startsAt,
      appointmentNotification.timezone,
    ).toLowerCase(),
    scheduleTime: formatAppointmentNotificationTime(
      appointmentNotification.startsAt,
      appointmentNotification.timezone,
    ),
  })

  return linkWhatsAppClient({
    cellphone: normalizeWhatsAppCellphone(
      appointmentNotification.customerPhone,
    ),
    message,
  })
}
