import { For, Portal, Select } from '@chakra-ui/react'

import {
  contentCss,
  inputFieldCss,
  menuItemCss,
} from '@/theme/styles/global-styles'

import { useAdminAppointmentNotificationsEstablishment } from '../hooks/use-admin-appointment-notifications-establishment'

const SelectAppointmentNotificationsEstablishment = () => {
  const {
    notificationsEstablishmentsCollection,
    selectedNotificationsEstablishmentValue,
    changeNotificationsEstablishment,
  } = useAdminAppointmentNotificationsEstablishment()

  return (
    <Select.Root
      size="sm"
      variant="subtle"
      collection={notificationsEstablishmentsCollection}
      value={selectedNotificationsEstablishmentValue}
      onValueChange={(selectedEstablishment) =>
        changeNotificationsEstablishment(selectedEstablishment.value)
      }
      w={{ base: 'full', md: '280px' }}
    >
      <Select.HiddenSelect />
      <Select.Label srOnly>Estabelecimento</Select.Label>
      <Select.Control>
        <Select.Trigger {...inputFieldCss}>
          <Select.ValueText placeholder="Selecione o estabelecimento" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content css={contentCss}>
            <For each={notificationsEstablishmentsCollection.items}>
              {(memberEstablishment) => (
                <Select.Item
                  key={memberEstablishment.id}
                  item={memberEstablishment}
                  {...menuItemCss}
                >
                  {memberEstablishment.name}
                  <Select.ItemIndicator />
                </Select.Item>
              )}
            </For>
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  )
}

export default SelectAppointmentNotificationsEstablishment
