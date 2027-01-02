import { Button, Flex, For, Text } from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'

import FilterDatePicker from '@/components/layout/filter-date-picker/filter-date-picker'

import { AppointmentPeriod } from '../constants/appointment-period'
import {
  type AppointmentPeriodRange,
  appointmentPeriodRange,
  isAppointmentPeriodSelected,
} from '../helpers/appointment-period-range'

const dashboardRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

interface AppointmentPeriodFilterProps {
  from?: string
  to?: string
}

const AppointmentPeriodFilter = ({
  from: initialFrom,
  to: initialTo,
}: AppointmentPeriodFilterProps) => {
  const { establishment } = dashboardRoute.useLoaderData()
  const [selectedPeriodRange, setAppointmentPeriodSearch] = useQueryStates(
    {
      from: parseAsString.withDefault(initialFrom ?? ''),
      to: parseAsString.withDefault(initialTo ?? ''),
      page: parseAsInteger.withDefault(1),
    },
    { shallow: true, clearOnDefault: false },
  )

  const selectAppointmentPeriod = (periodRange: AppointmentPeriodRange) => {
    setAppointmentPeriodSearch({ ...periodRange, page: 1 })
  }

  return (
    <Flex direction="row" align="flex-start" gap="2" minW="0">
      <Text
        display="flex"
        alignItems="center"
        minH="8"
        flexShrink="0"
        fontSize="sm"
        color={{
          _light: 'gray.500',
          _dark: 'gray.400',
        }}
      >
        Período
      </Text>

      <Flex flex="1" minW="0" align="center" gap="2" flexWrap="wrap">
        <For
          each={[
            {
              period: AppointmentPeriod.TODAY,
              label: 'Hoje',
            },
            {
              period: AppointmentPeriod.TOMORROW,
              label: 'Amanhã',
            },
            {
              period: AppointmentPeriod.THIS_WEEK,
              label: 'Esta semana',
            },
            {
              period: AppointmentPeriod.NEXT_THIRTY_DAYS,
              label: 'Próximos 30 dias',
            },
          ]}
        >
          {(appointmentPeriodOption) => {
            const periodRange = appointmentPeriodRange(
              appointmentPeriodOption.period,
              establishment.timezone,
            )

            const isPeriodSelected = isAppointmentPeriodSelected(
              periodRange,
              selectedPeriodRange,
            )

            return (
              <Button
                key={appointmentPeriodOption.period}
                size="xs"
                rounded="lg"
                flex={{ base: '1 1 auto', sm: '0 0 auto' }}
                variant={isPeriodSelected ? 'subtle' : 'surface'}
                colorPalette={isPeriodSelected ? 'brand' : 'tertiary'}
                aria-pressed={isPeriodSelected}
                onClick={() => selectAppointmentPeriod(periodRange)}
              >
                {appointmentPeriodOption.label}
              </Button>
            )
          }}
        </For>
        <FilterDatePicker
          from={initialFrom}
          to={initialTo}
          resetPagination
          size="xs"
          minW="0"
          flex={{ base: '1 1 auto', sm: '0 1 auto' }}
        />
      </Flex>
    </Flex>
  )
}

export default AppointmentPeriodFilter
