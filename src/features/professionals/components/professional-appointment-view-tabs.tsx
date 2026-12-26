import { For, Icon, Tabs } from '@chakra-ui/react'

import { useProfessionalAppointmentsSearch } from '../hooks/use-professional-appointments-search'
import {
  PROFESSIONAL_APPOINTMENT_VIEWS,
  professionalAppointmentViewIcon,
  professionalAppointmentViewLabel,
} from '../types/professional-appointment-view.type'

const ProfessionalAppointmentViewTabs = () => {
  const { professionalAppointmentView, selectProfessionalAppointmentView } =
    useProfessionalAppointmentsSearch()

  return (
    <Tabs.Root
      size="sm"
      variant="subtle"
      colorPalette="secondary"
      value={professionalAppointmentView}
      onValueChange={({ value }) => selectProfessionalAppointmentView(value)}
    >
      <Tabs.List aria-label="Período dos agendamentos" gap="1">
        <For each={PROFESSIONAL_APPOINTMENT_VIEWS}>
          {(professionalAppointmentViewOption) => (
            <Tabs.Trigger
              key={professionalAppointmentViewOption}
              value={professionalAppointmentViewOption}
              rounded="lg"
            >
              <Icon
                as={
                  professionalAppointmentViewIcon[
                    professionalAppointmentViewOption
                  ]
                }
                boxSize="4"
              />
              {
                professionalAppointmentViewLabel[
                  professionalAppointmentViewOption
                ]
              }
            </Tabs.Trigger>
          )}
        </For>
      </Tabs.List>
    </Tabs.Root>
  )
}

export default ProfessionalAppointmentViewTabs
