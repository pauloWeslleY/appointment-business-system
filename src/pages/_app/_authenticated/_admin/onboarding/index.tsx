import { Box } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import { RocketIcon } from 'lucide-react'

import Header from '@/components/layout/header'
import OnboardingGuidePage from '@/features/onboarding/pages/onboarding-guide.page'

export const Route = createFileRoute('/_app/_authenticated/_admin/onboarding/')(
  {
    component: OnboardingPage,
    head: () => ({
      meta: [
        {
          title: 'Configuração inicial | Agendros',
        },
      ],
    }),
  },
)

function OnboardingPage() {
  return (
    <Box spaceY={{ base: '4', lg: '8' }} pb="4">
      <Header.Root>
        <Header.Icon icon={RocketIcon} />
        <Header.Title>Configuração inicial</Header.Title>
      </Header.Root>

      <OnboardingGuidePage />
    </Box>
  )
}
