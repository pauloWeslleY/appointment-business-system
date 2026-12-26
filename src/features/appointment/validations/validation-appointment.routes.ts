import { redirect } from '@tanstack/react-router'
import dayjs from 'dayjs'

import type { AppointmentRouteSearchType } from '../types/appointment-route-search.type'

export const validationAppointmentRouteHome = (
  search: AppointmentRouteSearchType,
  slug: string,
) => {
  if (!search.from || !search.to) {
    const dateCurrent = dayjs()

    throw redirect({
      to: '/dashboard/$slug/appointment',
      params: { slug },
      search: {
        from: dateCurrent.format('YYYY-MM-DD'),
        to: dateCurrent.add(1, 'month').format('YYYY-MM-DD'),
      },
    })
  }
}
