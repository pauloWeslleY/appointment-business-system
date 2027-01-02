import {
  Button,
  CloseButton,
  Dialog,
  Icon,
  List,
  Portal,
  Text,
} from '@chakra-ui/react'
import { UsersRoundIcon } from 'lucide-react'

import { contentCss } from '@/theme/styles/global-styles'

interface DialogSwitchEstablishmentToTeamProps {
  open: boolean
  isPendingSwitchEstablishmentToTeam: boolean
  onOpenChange: (isDialogOpen: boolean) => void
  onConfirmSwitchEstablishmentToTeam: () => void
}

const DialogSwitchEstablishmentToTeam = ({
  open,
  isPendingSwitchEstablishmentToTeam,
  onOpenChange,
  onConfirmSwitchEstablishmentToTeam,
}: DialogSwitchEstablishmentToTeamProps) => {
  return (
    <Dialog.Root
      size={{
        lgDown: 'xs',
        lg: 'sm',
      }}
      role="alertdialog"
      motionPreset="slide-in-bottom"
      placement="center"
      open={open}
      onOpenChange={(dialogOpenChange) => onOpenChange(dialogOpenChange.open)}
    >
      <Dialog.Trigger asChild>
        <Button
          size="sm"
          rounded="lg"
          colorPalette="brand"
          alignSelf={{
            base: 'center',
            md: 'flex-end',
          }}
        >
          <Icon as={UsersRoundIcon} boxSize="4" />
          Passar a operar com equipe
        </Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop backdropFilter="blur(4px)" bg="blackAlpha.300" />
        <Dialog.Positioner px={{ smDown: '3' }}>
          <Dialog.Content css={contentCss}>
            <Dialog.Header>
              <Dialog.Title>Operar com equipe</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body spaceY="3">
              <Text>
                Ao confirmar, o estabelecimento passa a operar com equipe:
              </Text>
              <List.Root ps="4" gap="1" textStyle="sm">
                <List.Item>
                  Você poderá cadastrar e convidar outros profissionais.
                </List.Item>
                <List.Item>
                  O profissional atual, os serviços, os horários e o histórico
                  de agendamentos são preservados.
                </List.Item>
                <List.Item>
                  Esta alteração não pode ser desfeita: o estabelecimento não
                  volta a ser individual.
                </List.Item>
              </List.Root>
            </Dialog.Body>
            <Dialog.Footer flexWrap="wrap" gap="2">
              <Dialog.ActionTrigger asChild>
                <Button
                  size="sm"
                  variant="solid"
                  rounded="lg"
                  colorPalette="red"
                  disabled={isPendingSwitchEstablishmentToTeam}
                >
                  Cancelar
                </Button>
              </Dialog.ActionTrigger>
              <Button
                size="sm"
                rounded="lg"
                colorPalette="brand"
                loading={isPendingSwitchEstablishmentToTeam}
                onClick={onConfirmSwitchEstablishmentToTeam}
              >
                Confirmar alteração
              </Button>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}

export default DialogSwitchEstablishmentToTeam
