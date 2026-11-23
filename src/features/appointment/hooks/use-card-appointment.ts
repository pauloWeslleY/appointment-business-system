import dayjs from 'dayjs'
import { useMemo } from 'react'

import type { EstablishmentSlugApiResponse } from '@/features/establishment/types/get-establishment-api.response.type'
import { formattedDurationInMinutesService } from '@/features/service-establishment/utils/formatted-duration-in-minutes-service'

import { getBadgeAppointmentColor } from '../constants/get-badge-appointment-color'
import {
  appointmentDurationInMinutes,
  appointmentLocalDate,
} from '../helpers/appointment-date'
import type { GetAppointmentByEstablishmentModel } from '../types/get-appointment-by-establishment.model'
import { useAppointmentStatusAction } from './use-appointment-status-action'
import { useAppointmentSummaryQueries } from './use-appointment-summary-queries'

dayjs.locale('pt-br')

export function useCardAppointment(
  appointment: GetAppointmentByEstablishmentModel,
  establishment: EstablishmentSlugApiResponse,
) {
  const { appointmentSummary } = useAppointmentSummaryQueries(
    appointment,
    establishment,
  )
  const {
    appointmentStatusAction,
    isUpdatingAppointmentStatus,
    applyAppointmentStatusAction,
  } = useAppointmentStatusAction(appointment)

  const appointmentStatusColor = getBadgeAppointmentColor[appointment.status]

  const formatAppointmentDate = useMemo(() => {
    const appointmentDate = appointmentLocalDate(
      appointment.startsAt,
      establishment.timezone,
    )
    const formattedDateLocalePtBR = appointmentDate.locale('pt-br')
    const formattedAppointmentDate =
      formattedDateLocalePtBR.format('ddd, DD/MM/YYYY')
    const formattedAppointmentTime = formattedDateLocalePtBR.format('HH:mm')
    const firstLetterAppointment = formattedAppointmentDate.at(0)?.toUpperCase()

    return {
      date: `${firstLetterAppointment}${formattedAppointmentDate.slice(1)}`,
      time: formattedAppointmentTime,
    }
  }, [appointment.startsAt, establishment.timezone])

  const appointmentDuration = formattedDurationInMinutesService(
    appointmentDurationInMinutes(appointment.startsAt, appointment.endsAt),
  )

  return {
    appointmentSummary,
    appointmentStatusColor,
    appointmentStatusAction,
    appointmentDuration,
    formatAppointmentDate,
    isUpdatingAppointmentStatus,
    applyAppointmentStatusAction,
  }
}
