import { For, Icon, Menu, Portal, Skeleton } from '@chakra-ui/react'
import { ChevronsUpDownIcon } from 'lucide-react'

import {
  contentCss,
  inputFieldCss,
  skeletonCss,
} from '@/theme/styles/global-styles'

import { useMenuSelectEstablishment } from './hooks/use-menu-select-establishment'
import ItemMenuSelectEstablishment from './item-menu-selecet-establishment'
import { MenuEstablishmentDetail } from './menu-establishment-detail'

interface MenuSelectEstablishmentByOrganizationProps {
  organizationId?: string
}

const MenuSelectEstablishment = ({
  organizationId,
}: MenuSelectEstablishmentByOrganizationProps) => {
  const {
    establishment,
    menuSelectEstablishment,
    isLoadingEstablishments,
    organizationEstablishmentOptions,
  } = useMenuSelectEstablishment(organizationId)

  if (isLoadingEstablishments) {
    return (
      <Skeleton
        h={{
          base: '8',
          lg: '10',
        }}
        w={{
          base: '44',
          lg: '52',
        }}
        css={skeletonCss}
      />
    )
  }

  return (
    <Menu.RootProvider value={menuSelectEstablishment}>
      <Menu.Trigger
        cursor="pointer"
        overflowWrap="anywhere"
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        py="1.5"
        px="2"
        css={inputFieldCss}
        minW={{
          base: 'full',
          xl: '350px',
        }}
      >
        <MenuEstablishmentDetail establishment={establishment} />

        <Icon as={ChevronsUpDownIcon} boxSize="4" mr="2" />
      </Menu.Trigger>

      <Portal>
        <Menu.Positioner>
          <Menu.Content
            css={contentCss}
            minW={{
              base: 'var(--reference-width)',
              xl: '350px',
            }}
          >
            <For
              each={organizationEstablishmentOptions.items}
              fallback={
                <Menu.Item disabled value="">
                  Sem estabelecimentos
                </Menu.Item>
              }
            >
              {(establishment) => (
                <ItemMenuSelectEstablishment
                  key={establishment.id}
                  establishment={establishment}
                />
              )}
            </For>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.RootProvider>
  )
}

export default MenuSelectEstablishment
