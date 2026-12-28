import {
  Box,
  CloseButton,
  Drawer,
  Flex,
  For,
  Icon,
  Portal,
  Separator,
  Stack,
} from '@chakra-ui/react'
import { Menu } from 'lucide-react'
import { useState } from 'react'

import ButtonLogout from '@/components/button-logout'
import CurrentPlan from '@/components/layout/current-plain/current-plain'
import Logotipo from '@/components/logotipo'
import MenuSelectEstablishment from '@/features/establishment/components/menu-select-establishment'
import type { EstablishmentSlugApiResponse } from '@/features/establishment/types/get-establishment-api.response.type'
import type { SidebarNavigation } from '@/shared/types/menu-item.type'
import { contentCss } from '@/theme/styles/global-styles'

import SidebarBottomNavigationItem from './sidebar-bottom-navigation-item'
import SidebarCurrentUser from './sidebar-current-user'
import SidebarItem from './sidebar-item'
import SideBarNavTitle from './sidebar-nav-title'

interface SidebarMobileProps {
  navigation: SidebarNavigation
  establishment?: EstablishmentSlugApiResponse
}

const SidebarMobile = ({ navigation, establishment }: SidebarMobileProps) => {
  const [open, setOpen] = useState(false)
  const { menu, activePath, onNavigate } = navigation

  return (
    <Drawer.Root
      placement="start"
      size="xs"
      open={open}
      onOpenChange={(details) => setOpen(details.open)}
    >
      <Drawer.Trigger asChild>
        <SidebarBottomNavigationItem type="button" active={open}>
          <Icon as={Menu} boxSize="5" />
          Mais
        </SidebarBottomNavigationItem>
      </Drawer.Trigger>
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content css={contentCss} bg="sidebar.aside.bg" minW="370px">
            <Drawer.Header
              flexShrink="0"
              px="4"
              py="5"
              pr="10"
              borderBottomWidth="1px"
              borderColor={{
                _light: 'slate.400',
                _dark: 'slate.800',
              }}
            >
              <Drawer.Title srOnly>Menu de navegação</Drawer.Title>
              <Logotipo
                variant="horizontal"
                w="full"
                h="14"
                objectFit="contain"
                objectPosition="left"
              />
            </Drawer.Header>

            <Drawer.Body
              display="flex"
              flexDirection="column"
              minH="0"
              gap="4"
              p="4"
              pb="calc(env(safe-area-inset-bottom, 0px) + 16px)"
            >
              {establishment && (
                <MenuSelectEstablishment
                  organizationId={establishment.organizationId}
                />
              )}

              <Box w="full" flex="1" flexShrink="0">
                <Flex
                  as="nav"
                  direction="column"
                  fontSize="sm"
                  aria-label="Main Navigation"
                  gap="1"
                >
                  <For each={menu}>
                    {(item) => {
                      if (item.type === 'header') {
                        return (
                          <SideBarNavTitle key={item.label} collapsed="open">
                            {item.label}
                          </SideBarNavTitle>
                        )
                      }

                      return (
                        <SidebarItem
                          key={item.path}
                          expanded
                          icon={item.icon}
                          active={activePath(item.path)}
                          onClick={() => {
                            onNavigate(item.path)
                            setOpen(false)
                          }}
                        >
                          {item.label}
                        </SidebarItem>
                      )
                    }}
                  </For>
                </Flex>
              </Box>

              <Stack
                as="footer"
                mt="auto"
                gap="4"
                w="full"
                flexShrink="0"
                pt="4"
                borderTopWidth="1px"
                borderColor={{
                  _light: 'slate.400',
                  _dark: 'slate.800',
                }}
              >
                <CurrentPlan expanded onNavigate={() => setOpen(false)} />
                <Separator
                  borderColor={{
                    _light: 'slate.400',
                    _dark: 'slate.800',
                  }}
                />
                <SidebarCurrentUser expanded />
                <ButtonLogout expanded />
              </Stack>
            </Drawer.Body>

            <Drawer.CloseTrigger asChild>
              <CloseButton size="xs" rounded="full" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}

export default SidebarMobile
