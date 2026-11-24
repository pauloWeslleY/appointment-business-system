import { Button, For, HStack, Separator } from '@chakra-ui/react'

import { getBadgeAppointmentColor } from '@/features/appointment/constants/get-badge-appointment-color'

import { useFilterDailyAppointmentDashboard } from '../hooks/use-filter-daily-appointment-dashboard'

interface FilterDailyAppointmentDashboardProps {
  startTransition: React.TransitionStartFunction
}

const FilterDailyAppointmentDashboard = ({
  startTransition,
}: FilterDailyAppointmentDashboardProps) => {
  const {
    statusTableDailyAppointment,
    loadSelectFilterStatusTableDailyAppointment,
    onChangeStatusTableDailyAppointment,
    handleResetStatusTableDailyAppointment,
  } = useFilterDailyAppointmentDashboard(startTransition)

  return (
    <HStack>
      <For each={loadSelectFilterStatusTableDailyAppointment}>
        {(item) => (
          <Button
            key={item.value}
            colorPalette={getBadgeAppointmentColor[item.value]}
            size="2xs"
            rounded="lg"
            variant={
              statusTableDailyAppointment.includes(item.value)
                ? 'surface'
                : 'outline'
            }
            onClick={() => onChangeStatusTableDailyAppointment(item.value)}
          >
            {item.label}
          </Button>
        )}
      </For>

      <Separator
        orientation="vertical"
        h="6"
        borderColor={{ _light: 'slate.200', _dark: 'slate.700' }}
      />

      <Button
        colorPalette="primary"
        size="2xs"
        rounded="md"
        variant="ghost"
        onClick={handleResetStatusTableDailyAppointment}
      >
        Resetar
      </Button>
    </HStack>
  )
}

export default FilterDailyAppointmentDashboard
