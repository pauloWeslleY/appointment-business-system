import { Badge, Icon, IconButton, Table } from '@chakra-ui/react'
import { EllipsisVerticalIcon } from 'lucide-react'

import { tableRowsCss } from '@/theme/styles/global-styles'

import { mapStatusLegalEntity } from '../helpers/map-tax-information'
import type { LegalEntityListItemApiResponseType } from '../types/tax-information-api-response.type'

interface TaxInformationTableRowProps {
  taxInformation: LegalEntityListItemApiResponseType
  onMenuOpenTableActionsLegalEntities: (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    id: string,
  ) => void
}

const TaxInformationTableRow = ({
  taxInformation,
  onMenuOpenTableActionsLegalEntities,
}: TaxInformationTableRowProps) => {
  const statusLegalEntity = mapStatusLegalEntity(taxInformation.status)

  return (
    <Table.Row key={taxInformation.id} {...tableRowsCss}>
      <Table.Cell>{taxInformation.legalName}</Table.Cell>
      <Table.Cell>{taxInformation.tradeName}</Table.Cell>
      <Table.Cell>{taxInformation.maskedTaxId}</Table.Cell>

      <Table.Cell>
        <Badge
          size="sm"
          rounded="md"
          variant="surface"
          colorPalette={statusLegalEntity.color}
        >
          {statusLegalEntity.label}
        </Badge>
      </Table.Cell>

      <Table.Cell textAlign="right">
        <IconButton
          size="xs"
          variant="ghost"
          rounded="lg"
          onClick={(event) =>
            onMenuOpenTableActionsLegalEntities(event, taxInformation.id)
          }
        >
          <Icon as={EllipsisVerticalIcon} />
        </IconButton>
      </Table.Cell>
    </Table.Row>
  )
}

export default TaxInformationTableRow
