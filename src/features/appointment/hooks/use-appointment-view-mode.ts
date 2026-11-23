import { parseAsStringEnum, useQueryState } from 'nuqs'
import { useTransition } from 'react'

import {
  AppointmentViewMode,
  type AppointmentViewModeType,
} from '../types/appointment-view-mode.type'

export function useAppointmentViewMode() {
  const [isPendingAppointmentViewMode, startTransition] = useTransition()
  const [appointmentViewMode, setAppointmentViewModeSearch] = useQueryState(
    'view',
    parseAsStringEnum(Object.values(AppointmentViewMode))
      .withDefault(AppointmentViewMode.LIST)
      .withOptions({ shallow: false }),
  )

  const changeAppointmentViewMode = (
    selectedViewMode: AppointmentViewModeType,
  ) => {
    startTransition(() => {
      setAppointmentViewModeSearch(selectedViewMode)
    })
  }

  return {
    appointmentViewMode,
    changeAppointmentViewMode,
    isPendingAppointmentViewMode,
  }
}
