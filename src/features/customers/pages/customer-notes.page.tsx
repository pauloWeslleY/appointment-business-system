import { EmptyState, Text, VStack } from '@chakra-ui/react'
import { NotebookPen } from 'lucide-react'

import { useCustomerDetailsProfile } from '../hooks/use-customer-details-profile'

const CustomerNotesPage = () => {
  const { customerNotes, hasCustomerNotes } = useCustomerDetailsProfile()

  if (!hasCustomerNotes) {
    return (
      <EmptyState.Root>
        <EmptyState.Content>
          <EmptyState.Indicator>
            <NotebookPen />
          </EmptyState.Indicator>
          <VStack textAlign="center">
            <EmptyState.Title>Nenhuma anotação</EmptyState.Title>
            <EmptyState.Description>
              As observações do cadastro do cliente aparecem aqui.
            </EmptyState.Description>
          </VStack>
        </EmptyState.Content>
      </EmptyState.Root>
    )
  }

  return (
    <Text whiteSpace="pre-wrap" textStyle="sm">
      {customerNotes}
    </Text>
  )
}

export default CustomerNotesPage
