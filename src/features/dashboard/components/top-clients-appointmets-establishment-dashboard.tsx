'use client'

import {
  Alert,
  Box,
  Button,
  Card,
  Flex,
  For,
  HStack,
  Icon,
  Progress,
  Skeleton,
  Text,
  VStack,
} from '@chakra-ui/react'
import { getRouteApi, Link } from '@tanstack/react-router'
import { User2Icon, UsersRound } from 'lucide-react'

import { colorDefaultTheme } from '@/shared/constants/color-default-theme'
import { cardSectionCss, skeletonCss } from '@/theme/styles/global-styles'

import { useDashboardOverview } from '../hooks/use-dashboard-overview'
import CardHeaderDashboard from './card-header-dashboard'

interface TopClientsBookingsEstablishmentDashboardProps {
  from: string
  to: string
}

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

const TopClientsBookingsEstablishmentDashboard = (
  searchParams: TopClientsBookingsEstablishmentDashboardProps,
) => {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const {
    data: topClientsBookingsEstablishmentDashboard,
    error: errorTopClientsBookingsEstablishmentDashboard,
    isLoading: isLoadingTopClientsBookingsEstablishmentDashboard,
  } = useDashboardOverview(
    {
      establishmentId: establishment.id,
      from: searchParams.from,
      to: searchParams.to,
    },
    (overview) => overview.topClients,
  )

  const progressBarTopClients = (totalAppointments: number) => {
    const maxAppointments = Math.max(
      ...(topClientsBookingsEstablishmentDashboard ?? []).map(
        (i) => i.totalAppointments,
      ),
    )

    return (totalAppointments / maxAppointments) * 100
  }

  if (isLoadingTopClientsBookingsEstablishmentDashboard) {
    return <Skeleton h="200px" w="full" css={skeletonCss} />
  }

  if (errorTopClientsBookingsEstablishmentDashboard) {
    return (
      <Alert.Root w="full" variant="subtle" status="error" rounded="xl">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Erro ao carregar os dados do dashboard</Alert.Title>
          <Alert.Description>
            {errorTopClientsBookingsEstablishmentDashboard.message}
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>
    )
  }

  return (
    <Card.Root variant="outline" css={cardSectionCss} p="0">
      <CardHeaderDashboard title="Clientes" icon={UsersRound}>
        <Button
          asChild
          size="xs"
          variant="surface"
          rounded="lg"
          colorPalette={colorDefaultTheme}
        >
          <Link
            to="/dashboard/$slug/customers"
            params={{ slug: establishment.slug }}
          >
            Ver todos
          </Link>
        </Button>
      </CardHeaderDashboard>

      <Card.Body>
        <Box spaceY="6">
          {topClientsBookingsEstablishmentDashboard?.length === 0 && (
            <Text textAlign="center" color="gray.focusRing">
              Nenhum cliente encontrado.
            </Text>
          )}

          <For each={topClientsBookingsEstablishmentDashboard ?? []}>
            {(topClients, index) => {
              const progressValue = progressBarTopClients(
                topClients.totalAppointments,
              )

              return (
                <HStack key={`${topClients.name}-${index}`} gap="4">
                  <Flex
                    boxSize="7"
                    align="center"
                    justify="center"
                    rounded="lg"
                    bg="slate.800/40"
                    outlineOffset="2px"
                    outline="2px solid"
                    outlineColor="slate.500/30"
                  >
                    <Icon as={User2Icon} boxSize="4" />
                  </Flex>

                  <VStack align="center" w="full" minW="0">
                    <Flex
                      w="full"
                      justify="space-between"
                      flexWrap="wrap"
                      gap="2"
                    >
                      <Text fontSize="sm" overflowWrap="anywhere">
                        {topClients.name}
                      </Text>

                      <Box textAlign="right">
                        <Text
                          as="span"
                          fontSize="sm"
                          fontWeight="medium"
                          color="gray.focusRing"
                        >
                          {topClients.totalAppointments} agend.
                        </Text>
                      </Box>
                    </Flex>

                    <Progress.Root
                      w="full"
                      variant="subtle"
                      colorPalette={colorDefaultTheme}
                      defaultValue={progressValue}
                    >
                      <Progress.Track rounded="lg">
                        <Progress.Range />
                      </Progress.Track>
                      <Progress.Label />
                      <Progress.ValueText />
                    </Progress.Root>
                  </VStack>
                </HStack>
              )
            }}
          </For>
        </Box>
      </Card.Body>
    </Card.Root>
  )
}

export default TopClientsBookingsEstablishmentDashboard
