import { Alert, Badge, HStack, Stack, Text } from '@chakra-ui/react'

import DialogSwitchEstablishmentToTeam from '../components/dialog-switch-establishment-to-team'
import { useEstablishmentStaffingMode } from '../hooks/use-establishment-staffing-mode'

const EstablishmentStaffingModeSettingsPage = () => {
  const {
    isSoloEstablishment,
    canSwitchEstablishmentToTeam,
    currentStaffingModeLabel,
    currentStaffingModeDescription,
    isSwitchToTeamDialogOpen,
    isPendingSwitchEstablishmentToTeam,
    changeSwitchToTeamDialogOpen,
    confirmSwitchEstablishmentToTeam,
  } = useEstablishmentStaffingMode()

  return (
    <Stack gap="4">
      <Stack gap="1">
        <HStack gap="2">
          <Text fontWeight="semibold">Modo operacional</Text>
          <Badge
            rounded="md"
            colorPalette={isSoloEstablishment ? 'blue' : 'green'}
          >
            {currentStaffingModeLabel}
          </Badge>
        </HStack>

        <Text textStyle="sm" color="fg.muted">
          {currentStaffingModeDescription}
        </Text>
      </Stack>

      {canSwitchEstablishmentToTeam && (
        <Stack>
          <Alert.Root status="info" variant="subtle" rounded="lg">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Sua equipe cresceu?</Alert.Title>
              <Alert.Description>
                Passe a operar com equipe para cadastrar outros profissionais.
                Esta alteração é definitiva.
              </Alert.Description>
            </Alert.Content>
          </Alert.Root>

          <DialogSwitchEstablishmentToTeam
            open={isSwitchToTeamDialogOpen}
            isPendingSwitchEstablishmentToTeam={
              isPendingSwitchEstablishmentToTeam
            }
            onOpenChange={changeSwitchToTeamDialogOpen}
            onConfirmSwitchEstablishmentToTeam={
              confirmSwitchEstablishmentToTeam
            }
          />
        </Stack>
      )}

      {isSoloEstablishment && !canSwitchEstablishmentToTeam && (
        <Alert.Root status="warning" variant="subtle" rounded="lg">
          <Alert.Indicator />
          <Alert.Title>
            Somente quem pode editar o estabelecimento consegue alterar o modo
            operacional.
          </Alert.Title>
        </Alert.Root>
      )}
    </Stack>
  )
}

export default EstablishmentStaffingModeSettingsPage
