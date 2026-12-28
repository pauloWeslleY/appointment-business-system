import {
  Alert,
  Box,
  Button,
  Card,
  Flex,
  For,
  HStack,
  Icon,
  Skeleton,
  Stack,
} from '@chakra-ui/react'
import { createFileRoute, getRouteApi } from '@tanstack/react-router'
import { BriefcaseBusiness, Plus } from 'lucide-react'

import Header from '@/components/layout/header'
import ViewModeToggle from '@/components/layout/view-mode-toggle/view-mode-toggle'
import SearchPage from '@/components/search-page'
import FilterServiceCategoryTag from '@/features/service-establishment/components/filter-service-category-tag'
import FilterServicesCategory from '@/features/service-establishment/components/filter-services-category'
import FilterServicesEstablishmentStatus from '@/features/service-establishment/components/filter-services-status'
import StatInfoServiceEstablishment from '@/features/service-establishment/components/stat-info-service-establishment'
import { SERVICE_ESTABLISHMENT_VIEW_MODE_OPTIONS } from '@/features/service-establishment/constants/service-establishment-view-mode-options'
import { useServicePage } from '@/features/service-establishment/hooks/use-service-page'
import ServicesListPage from '@/features/service-establishment/pages/services.page'
import { ServiceEstablishmentRouteSearchSchema } from '@/features/service-establishment/schemas/service-establishment-route-search.schema'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { validateRoutePermission } from '@/shared/validations/validate-route-permission'
import { cardSectionCss, skeletonCss } from '@/theme/styles/global-styles'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export const Route = createFileRoute(
  '/_app/_authenticated/dashboard/$slug/services/',
)({
  beforeLoad: ({ context }) =>
    validateRoutePermission(context.member.memberContext, {
      resource: RESOURCES.SERVICE,
      action: PERMISSION_ACTIONS.READ,
    }),
  validateSearch: ServiceEstablishmentRouteSearchSchema,
  component: ServicesPage,
  head: () => ({
    meta: [
      {
        title: 'Serviços | Agendros',
      },
    ],
  }),
})

function ServicesPage() {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const {
    services,
    totalServices,
    servicesSummary,
    servicesError,
    isLoadingServices,
    retryServices,
    servicesScopeKey,
    serviceEstablishmentViewMode,
    isServicesTableViewMode,
    changeServiceEstablishmentViewMode,
  } = useServicePage(establishment.id)
  const navigateFromServicesList = Route.useNavigate()

  const navigateToCreateService = () =>
    navigateFromServicesList({
      to: '/dashboard/$slug/services/new',
      params: {
        slug: establishment.slug,
      },
    })

  return (
    <Box
      key={servicesScopeKey}
      spaceY={{
        base: '4',
        lg: '6',
      }}
      pb="4"
    >
      <Header.Root justify="space-between" align="center">
        <HStack align="center">
          <Header.Icon icon={BriefcaseBusiness} />
          <Header.Title>Serviços</Header.Title>
        </HStack>

        <Button
          colorPalette="brand"
          rounded="lg"
          size="xs"
          onClick={navigateToCreateService}
        >
          <Icon as={Plus} boxSize="5" />
          Cadastrar Serviço
        </Button>
      </Header.Root>

      <Box spaceY="4">
        {servicesError && (
          <Alert.Root status="error" rounded="lg">
            <Alert.Indicator />
            <Alert.Title>{servicesError.message}</Alert.Title>
            <Button rounded="lg" onClick={retryServices} size="sm">
              Tentar novamente
            </Button>
          </Alert.Root>
        )}

        {isLoadingServices && (
          <Stack gap="2" w="full">
            <For each={[1, 2, 3]}>
              {(item) => (
                <Skeleton key={item} css={skeletonCss} height="60px" />
              )}
            </For>
          </Stack>
        )}

        {!isLoadingServices && !servicesError && (
          <Box spaceY="4">
            {servicesSummary && (
              <StatInfoServiceEstablishment summary={servicesSummary} />
            )}

            <Flex
              aria-label="Services Filters"
              align="center"
              justify="space-between"
              gap="2"
              flexWrap="wrap"
            >
              <Flex
                align="center"
                gap="2"
                flexWrap="wrap"
                w={{
                  base: 'full',
                  md: 'auto',
                }}
              >
                <SearchPage resetPagination />

                <Stack
                  direction="row"
                  gap="2"
                  w={{
                    base: 'full',
                    md: 'fit',
                  }}
                >
                  <FilterServicesEstablishmentStatus />
                  <FilterServicesCategory establishmentId={establishment.id} />
                </Stack>

                <FilterServiceCategoryTag establishmentId={establishment.id} />
              </Flex>

              <ViewModeToggle
                options={SERVICE_ESTABLISHMENT_VIEW_MODE_OPTIONS}
                value={serviceEstablishmentViewMode}
                onValueChange={changeServiceEstablishmentViewMode}
              />
            </Flex>

            <Card.Root variant="outline" css={cardSectionCss}>
              <ServicesListPage
                services={services}
                totalServices={totalServices}
                isServicesTableViewMode={isServicesTableViewMode}
              />
            </Card.Root>
          </Box>
        )}
      </Box>
    </Box>
  )
}
