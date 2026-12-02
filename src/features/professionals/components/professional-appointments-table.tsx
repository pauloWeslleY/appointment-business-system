import { Badge, For, Table } from '@chakra-ui/react'

import { getBadgeAppointmentColor } from '@/features/appointment/constants/get-badge-appointment-color'
import { appointmentStatusLabel } from '@/features/appointment/types/appointment-status.type'
import { formattedDateAndHours } from '@/shared/utils/formatted-date'
import { formatCurrencyInCents } from '@/shared/utils/formatted-price'
import { tableColumnsCss, tableRowsCss } from '@/theme/styles/global-styles'

import type { ProfessionalAppointmentApiResponse } from '../types/professional-portfolio-api.type'

interface ProfessionalAppointmentsTableProps {
  professionalAppointments: ProfessionalAppointmentApiResponse[]
}

const ProfessionalAppointmentsTable = ({
  professionalAppointments,
}: ProfessionalAppointmentsTableProps) => {
  return (
    <Table.ScrollArea
      tabIndex={0}
      maxW="full"
      aria-label="Agendamentos do profissional: role para ver todas as colunas"
      rounded="lg"
    >
      <Table.Root variant="outline" minW="48rem">
        <Table.Header>
          <Table.Row {...tableRowsCss}>
            <For
              each={[
                'Data',
                'Cliente',
                'Serviço',
                'Duração',
                'Valor',
                'Status',
              ]}
            >
              {(professionalAppointmentColumn) => (
                <Table.ColumnHeader
                  key={professionalAppointmentColumn}
                  {...tableColumnsCss}
                >
                  {professionalAppointmentColumn}
                </Table.ColumnHeader>
              )}
            </For>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          <For each={professionalAppointments}>
            {(professionalAppointment) => (
              <Table.Row key={professionalAppointment.id} {...tableRowsCss}>
                <Table.Cell>
                  {formattedDateAndHours(
                    professionalAppointment.startsAt,
                    true,
                  )}
                </Table.Cell>
                <Table.Cell>{professionalAppointment.customer.name}</Table.Cell>
                <Table.Cell>{professionalAppointment.service.name}</Table.Cell>
                <Table.Cell>
                  {professionalAppointment.durationInMinutes} min
                </Table.Cell>
                <Table.Cell>
                  {formatCurrencyInCents(professionalAppointment.priceInCents)}
                </Table.Cell>
                <Table.Cell>
                  <Badge
                    rounded="lg"
                    colorPalette={
                      getBadgeAppointmentColor[professionalAppointment.status]
                    }
                  >
                    {appointmentStatusLabel[professionalAppointment.status]}
                  </Badge>
                </Table.Cell>
              </Table.Row>
            )}
          </For>
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  )
}

export default ProfessionalAppointmentsTable
