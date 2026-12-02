import {
  Alert,
  Avatar,
  Badge,
  Flex,
  For,
  HStack,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react'

import SidebarCreateAppointment from '@/features/appointment/components/sidebar-create-appointment'

import { useCustomerDetailsProfile } from '../hooks/use-customer-details-profile'
import MenuActionsTableCustomers from './menu-actions-table-customer'

const CustomerDetailsProfile = () => {
  const {
    customer,
    customerName,
    customerStatusLabel,
    customerStatusColorPalette,
    customerContactLabels,
    isLoadingCustomer,
    customerError,
  } = useCustomerDetailsProfile()

  if (customerError) {
    return (
      <Alert.Root status="error" rounded="lg">
        <Alert.Indicator />
        <Alert.Title>{customerError.message}</Alert.Title>
      </Alert.Root>
    )
  }

  if (isLoadingCustomer) {
    return (
      <HStack gap="4" role="status" aria-label="Carregando cliente">
        <Skeleton boxSize="16" rounded="full" />
        <Stack gap="2">
          <Skeleton h="6" w="56" rounded="lg" />
          <Skeleton h="4" w="80" rounded="lg" />
        </Stack>
      </HStack>
    )
  }

  return (
    <Flex
      justify="space-between"
      align={{ base: 'flex-start', md: 'center' }}
      gap="4"
      direction={{ base: 'column', md: 'row' }}
    >
      <HStack gap="4" align="center" minW="0">
        <Avatar.Root size="2xl" colorPalette="brand">
          <Avatar.Fallback name={customerName} />
        </Avatar.Root>

        <Stack gap="1" minW="0">
          <HStack gap="2" flexWrap="wrap">
            <Text textStyle="2xl" fontWeight="semibold">
              {customerName}
            </Text>
            <Badge
              rounded="full"
              variant="subtle"
              colorPalette={customerStatusColorPalette}
            >
              {customerStatusLabel}
            </Badge>
          </HStack>

          <HStack gap="4" flexWrap="wrap" rowGap="1">
            <For each={customerContactLabels}>
              {(customerContactLabel) => (
                <Text
                  key={customerContactLabel}
                  textStyle="sm"
                  color="app.fgMuted"
                >
                  {customerContactLabel}
                </Text>
              )}
            </For>
          </HStack>
        </Stack>
      </HStack>

      <HStack gap="2">
        {customer && <MenuActionsTableCustomers customer={customer} />}
        <SidebarCreateAppointment />
      </HStack>
    </Flex>
  )
}

export default CustomerDetailsProfile
