import {
  Box,
  Flex,
  For,
  HStack,
  Icon,
  IconButton,
  SimpleGrid,
  Stack,
  Text,
} from '@chakra-ui/react'
import { getRouteApi, Link } from '@tanstack/react-router'
import { BookUserIcon } from 'lucide-react'

import PaginationTable from '@/components/layout/pagination-table'
import Loader from '@/components/loader'
import { Status } from '@/components/ui/status'
import { Tooltip } from '@/components/ui/tooltip'
import { mapGenderLabel } from '@/shared/constants/map-label-gender-customer'
import { usePagination } from '@/shared/hooks/use-pagination'
import { formattedDateAndHours } from '@/shared/utils/formatted-date'
import { formattedPhone } from '@/shared/utils/formatted-mask'

import MenuActionsTableCustomers from '../components/menu-actions-table-customer'
import type { CustomerApiResponse } from '../types/customer-response.api.type'

interface CustomerTableProps {
  customers: CustomerApiResponse[]
  total: number
}

const establishmentDashboardRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug',
)

const CustomersTable = ({ customers, total }: CustomerTableProps) => {
  const {
    pagination,
    isPendingPagination,
    loadTablePagination,
    handlePaginationChange,
  } = usePagination(customers, total)
  const establishmentSlug = establishmentDashboardRoute.useParams({
    select: (params) => params.slug,
  })
  const lastCustomerIndex = loadTablePagination.length - 1

  const formatCustomerFirstPhone = (customerPhones: string[]) => {
    const [customerFirstPhone] = customerPhones

    if (!customerFirstPhone) {
      return 'Não informado'
    }

    return formattedPhone(customerFirstPhone)
  }

  if (total === 0) {
    return (
      <Stack
        direction={{ base: 'column' }}
        w="full"
        align="center"
        justify="center"
      >
        <Text color="gray.500">Nenhum cliente encontrado.</Text>
      </Stack>
    )
  }

  return (
    <Stack direction={{ base: 'column' }} w="full">
      {isPendingPagination && <Loader h="28" message="Carregando dados..." />}

      {!isPendingPagination && (
        <For each={loadTablePagination}>
          {(customer, customerIndex) => (
            <SimpleGrid
              key={customer.id}
              columns={{ base: 1, md: 2, xl: 8 }}
              gap="3"
              w="full"
              p="3"
              alignItems="start"
              bg={{ _light: 'white', _dark: 'transparent' }}
              borderBottomWidth={
                customerIndex === lastCustomerIndex ? '0' : '1px'
              }
              borderColor={{ _light: 'gray.200', _dark: 'slate.700/60' }}
            >
              <For
                each={[
                  {
                    label: 'Nome',
                    value: customer.name,
                  },
                  {
                    label: 'E-mail',
                    value: customer.email,
                    isWideColumn: true,
                  },
                  {
                    label: 'Sexo',
                    value: customer.gender
                      ? (mapGenderLabel[customer.gender] ?? customer.gender)
                      : 'Não informado',
                  },
                  {
                    label: 'Celulares',
                    value: formatCustomerFirstPhone(customer.phones),
                  },
                  {
                    label: 'Situação',
                    value: (
                      <Status value={customer.status ? 'success' : 'error'}>
                        {customer.status ? 'Ativo' : 'Inativo'}
                      </Status>
                    ),
                  },
                  {
                    label: 'Data de Nasc.',
                    value: formattedDateAndHours(customer.birthDate),
                  },
                ]}
              >
                {(customerField) => (
                  <Box
                    key={customerField.label}
                    minW="0"
                    gridColumn={{
                      xl: customerField.isWideColumn ? 'span 2' : undefined,
                    }}
                  >
                    <Text fontSize="xs" color="fg.muted" mb="1">
                      {customerField.label}
                    </Text>
                    <Box overflowWrap="anywhere">{customerField.value}</Box>
                  </Box>
                )}
              </For>

              <Flex justify={{ xl: 'flex-end' }} gap="1">
                <Tooltip content="Ver detalhes e agendamentos" showArrow>
                  <IconButton
                    asChild
                    size="xs"
                    variant="ghost"
                    rounded="lg"
                    aria-label={`Ver detalhes e agendamentos de ${customer.name}`}
                  >
                    <Link
                      to="/dashboard/$slug/customers/$customerId"
                      params={{
                        slug: establishmentSlug,
                        customerId: customer.id,
                      }}
                    >
                      <Icon as={BookUserIcon} />
                    </Link>
                  </IconButton>
                </Tooltip>
                <MenuActionsTableCustomers customer={customer} />
              </Flex>
            </SimpleGrid>
          )}
        </For>
      )}

      <HStack justify="space-between" w="full" flexWrap="wrap">
        <PaginationTable
          count={total}
          pageSize={pagination.page_size}
          page={pagination.page}
          onPageChange={handlePaginationChange}
        />

        <Box>
          <Text fontSize="sm" color="gray.400">
            {`Exibindo ${loadTablePagination.length} de ${total} clientes`}
          </Text>
        </Box>
      </HStack>
    </Stack>
  )
}

export default CustomersTable
