import { Box, For } from '@chakra-ui/react'
import { Navigate } from '@tanstack/react-router'
import { type ReactNode } from 'react'

import Sidebar from '@/components/layout/sidebar'

import MenuSelectEstablishment from '../components/menu-select-establishment'
import {
  loadBottomNavigationDashboardEstablishment,
  loadMenuDashboardEstablishment,
} from '../constants/menu-dashboard-establishment'
import { useEstablishmentLayout } from '../hooks/use-establishment-layout'
import type { EstablishmentSlugApiResponse } from '../types/get-establishment-api.response.type'

interface EstablishmentLayoutProps {
  establishment: EstablishmentSlugApiResponse
  organizationId: string
  children: ReactNode
}

const EstablishmentLayout = ({
  children,
  establishment,
  organizationId,
}: EstablishmentLayoutProps) => {
  const {
    isEstablishmentRootPath,
    isEstablishmentMenuCollapsed,
    isEstablishmentMenuPathActive,
    navigateToEstablishmentMenuPath,
  } = useEstablishmentLayout(establishment)

  if (isEstablishmentRootPath) {
    return (
      <Navigate
        to="/dashboard/$slug/overview"
        params={{
          slug: establishment.slug,
        }}
      />
    )
  }

  return (
    <Sidebar.Root>
      <Sidebar.Aside>
        <For each={loadMenuDashboardEstablishment}>
          {(item) => {
            if (item.type === 'header') {
              return (
                <Sidebar.NavTitle
                  key={item.label}
                  collapsed={isEstablishmentMenuCollapsed ? 'closed' : 'open'}
                >
                  {item.label}
                </Sidebar.NavTitle>
              )
            }

            return (
              <Sidebar.Nav
                key={item.path}
                icon={item.icon}
                active={isEstablishmentMenuPathActive(item.path)}
                onClick={() => navigateToEstablishmentMenuPath(item.path)}
              >
                {item.label}
              </Sidebar.Nav>
            )
          }}
        </For>
      </Sidebar.Aside>

      <Sidebar.Content>
        <Sidebar.Header establishment={establishment}>
          <Box
            display={{
              base: 'none',
              lg: 'block',
            }}
          >
            <MenuSelectEstablishment organizationId={organizationId} />
          </Box>
        </Sidebar.Header>

        <Sidebar.Body>
          <Box
            w="full"
            minW="0"
            maxW="breakpoint-2xl"
            mx={{
              base: 0,
              xl: 'auto',
            }}
          >
            {children}
          </Box>
        </Sidebar.Body>

        <Sidebar.BottomNavigation
          establishment={establishment}
          navigation={{
            menu: loadMenuDashboardEstablishment,
            shortcuts: loadBottomNavigationDashboardEstablishment,
            activePath: isEstablishmentMenuPathActive,
            onNavigate: navigateToEstablishmentMenuPath,
          }}
        />
      </Sidebar.Content>
    </Sidebar.Root>
  )
}

export default EstablishmentLayout
