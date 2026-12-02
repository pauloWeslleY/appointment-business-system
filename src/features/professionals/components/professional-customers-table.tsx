import {
  Avatar,
  For,
  HStack,
  Icon,
  IconButton,
  Stack,
  Table,
  Text,
} from '@chakra-ui/react'
import { History } from 'lucide-react'

import { Tooltip } from '@/components/ui/tooltip'
import { tableColumnsCss, tableRowsCss } from '@/theme/styles/global-styles'

import { useProfessionalCustomersTable } from '../hooks/use-professional-customers-table'
import type { ProfessionalCustomerApiResponse } from '../types/professional-portfolio-api.type'

interface ProfessionalCustomersTableProps {
  professionalCustomers: ProfessionalCustomerApiResponse[]
}

const ProfessionalCustomersTable = ({
  professionalCustomers,
}: ProfessionalCustomersTableProps) => {
  const {
    professionalCustomersColumns,
    professionalCustomersRows,
    openProfessionalCustomerHistory,
  } = useProfessionalCustomersTable(professionalCustomers)

  return (
    <Table.ScrollArea
      tabIndex={0}
      maxW="full"
      aria-label="Carteira de clientes: role para ver todas as colunas"
      rounded="lg"
    >
      <Table.Root variant="outline" minW="56rem">
        <Table.Header>
          <Table.Row {...tableRowsCss}>
            <For each={professionalCustomersColumns}>
              {(professionalCustomerColumn) => (
                <Table.ColumnHeader
                  key={professionalCustomerColumn}
                  {...tableColumnsCss}
                >
                  {professionalCustomerColumn}
                </Table.ColumnHeader>
              )}
            </For>
            <Table.ColumnHeader textAlign="right" {...tableColumnsCss}>
              Ações
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          <For each={professionalCustomersRows}>
            {(professionalCustomerRow) => (
              <Table.Row key={professionalCustomerRow.id} {...tableRowsCss}>
                <Table.Cell>
                  <HStack gap="3">
                    <Avatar.Root size="sm">
                      <Avatar.Fallback name={professionalCustomerRow.name} />
                      {professionalCustomerRow.imageUrl && (
                        <Avatar.Image src={professionalCustomerRow.imageUrl} />
                      )}
                    </Avatar.Root>
                    <Stack gap="0">
                      <Text fontWeight="medium">
                        {professionalCustomerRow.name}
                      </Text>
                      <Text textStyle="xs" color="app.fgMuted">
                        {professionalCustomerRow.customerSinceLabel}
                      </Text>
                    </Stack>
                  </HStack>
                </Table.Cell>
                <Table.Cell fontWeight="medium">
                  {professionalCustomerRow.concludedAppointments}
                </Table.Cell>
                <Table.Cell>
                  {professionalCustomerRow.lastVisitLabel}
                </Table.Cell>
                <Table.Cell>
                  {professionalCustomerRow.mostPerformedServiceName}
                </Table.Cell>
                <Table.Cell>
                  {professionalCustomerRow.nextAppointmentLabel}
                </Table.Cell>
                <Table.Cell textAlign="right">
                  <Tooltip content="Ver histórico de agendamentos" showArrow>
                    <IconButton
                      size="xs"
                      variant="ghost"
                      rounded="lg"
                      aria-label={`Ver histórico de agendamentos de ${professionalCustomerRow.name}`}
                      onClick={() =>
                        openProfessionalCustomerHistory(
                          professionalCustomerRow.id,
                        )
                      }
                    >
                      <Icon as={History} />
                    </IconButton>
                  </Tooltip>
                </Table.Cell>
              </Table.Row>
            )}
          </For>
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  )
}

export default ProfessionalCustomersTable
