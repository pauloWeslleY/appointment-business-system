import { Badge, Box, chakra, For, Table } from '@chakra-ui/react'
import { parseAsInteger, useQueryStates } from 'nuqs'
import { useMemo, useTransition } from 'react'

import PaginationTable from '@/components/layout/pagination-table'
import Loader from '@/components/loader'
import { appointmentColumnDate } from '@/features/appointment/helpers/appointment-date'

import { dashboardAppointmentStatusLabels } from '../types/dashboard-appointment-status.type'
import type { DailyAppointmentsDashboardApiResponse } from '../types/get-daily-appointments-dashboard.api.type'

interface TableDailyBookingsEstablishmentDashboardProps {
  appointments: DailyAppointmentsDashboardApiResponse
}

const TableCell = chakra(Table.Cell, {
  base: {
    borderBottomColor: { _light: 'slate.200', _dark: 'slate.500/20' },
  },
})

const TableDailyBookingsEstablishmentDashboard = ({
  appointments,
}: TableDailyBookingsEstablishmentDashboardProps) => {
  const [isPendingTableDailyBookingsEstablishmentDashboard, startTransition] =
    useTransition()
  const [pagination, setPagination] = useQueryStates(
    {
      page: parseAsInteger.withDefault(1),
      page_size: parseAsInteger.withDefault(5),
    },
    {
      shallow: true,
    },
  )

  const getTableDailyBookingsEstablishmentDashboard = useMemo(() => {
    const start = (pagination.page - 1) * pagination.page_size
    const end = start + pagination.page_size
    return appointments.slice(start, end)
  }, [appointments, pagination.page, pagination.page_size])

  return (
    <Box spaceY="2">
      {isPendingTableDailyBookingsEstablishmentDashboard && (
        <Loader message="Carregando agendamentos..." h="3xs" />
      )}

      {!isPendingTableDailyBookingsEstablishmentDashboard && (
        <Table.ScrollArea
          maxW="full"
          tabIndex={0}
          aria-label="Agendamentos do dia: role para ver todas as colunas"
        >
          <Table.Root size="sm" variant="line" minW="32rem">
            <Table.Header>
              <Table.Row bg="transparent">
                <For each={['Cliente', 'Data', 'Serviço', 'Status']}>
                  {(header) => (
                    <Table.ColumnHeader
                      color={{ _light: 'sea.600', _dark: 'sea.500' }}
                      borderBottomColor={{
                        _light: 'slate.200',
                        _dark: 'slate.500/20',
                      }}
                    >
                      {header}
                    </Table.ColumnHeader>
                  )}
                </For>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <For each={getTableDailyBookingsEstablishmentDashboard}>
                {(appointment) => {
                  const statusLabel =
                    dashboardAppointmentStatusLabels[appointment.status]

                  return (
                    <Table.Row key={appointment.id} bg="transparent">
                      <TableCell>{appointment.user}</TableCell>
                      <TableCell>
                        {appointmentColumnDate(appointment.dateAppointment)}
                      </TableCell>
                      <TableCell>{appointment.service}</TableCell>
                      <TableCell>
                        <Badge colorPalette={statusLabel.color} w="fit">
                          {statusLabel.label}
                        </Badge>
                      </TableCell>
                    </Table.Row>
                  )
                }}
              </For>
            </Table.Body>
          </Table.Root>
        </Table.ScrollArea>
      )}

      <PaginationTable
        count={appointments.length}
        pageSize={pagination.page_size}
        page={pagination.page}
        onPageChange={(details) =>
          startTransition(() => {
            setPagination({
              page: details.page,
              page_size: details.pageSize,
            })
          })
        }
      />
    </Box>
  )
}

export default TableDailyBookingsEstablishmentDashboard
