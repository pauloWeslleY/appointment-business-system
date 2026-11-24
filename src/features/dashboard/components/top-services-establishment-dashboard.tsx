'use client'

import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  Flex,
  For,
  HStack,
  Skeleton,
  Text,
} from '@chakra-ui/react'
import { getRouteApi, Link } from '@tanstack/react-router'
import { BriefcaseBusiness } from 'lucide-react'

import { colorDefaultTheme } from '@/shared/constants/color-default-theme'
import { cardSectionCss, skeletonCss } from '@/theme/styles/global-styles'

import { useDashboardOverview } from '../hooks/use-dashboard-overview'
import CardHeaderDashboard from './card-header-dashboard'

interface TopServicesEstablishmentDashboardProps {
  from: string
  to: string
}

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

const TopServicesEstablishmentDashboard = (
  searchParams: TopServicesEstablishmentDashboardProps,
) => {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const {
    data: topServicesEstablishmentDashboard,
    error: errorTopServicesEstablishmentDashboard,
    isLoading: isLoadingTopServicesEstablishmentDashboard,
  } = useDashboardOverview(
    {
      establishmentId: establishment.id,
      from: searchParams.from,
      to: searchParams.to,
    },
    (overview) => overview.topServices,
  )

  if (isLoadingTopServicesEstablishmentDashboard) {
    return <Skeleton w="full" h="200px" css={skeletonCss} />
  }

  if (errorTopServicesEstablishmentDashboard) {
    return (
      <Alert.Root w="full" variant="subtle" status="error" rounded="xl">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Erro ao carregar os dados do dashboard</Alert.Title>
          <Alert.Description>
            {errorTopServicesEstablishmentDashboard.message}
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    )
  }

  return (
    <Card.Root variant="outline" css={cardSectionCss} p="0">
      <CardHeaderDashboard title="Serviços" icon={BriefcaseBusiness}>
        <Button
          asChild
          size="xs"
          rounded="lg"
          variant="surface"
          colorPalette={colorDefaultTheme}
        >
          <Link
            to="/dashboard/$slug/services"
            params={{ slug: establishment.slug }}
          >
            Ver todos
          </Link>
        </Button>
      </CardHeaderDashboard>

      <Card.Body>
        <Box spaceY="6">
          {topServicesEstablishmentDashboard?.length === 0 && (
            <Text textAlign="center" color="gray.400">
              Nenhum serviço cadastrado.
            </Text>
          )}

          <For each={topServicesEstablishmentDashboard ?? []}>
            {(service) => (
              <Flex
                key={service.id}
                gap="3"
                align="center"
                justify="space-between"
                flexWrap="wrap"
              >
                <HStack align="center" gap="4" minW="0" flex="1">
                  <Avatar.Root
                    size="md"
                    shape="rounded"
                    outlineOffset="2px"
                    outline="2px solid"
                    outlineColor="slate.500/30"
                  >
                    {service.imageUrl && (
                      <Avatar.Image src={service.imageUrl} alt={service.name} />
                    )}
                    <Avatar.Fallback name={service.name} />
                  </Avatar.Root>

                  <Box minW="0">
                    <Text fontSize="sm" fontWeight="medium">
                      {service.name}
                    </Text>
                    <Text
                      fontSize="sm"
                      color={{ _light: 'gray.500', _dark: 'gray.400' }}
                      overflowWrap="anywhere"
                      truncate
                    >
                      {service.description}
                    </Text>
                  </Box>
                </HStack>
                <Box textAlign="right">
                  <Text
                    fontSize="sm"
                    fontWeight="medium"
                    color={{ _light: 'gray.500', _dark: 'gray.400' }}
                  >
                    {service.appointments} agend.
                  </Text>
                </Box>
              </Flex>
            )}
          </For>
        </Box>
      </Card.Body>
    </Card.Root>
  )
}

export default TopServicesEstablishmentDashboard
