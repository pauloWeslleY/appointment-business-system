import { For, SimpleGrid, Stat } from '@chakra-ui/react'

import type { CustomerPageApiResponse } from '../types/customer-page-api.type'

interface StatInfoCustomersProps {
  summary: CustomerPageApiResponse['summary']
}

const StatInfoCustomers = ({ summary }: StatInfoCustomersProps) => {
  return (
    <SimpleGrid columns={{ base: 1, md: 3 }} gap="4" w="full">
      <For
        each={[
          {
            title: 'Total de clientes',
            value: summary.total.toString(),
            color: 'cyan',
          },
          {
            title: 'Total de clientes ativos',
            value: summary.active.toString(),
            color: 'green',
          },
          {
            title: 'Total de clientes inativos',
            value: summary.inactive.toString(),
            color: 'red',
          },
        ]}
      >
        {(customerStat) => (
          <Stat.Root
            key={customerStat.title}
            p="4"
            shadow="xs"
            rounded="xl"
            bg={{ _light: 'white', _dark: 'gray.950/40' }}
            outlineWidth="1px"
            outlineStyle="solid"
            outlineColor={{ _light: 'gray.200', _dark: 'secondary.500/20' }}
            borderLeftWidth="5px"
            borderLeftColor={`${customerStat.color}.500`}
          >
            <Stat.Label>{customerStat.title}</Stat.Label>
            <Stat.ValueText>{customerStat.value}</Stat.ValueText>
          </Stat.Root>
        )}
      </For>
    </SimpleGrid>
  )
}

export default StatInfoCustomers
