import type { ReactElement } from 'react'

import CardsAppointmentsViewMode from '../pages/card-appointments-view-mode'
import ListAppointmentsViewMode from '../pages/list-appointments-view-mode'
import {
  AppointmentViewMode,
  type AppointmentViewModeType,
} from '../types/appointment-view-mode.type'
import type { GetAppointmentByEstablishmentModel } from '../types/get-appointment-by-establishment.model'

interface RenderViewAppointmentProps {
  appointmentViewMode: AppointmentViewModeType
  appointments: GetAppointmentByEstablishmentModel[]
  totalAppointments: number
}

const RenderViewAppointment = ({
  appointmentViewMode,
  appointments,
  totalAppointments,
}: RenderViewAppointmentProps) => {
  const renderAppointmentViewMode: Record<
    AppointmentViewModeType,
    ReactElement
  > = {
    [AppointmentViewMode.LIST]: (
      <ListAppointmentsViewMode
        appointments={appointments}
        totalAppointments={totalAppointments}
      />
    ),
    [AppointmentViewMode.CARD]: (
      <CardsAppointmentsViewMode
        appointments={appointments}
        total={totalAppointments}
      />
    ),
  }

  return renderAppointmentViewMode[appointmentViewMode]
}

export default RenderViewAppointment
