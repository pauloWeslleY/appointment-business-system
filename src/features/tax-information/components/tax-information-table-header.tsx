import { chakra, For, Table } from '@chakra-ui/react'

import { tableColumnsCss, tableRowsCss } from '@/theme/styles/global-styles'

const ColumnHeader = chakra(Table.ColumnHeader, {
  base: { ...tableColumnsCss },
})

const TaxInformationTableHeader = () => {
  return (
    <Table.Header>
      <Table.Row {...tableRowsCss}>
        <For each={['Razão Social', 'Nome Fantasia', 'Documento', 'Situação']}>
          {(column) => <ColumnHeader key={column}>{column}</ColumnHeader>}
        </For>
        <ColumnHeader textAlign="right">Ações</ColumnHeader>
      </Table.Row>
    </Table.Header>
  )
}

export default TaxInformationTableHeader
