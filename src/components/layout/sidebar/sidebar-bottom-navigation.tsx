import { Box, Circle, Float, For, Grid, Icon } from '@chakra-ui/react'
import { BellIcon } from 'lucide-react'
import { type PropsWithChildren } from 'react'

import { useBottomNavigationAppointmentNotifications } from '@/features/appointment-notifications/hooks/use-bottom-navigation-appointment-notifications'
import type { EstablishmentSlugApiResponse } from '@/features/establishment/types/get-establishment-api.response.type'
import type { SidebarNavigation } from '@/shared/types/menu-item.type'

import SidebarBottomNavigationItem from './sidebar-bottom-navigation-item'
import SidebarMobile from './sidebar-mobile'

const FIXED_BOTTOM_NAVIGATION_ITEMS_COUNT = 2
const BOTTOM_NAVIGATION_RESERVED_HEIGHT =
  'calc(4rem + env(safe-area-inset-bottom, 0px))'

interface SidebarBottomNavigationProps {
  navigation: SidebarNavigation
  establishment?: EstablishmentSlugApiResponse
}

const SidebarBottomNavigation = ({
  children,
  navigation,
  establishment,
}: PropsWithChildren<SidebarBottomNavigationProps>) => {
  const {
    appointmentNotificationsUnreadBadge,
    hasUnreadAppointmentNotifications,
    isAppointmentNotificationsActive,
    openAppointmentNotifications,
  } = useBottomNavigationAppointmentNotifications(establishment)

  const bottomNavigationColumnsCount =
    navigation.shortcuts.length + FIXED_BOTTOM_NAVIGATION_ITEMS_COUNT

  return (
    <>
      <Box
        aria-hidden
        display={{ base: 'block', lg: 'none' }}
        h={BOTTOM_NAVIGATION_RESERVED_HEIGHT}
      />

      <Grid
        as="nav"
        aria-label="Navegação principal"
        display={{ base: 'grid', lg: 'none' }}
        templateColumns={`repeat(${bottomNavigationColumnsCount}, minmax(0, 1fr))`}
        position="fixed"
        insetX="0"
        bottom="0"
        zIndex="sticky"
        px="2"
        pb="env(safe-area-inset-bottom, 0px)"
        bg="sidebar.aside.bg"
        borderTopWidth="1px"
        borderColor="border.muted"
      >
        <For each={navigation.shortcuts}>
          {(shortcut) => (
            <SidebarBottomNavigationItem
              key={shortcut.label}
              type="button"
              active={navigation.activePath(shortcut.path)}
              onClick={() => navigation.onNavigate(shortcut.path)}
            >
              <Icon as={shortcut.icon} boxSize="5" />
              {shortcut.label}
            </SidebarBottomNavigationItem>
          )}
        </For>

        <SidebarBottomNavigationItem
          type="button"
          active={isAppointmentNotificationsActive}
          onClick={openAppointmentNotifications}
        >
          <Box position="relative">
            <Icon as={BellIcon} boxSize="5" />
            {hasUnreadAppointmentNotifications && (
              <Float placement="top-end">
                <Circle size="4" bg="blue.600" color="white" fontSize="2xs">
                  {appointmentNotificationsUnreadBadge}
                </Circle>
              </Float>
            )}
          </Box>
          Notificações
        </SidebarBottomNavigationItem>

        <SidebarMobile navigation={navigation} establishment={establishment}>
          {children}
        </SidebarMobile>
      </Grid>
    </>
  )
}

export default SidebarBottomNavigation
