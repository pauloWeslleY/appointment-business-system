import type { ColorPalette } from '@chakra-ui/react'

export interface CustomerAppointmentTimelineItem {
  id: string
  title: string
  description: string
  statusLabel: string
  statusDotColor: string
  statusTextColor: ColorPalette
}

export interface CustomerAppointmentTimelineMonth {
  monthKey: string
  monthLabel: string
  appointments: CustomerAppointmentTimelineItem[]
}
