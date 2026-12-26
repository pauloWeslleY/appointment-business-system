import { Alert, Card, Skeleton, Text } from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import { CalendarIcon } from 'lucide-react'

import Loader from '@/components/loader'
import { cardSectionCss, skeletonCss } from '@/theme/styles/global-styles'

import { useDailyAppointmentEstablishmentDashboard } from '../hooks/use-daily-appointment-establishment-dashboard'
import CardHeaderDashboard from './card-header-dashboard'
import FilterDailyAppointmentDashboard from './filter-daily-appointment-dashboard'
import TableDailyAppointmentsEstablishmentDashboard from './table-daily-appointmets-establishment-dashboard'

interface DailyAppointmentsEstablishmentDashboardProps {
  from: string
  to: string
}

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

const DailyAppointmentsEstablishmentDashboard = (
  props: DailyAppointmentsEstablishmentDashboardProps,
) => {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const {
    filteredDailyAppointmentsEstablishmentDashboard,
    errorDailyAppointmentsEstablishmentDashboard,
    isLoadingDailyAppointmentsEstablishmentDashboard,
    isLoadingTableDailyAppointment,
    startTransition,
  } = useDailyAppointmentEstablishmentDashboard({
    establishmentId: establishment.id,
    from: props.from,
    to: props.to,
  })

  if (isLoadingDailyAppointmentsEstablishmentDashboard) {
    return <Skeleton w="full" h="300px" css={skeletonCss} />
  }

  return (
    <>
      {errorDailyAppointmentsEstablishmentDashboard && (
        <Alert.Root w="full" variant="subtle" status="error" rounded="xl">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Erro ao carregar os dados do dashboard</Alert.Title>
            <Alert.Description>
              {errorDailyAppointmentsEstablishmentDashboard.message}
            </Alert.Description>
          </Alert.Content>
        </Alert.Root>
      )}

      {!errorDailyAppointmentsEstablishmentDashboard && (
        <Card.Root variant="outline" css={cardSectionCss} p="0">
          <CardHeaderDashboard icon={CalendarIcon} title="Agendamentos do dia">
            {filteredDailyAppointmentsEstablishmentDashboard.length > 0 && (
              <FilterDailyAppointmentDashboard
                startTransition={startTransition}
              />
            )}
          </CardHeaderDashboard>

          <Card.Body>
            {filteredDailyAppointmentsEstablishmentDashboard.length === 0 && (
              <Text color={{ _light: 'gray.600', _dark: 'gray.400' }}>
                Nenhum agendamento encontrado para o período selecionado.
              </Text>
            )}

            {isLoadingTableDailyAppointment ? (
              <Loader message="Carregando agendamentos..." h="24" />
            ) : (
              <>
                {filteredDailyAppointmentsEstablishmentDashboard.length > 0 && (
                  <TableDailyAppointmentsEstablishmentDashboard
                    appointments={
                      filteredDailyAppointmentsEstablishmentDashboard
                    }
                  />
                )}
              </>
            )}
          </Card.Body>
        </Card.Root>
      )}
    </>
  )
}

export default DailyAppointmentsEstablishmentDashboard
