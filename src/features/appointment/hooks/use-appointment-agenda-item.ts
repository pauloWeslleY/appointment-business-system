import { getRouteApi } from '@tanstack/react-router'

import { formattedDurationInMinutesService } from '@/features/service-establishment/utils/formatted-duration-in-minutes-service'

import { getBadgeAppointmentColor } from '../constants/get-badge-appointment-color'
import {
  appointmentDurationInMinutes,
  appointmentLocalDate,
} from '../helpers/appointment-date'
import type { GetAppointmentByEstablishmentModel } from '../types/get-appointment-by-establishment.model'
import { useAppointmentStatusAction } from './use-appointment-status-action'
import { useAppointmentSummaryQueries } from './use-appointment-summary-queries'

const dashboardRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useAppointmentAgendaItem(
  appointment: GetAppointmentByEstablishmentModel,
) {
  const { establishment } = dashboardRoute.useLoaderData()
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
  const appointmentStartsAt = appointmentLocalDate(
    appointment.startsAt,
    establishment.timezone,
  )

  const appointmentStartTime = appointmentStartsAt.format('HH:mm')
  const appointmentDuration = formattedDurationInMinutesService(
    appointmentDurationInMinutes(appointment.startsAt, appointment.endsAt),
  )

  return {
    isUpdatingAppointmentStatus,
    appointmentStatusAction,
    appointmentStatusColor,
    appointmentStartTime,
    appointmentDuration,
    appointmentSummary,
    applyAppointmentStatusAction,
  }
}
