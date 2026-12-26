import { For, Icon, IconButton, Menu, Portal } from '@chakra-ui/react'
import { EllipsisVertical } from 'lucide-react'
import React from 'react'

import { contentCss } from '@/theme/styles/global-styles'

import { useMenuActionsTableCustomer } from '../hooks/use-menu-actions-table-customer'
import type { CustomerApiResponse } from '../types/customer-response.api.type'
import SidebarInfoCustomer from './dialog-info-customer'
import DialogStatusCustomer from './dialog-status-customer'
import SidebarUpdateCustomer from './sidebar-update-customer'

interface MenuActionsTableCustomersProps {
  customer: CustomerApiResponse
}

const MenuActionsTableCustomers = ({
  customer,
}: MenuActionsTableCustomersProps) => {
  const {
    state,
    customerMenuActions,
    handleOpenDialogInfoCustomers,
    handleOpenSidebarUpdateCustomers,
    handleOpenDialogInactiveCustomers,
  } = useMenuActionsTableCustomer(customer)

  return (
    <>
      <Menu.Root>
        <Menu.Trigger asChild>
          <IconButton
            aria-label="Options"
            variant="ghost"
            rounded="xl"
            size="xs"
            colorPalette="primary"
          >
            <Icon as={EllipsisVertical} boxSize="4" />
          </IconButton>
        </Menu.Trigger>
        <Portal>
          <Menu.Positioner>
            <Menu.Content css={contentCss}>
              <For each={customerMenuActions}>
                {(menu, index) => (
                  <React.Fragment key={menu.label}>
                    {index === 2 && (
                      <Menu.Separator
                        mx="0.5"
                        borderColor={{
                          base: 'gray.200',
                          _dark: 'colorPalette.500/20',
                        }}
                      />
                    )}

                    <Menu.Item
                      rounded="xl"
                      value={menu.label.toLowerCase()}
                      cursor={menu.disabled ? 'not-allowed' : 'pointer'}
                      disabled={menu.disabled ?? false}
                      _hover={{
                        bg: {
                          _light: 'gray.100',
                          _dark: 'secondary.600',
                        },
                      }}
                      onClick={menu.action}
                    >
                      <Icon as={menu.icon} boxSize="4" />
                      {menu.label}
                    </Menu.Item>
                  </React.Fragment>
                )}
              </For>
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      </Menu.Root>

      <SidebarUpdateCustomer
        customer={customer}
        open={state.update}
        onOpen={handleOpenSidebarUpdateCustomers}
      />

      <SidebarInfoCustomer
        customer={customer}
        open={state.info}
        onOpen={handleOpenDialogInfoCustomers}
      />

      <DialogStatusCustomer
        customer={customer}
        open={state.status}
        onOpen={handleOpenDialogInactiveCustomers}
      />
    </>
  )
}

export default MenuActionsTableCustomers
