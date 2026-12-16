import { Alert, Box, Button, Container, Flex, Stack } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import { LogOut, RocketIcon } from 'lucide-react'

import Header from '@/components/layout/header'
import { ColorModeButton } from '@/components/ui/color-mode'
import { toaster } from '@/components/ui/toaster'
import OnboardingSetupStep from '@/features/onboarding/components/onboarding-setup-step'
import OnboardingStepsProgress from '@/features/onboarding/components/onboarding-steps-progress'
import { useOnboarding } from '@/features/onboarding/hooks/use-onboarding'
import { authClient } from '@/lib/auth'
import { useLogout } from '@/shared/hooks/use-logout'

export const Route = createFileRoute('/_app/organization-profile/')({
  loader: async () => await authClient.organization.list(),
  component: OrganzationProfilePage,
  head: () => ({
    meta: [
      {
        title: 'Configurar perfil empresarial | Agendros',
      },
    ],
  }),
})

function OrganzationProfilePage() {
  const organization = Route.useLoaderData()
  const navigate = Route.useNavigate()
  const { handleLogout } = useLogout()
  const { isOnboardingPending } = useOnboarding()

  const handleBackToDashboard = () => {
    if (organization.error) {
      toaster.warning({
        title: 'Erro ao acessar o painel',
        description:
          'Não foi possível carregar as informações do perfil empresarial.',
      })

      return
    }

    if (organization.data.length === 0) {
      toaster.warning({
        title: 'Atenção',
        description: 'Sua conta ainda não possui um perfil empresarial.',
      })

      return
    }

    navigate({ to: '/establishment' })
  }

  return (
    <Container maxW="breakpoint-xl" py={{ base: '4', md: '10' }} pos="relative">
      <Box pos="absolute" top="2" right="2">
        <ColorModeButton rounded="full" variant="ghost" />
      </Box>

      <Box spaceY={{ base: '4', lg: '8' }} pt="10">
        <Header.Root>
          <Header.Icon icon={RocketIcon} />
          <Header.Title>Configuração inicial</Header.Title>
        </Header.Root>

        <Stack gap={{ base: '4', lg: '6' }}>
          <Alert.Root
            status="info"
            variant="surface"
            rounded="xl"
            flexWrap="wrap"
          >
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Cadastro necessário</Alert.Title>
              <Alert.Description>
                Sua conta ainda não possui um perfil empresarial. Conclua esta
                etapa para configurar seus estabelecimentos e gerenciar seus
                agendamentos.
              </Alert.Description>
            </Alert.Content>

            <Flex align="center" gap="2" flexWrap="wrap">
              <Button
                variant="outline"
                rounded="lg"
                size="2xs"
                onClick={handleBackToDashboard}
              >
                Voltar para o painel
              </Button>
              <Button
                colorPalette="primary"
                variant="surface"
                rounded="lg"
                size="2xs"
                onClick={handleLogout}
              >
                <LogOut />
                Sair
              </Button>
            </Flex>
          </Alert.Root>

          {isOnboardingPending && <OnboardingStepsProgress />}
          <OnboardingSetupStep />
        </Stack>
      </Box>
    </Container>
  )
}
