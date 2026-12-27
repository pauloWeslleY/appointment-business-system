import { Alert, Button, Flex } from '@chakra-ui/react'
import { Link, useParams } from '@tanstack/react-router'

import { MenuSettingsEstablishment } from '@/features/establishment/constants/menu-tab-establishment-update'
import { useEstablishmentStaffingMode } from '@/features/establishment/hooks/use-establishment-staffing-mode'

const SoloStaffingModeAlert = () => {
  const establishmentSlug = useParams({
    from: '/_app/_authenticated/dashboard/$slug',
    select: (params) => params.slug,
  })

  const { isSoloEstablishment, canSwitchEstablishmentToTeam } =
    useEstablishmentStaffingMode()

  if (!isSoloEstablishment) {
    return null
  }

  return (
    <Alert.Root
      status="info"
      variant="subtle"
      rounded="lg"
      alignItems="center"
      flexDir={{ base: 'column', md: 'row' }}
    >
      <Flex gap="2">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Estabelecimento individual</Alert.Title>
          <Alert.Description>
            Você é o profissional deste estabelecimento e sua agenda segue o
            horário de funcionamento. Para cadastrar outros profissionais, passe
            a operar com equipe.
          </Alert.Description>
        </Alert.Content>
      </Flex>

      {canSwitchEstablishmentToTeam && (
        <Button asChild size="sm" rounded="lg" variant="surface">
          <Link
            to="/dashboard/$slug/config"
            params={{
              slug: establishmentSlug,
            }}
            search={{
              tab: MenuSettingsEstablishment.STAFFING_MODE,
            }}
          >
            Alterar modo operacional
          </Link>
        </Button>
      )}
    </Alert.Root>
  )
}

export default SoloStaffingModeAlert
