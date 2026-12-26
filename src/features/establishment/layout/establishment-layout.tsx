import { Box, For, Skeleton } from '@chakra-ui/react'
import { Navigate } from '@tanstack/react-router'
import { type ReactNode } from 'react'

import Sidebar from '@/components/layout/sidebar'

import CardHeaderEstablishmentDetail from '../components/card-header-establishment-detail'
import SelectEstablishmentsByOrganization from '../components/select-establishments-by-organization'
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
    collapsed,
    isEstablishmentRootPath,
    isLoadingEstablishmentLayout,
    activePathEstablishmentLayout,
    handleNavigationEstablishmentLayout,
  } = useEstablishmentLayout(establishment)

  const establishmentNavigation = {
    menu: loadMenuDashboardEstablishment,
    shortcuts: loadBottomNavigationDashboardEstablishment,
    activePath: activePathEstablishmentLayout,
    onNavigate: handleNavigationEstablishmentLayout,
  }

  if (isEstablishmentRootPath) {
    return (
      <Navigate
        to="/dashboard/$slug/overview"
        params={{ slug: establishment.slug }}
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
                  collapsed={collapsed ? 'closed' : 'open'}
                >
                  {item.label}
                </Sidebar.NavTitle>
              )
            }

            return (
              <Sidebar.Nav
                key={item.path}
                icon={item.icon}
                active={activePathEstablishmentLayout(item.path)}
                onClick={() => handleNavigationEstablishmentLayout(item.path)}
              >
                {item.label}
              </Sidebar.Nav>
            )
          }}
        </For>
      </Sidebar.Aside>

      <Sidebar.Content>
        <Sidebar.Header
          establishment={establishment}
          select={
            <SelectEstablishmentsByOrganization
              organizationId={organizationId}
            />
          }
        >
          {isLoadingEstablishmentLayout && (
            <Skeleton
              rounded="lg"
              h={{ base: '8', lg: '10' }}
              w={{ base: '44', lg: '52' }}
              bg={{ _light: 'gray.200', _dark: 'gray.700/70' }}
            />
          )}

          {!isLoadingEstablishmentLayout && (
            <CardHeaderEstablishmentDetail
              establishment={establishment}
              display={{ base: 'none', lg: 'block' }}
            />
          )}
        </Sidebar.Header>

        <Sidebar.Body>
          <Box
            w="full"
            minW="0"
            maxW="breakpoint-2xl"
            mx={{ base: 0, xl: 'auto' }}
          >
            {children}
          </Box>
        </Sidebar.Body>

        <Sidebar.BottomNavigation
          navigation={establishmentNavigation}
          establishment={establishment}
        >
          <SelectEstablishmentsByOrganization organizationId={organizationId} />
        </Sidebar.BottomNavigation>
      </Sidebar.Content>
    </Sidebar.Root>
  )
}

export default EstablishmentLayout
