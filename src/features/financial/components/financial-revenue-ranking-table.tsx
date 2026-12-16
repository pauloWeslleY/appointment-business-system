import { For, HStack, Progress, Table, Text } from '@chakra-ui/react'

import { formatCurrencyInCents } from '@/shared/utils/formatted-price'
import { tableColumnsCss, tableRowsCss } from '@/theme/styles/global-styles'

import type { FinancialRevenueRankingRow } from '../types/financial-revenue-ranking-row.type'
import { formatFinancialPercentage } from '../utils/format-financial-values'

interface FinancialRevenueRankingTableProps {
  rankingNameColumnLabel: string
  revenueRankingRows: FinancialRevenueRankingRow[]
}

const validColumns = (rankingNameColumnLabel: string, columnLabel: string) => {
  const columns = new Set([rankingNameColumnLabel, 'Participação'])
  return columns.has(columnLabel)
}

const FinancialRevenueRankingTable = ({
  rankingNameColumnLabel,
  revenueRankingRows,
}: FinancialRevenueRankingTableProps) => {
  return (
    <Table.ScrollArea
      tabIndex={0}
      maxW="full"
      aria-label="Financial Revenue Ranking Table: role para ver todas as colunas"
      rounded="lg"
    >
      <Table.Root size="sm" variant="outline" minW="560px">
        <Table.Header>
          <Table.Row {...tableRowsCss}>
            <For
              each={[
                rankingNameColumnLabel,
                'Faturamento',
                'Atendimentos',
                'Ticket médio',
                'Participação',
              ]}
            >
              {(columnLabel) => {
                const isSpecialColumn = validColumns(
                  rankingNameColumnLabel,
                  columnLabel,
                )

                return (
                  <Table.ColumnHeader
                    key={columnLabel}
                    css={tableColumnsCss}
                    w={columnLabel === 'Participação' ? '200px' : 'inherit'}
                    textAlign={!isSpecialColumn ? 'end' : 'inherit'}
                  >
                    {columnLabel}
                  </Table.ColumnHeader>
                )
              }}
            </For>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          <For each={revenueRankingRows}>
            {(revenueRankingRow) => (
              <Table.Row
                key={revenueRankingRow.rankingRowId}
                css={tableRowsCss}
              >
                <Table.Cell fontWeight="medium">
                  {revenueRankingRow.name}
                </Table.Cell>
                <Table.Cell textAlign="end">
                  {formatCurrencyInCents(revenueRankingRow.revenue)}
                </Table.Cell>
                <Table.Cell textAlign="end">
                  {revenueRankingRow.concludedCount}
                </Table.Cell>
                <Table.Cell textAlign="end">
                  {revenueRankingRow.averageTicket === null
                    ? '—'
                    : formatCurrencyInCents(revenueRankingRow.averageTicket)}
                </Table.Cell>
                <Table.Cell>
                  <HStack gap="2">
                    <Progress.Root
                      flex="1"
                      size="sm"
                      colorPalette="primary"
                      value={revenueRankingRow.share ?? 0}
                      aria-label={`Participação de ${revenueRankingRow.name} no faturamento`}
                    >
                      <Progress.Track rounded="full">
                        <Progress.Range />
                      </Progress.Track>
                    </Progress.Root>
                    <Text textStyle="xs" minW="12" textAlign="end">
                      {revenueRankingRow.share === null
                        ? '—'
                        : formatFinancialPercentage(revenueRankingRow.share)}
                    </Text>
                  </HStack>
                </Table.Cell>
              </Table.Row>
            )}
          </For>
        </Table.Body>
      </Table.Root>
    </Table.ScrollArea>
  )
}

export default FinancialRevenueRankingTable
