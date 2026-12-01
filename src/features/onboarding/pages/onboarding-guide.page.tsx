import { Alert, Button, Skeleton, Stack } from '@chakra-ui/react'
import { Link } from '@tanstack/react-router'

import OnboardingCurrentStepCard from '../components/onboarding-current-step-card'
import OnboardingStepsProgress from '../components/onboarding-steps-progress'
import { useOnboardingPage } from '../hooks/use-onboarding-page'

const OnboardingGuidePage = () => {
  const {
    onboardingError,
    isLoadingOnboarding,
    isOnboardingApplicable,
    isOnboardingCompleted,
    retryOnboarding,
    onboardingEstablishmentSlug,
    currentOnboardingStep,
    currentOnboardingStepIndex,
    canCompleteOnboarding,
    isFinishStep,
    isPendingCompleteOnboarding,
    confirmCompleteOnboarding,
  } = useOnboardingPage()

  if (isLoadingOnboarding) {
    return (
      <Stack gap="4">
        <Skeleton height="48px" rounded="lg" />
        <Skeleton height="200px" rounded="xl" />
      </Stack>
    )
  }

  if (onboardingError) {
    return (
      <Alert.Root status="error" variant="surface" rounded="xl">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>
            Não foi possível carregar a configuração inicial
          </Alert.Title>
          <Alert.Description>{onboardingError.message}</Alert.Description>
        </Alert.Content>
        <Button size="sm" rounded="lg" onClick={retryOnboarding}>
          Tentar novamente
        </Button>
      </Alert.Root>
    )
  }

  if (!isOnboardingApplicable) {
    return (
      <Alert.Root status="info" variant="surface" rounded="xl">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Cadastre o primeiro estabelecimento</Alert.Title>
          <Alert.Description>
            A configuração guiada é exclusiva de quem administra o perfil
            empresarial. Você ainda pode cadastrar o estabelecimento
            diretamente.
          </Alert.Description>
        </Alert.Content>
        <Button asChild size="sm" rounded="lg" variant="surface">
          <Link to="/establishment/new">Cadastrar estabelecimento</Link>
        </Button>
      </Alert.Root>
    )
  }

  if (isOnboardingCompleted) {
    return (
      <Alert.Root status="success" variant="surface" rounded="xl">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Configuração inicial concluída</Alert.Title>
          <Alert.Description>
            Seu estabelecimento já está pronto para receber agendamentos.
          </Alert.Description>
        </Alert.Content>
        <Button asChild size="sm" rounded="lg" variant="surface">
          <Link to="/establishment">Ver estabelecimentos</Link>
        </Button>
      </Alert.Root>
    )
  }

  return (
    <Stack gap={{ base: '4', lg: '6' }}>
      <OnboardingStepsProgress
        currentOnboardingStepIndex={currentOnboardingStepIndex}
      />

      {currentOnboardingStep && (
        <OnboardingCurrentStepCard
          currentOnboardingStep={currentOnboardingStep}
          onboardingEstablishmentSlug={onboardingEstablishmentSlug}
          canCompleteOnboarding={canCompleteOnboarding}
          isFinishStep={isFinishStep}
          isPendingCompleteOnboarding={isPendingCompleteOnboarding}
          onConfirmCompleteOnboarding={confirmCompleteOnboarding}
        />
      )}
    </Stack>
  )
}

export default OnboardingGuidePage
