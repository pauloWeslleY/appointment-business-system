import { Alert, Button } from '@chakra-ui/react'

interface FinancialQueryErrorAlertProps {
  title: string
  financialQueryError: Error
  onRetryFinancialQuery: () => void
}

const FinancialQueryErrorAlert = ({
  title,
  financialQueryError,
  onRetryFinancialQuery,
}: FinancialQueryErrorAlertProps) => {
  return (
    <Alert.Root status="error" rounded="lg" alignItems="center">
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>{title}</Alert.Title>
        <Alert.Description>{financialQueryError.message}</Alert.Description>
      </Alert.Content>
      <Button rounded="lg" size="sm" onClick={onRetryFinancialQuery}>
        Tentar novamente
      </Button>
    </Alert.Root>
  )
}

export default FinancialQueryErrorAlert
