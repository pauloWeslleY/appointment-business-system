import { For, SimpleGrid, Stat } from '@chakra-ui/react'

import { formatCurrencyInCents } from '@/shared/utils/formatted-price'

import type { ServicePageApiResponse } from '../types/service-page-api.type'

const StatInfoServiceEstablishment = ({
  summary,
}: {
  summary: ServicePageApiResponse['summary']
}) => {
  return (
    <SimpleGrid
      columns={{
        base: 2,
        xl: 5,
        '2xl': 5,
      }}
      gap={{
        base: '2',
        md: '4',
      }}
      w="full"
    >
      <For
        each={[
          {
            title: 'Total de serviços cadastrados',
            value: summary.totalServices.toString(),
            color: 'blue',
          },
          {
            title: 'Valor total dos serviços',
            value: formatCurrencyInCents(summary.totalValueInCents),
            color: 'purple',
          },
          {
            title: 'Total de serviços agendados',
            value: summary.totalAppointments.toString(),
            color: 'orange',
          },
          {
            title: 'Serviços ativos',
            value: summary.activeServices.toString(),
            color: 'green',
          },
          {
            title: 'Serviços inativos',
            value: summary.inactiveServices.toString(),
            color: 'red',
          },
        ]}
      >
        {(statService) => (
          <Stat.Root
            key={statService.title}
            p={{ base: '3', md: '4' }}
            shadow="xs"
            rounded="xl"
            bg={{
              _light: 'white',
              _dark: 'gray.950/40',
            }}
            outlineWidth="1px"
            outlineStyle="solid"
            outlineColor={{
              _light: 'gray.200',
              _dark: 'secondary.500/20',
            }}
            borderLeftWidth="5px"
            borderLeftColor={`${statService.color}.500`}
          >
            <Stat.Label fontSize={{ base: 'xs', md: 'sm' }}>
              {statService.title}
            </Stat.Label>

            <Stat.ValueText fontSize={{ base: 'lg', md: '2xl' }}>
              {statService.value}
            </Stat.ValueText>
          </Stat.Root>
        )}
      </For>
    </SimpleGrid>
  )
}

export default StatInfoServiceEstablishment
