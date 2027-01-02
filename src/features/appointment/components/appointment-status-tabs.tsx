import { Badge, defineStyle, For, Tabs } from '@chakra-ui/react'
import { parseAsInteger, parseAsStringEnum, useQueryStates } from 'nuqs'

import { getBadgeAppointmentColor } from '../constants/get-badge-appointment-color'
import type { AppointmentPageApiResponse } from '../types/appointment-page-api.type'
import {
  AppointmentStatus,
  AppointmentStatusSchema,
} from '../types/appointment-status.type'

const ALL_APPOINTMENTS_TAB_VALUE = 'all'

interface AppointmentStatusTabsProps {
  appointmentsSummary: AppointmentPageApiResponse['summary']
}

const applyStyleAppointmentStatusTab = (color: string) => {
  return defineStyle({
    shadow: 'sm',
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: `${color}.500/40`,
  })
}

const AppointmentStatusTabs = ({
  appointmentsSummary,
}: AppointmentStatusTabsProps) => {
  const [{ status: selectedAppointmentStatus }, setAppointmentStatusSearch] =
    useQueryStates(
      {
        status: parseAsStringEnum(Object.values(AppointmentStatus)),
        page: parseAsInteger.withDefault(1),
      },
      {
        shallow: false,
      },
    )

  const selectedTabValue =
    selectedAppointmentStatus ?? ALL_APPOINTMENTS_TAB_VALUE

  const selectAppointmentStatusTab = (tabValue: string): void => {
    const appointmentStatusValidation =
      AppointmentStatusSchema.safeParse(tabValue)

    const selectedStatus = appointmentStatusValidation.success
      ? appointmentStatusValidation.data
      : null

    setAppointmentStatusSearch({ status: selectedStatus, page: 1 })
  }

  return (
    <Tabs.Root
      variant="subtle"
      size={{ base: 'sm', xl: 'md' }}
      colorPalette="secondary"
      value={selectedTabValue}
      onValueChange={({ value }) => selectAppointmentStatusTab(value)}
      w="full"
      flex="1"
      minW="0"
    >
      <Tabs.List
        display="flex"
        maxW="full"
        flexWrap="nowrap"
        overflowX="auto"
        overscrollBehaviorX="contain"
        p="0.5"
        pb="2"
        css={{ scrollbarWidth: 'thin' }}
      >
        <Tabs.Trigger
          value={ALL_APPOINTMENTS_TAB_VALUE}
          rounded="lg"
          flexShrink="0"
          _selected={applyStyleAppointmentStatusTab('secondary')}
        >
          Todos
          <Badge rounded="full" variant="subtle">
            {appointmentsSummary.total}
          </Badge>
        </Tabs.Trigger>

        <For
          each={[
            { status: AppointmentStatus.PENDING, label: 'Pendentes' },
            { status: AppointmentStatus.CONFIRMED, label: 'Confirmados' },
            { status: AppointmentStatus.CONCLUDED, label: 'Concluídos' },
            { status: AppointmentStatus.CANCELLED, label: 'Cancelados' },
          ]}
        >
          {(appointmentStatusTab) => (
            <Tabs.Trigger
              key={appointmentStatusTab.status}
              value={appointmentStatusTab.status}
              rounded="lg"
              flexShrink="0"
              _selected={applyStyleAppointmentStatusTab(
                getBadgeAppointmentColor[appointmentStatusTab.status],
              )}
              colorPalette={
                getBadgeAppointmentColor[appointmentStatusTab.status]
              }
            >
              {appointmentStatusTab.label}
              <Badge
                rounded="full"
                variant="subtle"
                colorPalette={
                  getBadgeAppointmentColor[appointmentStatusTab.status]
                }
              >
                {appointmentsSummary.byStatus[appointmentStatusTab.status]}
              </Badge>
            </Tabs.Trigger>
          )}
        </For>
      </Tabs.List>
    </Tabs.Root>
  )
}

export default AppointmentStatusTabs
