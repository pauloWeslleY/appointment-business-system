import { Alert, Button } from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'

import { useOnboarding } from '../hooks/use-onboarding'

const OnboardingPendingAlert = () => {
  const { isOnboardingPending } = useOnboarding()

  if (!isOnboardingPending) {
    return null
  }

  return (
    <Alert.Root
      status="info"
      variant="surface"
      rounded="xl"
      alignItems="center"
    >
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title>Configuração inicial pendente</Alert.Title>
        <Alert.Description>
          Conclua as etapas guiadas para deixar seu estabelecimento pronto para
          receber agendamentos.
        </Alert.Description>
      </Alert.Content>
      <Button asChild size="sm" rounded="lg" colorPalette="brand">
        <Link to="/onboarding">Continuar configuração</Link>
      </Button>
    </Alert.Root>
  )
}

export default OnboardingPendingAlert
