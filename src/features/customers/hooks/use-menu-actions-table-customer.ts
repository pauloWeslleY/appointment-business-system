import { useParams } from '@tanstack/react-router'
import type { LucideIcon } from 'lucide-react'
import { InfoIcon, PencilLineIcon, ShieldMinusIcon } from 'lucide-react'
import { useCallback, useMemo, useReducer } from 'react'

import { toaster } from '@/components/ui/toaster'

import type { CustomerApiResponse } from '../types/customer-response.api.type'

const ACTIONS = { INFO: 'info', UPDATE: 'update', STATUS: 'status' } as const

type ActionTypes = (typeof ACTIONS)[keyof typeof ACTIONS]

type StateProps = {
  [ACTIONS.INFO]: boolean
  [ACTIONS.UPDATE]: boolean
  [ACTIONS.STATUS]: boolean
}

type ActionType = {
  type: ActionTypes
  payload: boolean
}

type CustomerMenuAction = {
  label: string
  icon: LucideIcon
  action: () => void
  disabled?: boolean
}

const reducer = (state: StateProps, action: ActionType) => {
  switch (action.type) {
    case ACTIONS.INFO:
      return { ...state, [ACTIONS.INFO]: action.payload }
    case ACTIONS.UPDATE:
      return { ...state, [ACTIONS.UPDATE]: action.payload }
    case ACTIONS.STATUS:
      return { ...state, [ACTIONS.STATUS]: action.payload }
    default:
      return state
  }
}

export function useMenuActionsTableCustomer(customer: CustomerApiResponse) {
  const [state, dispatch] = useReducer(reducer, {
    [ACTIONS.INFO]: false,
    [ACTIONS.UPDATE]: false,
    [ACTIONS.STATUS]: false,
  })
  const customerId = useParams({
    strict: false,
    select: (params) => params.customerId,
  })

  const handleOpenDialogInfoCustomers = useCallback(
    (open: boolean) => dispatch({ type: ACTIONS.INFO, payload: open }),
    [],
  )

  const handleOpenSidebarUpdateCustomers = useCallback(
    (open: boolean) => dispatch({ type: ACTIONS.UPDATE, payload: open }),
    [],
  )

  const handleOpenDialogInactiveCustomers = useCallback(
    (open: boolean) => dispatch({ type: ACTIONS.STATUS, payload: open }),
    [],
  )

  const customerMenuActions = useMemo(() => {
    const customerMenuOptions: (CustomerMenuAction & {
      isVisible?: boolean
    })[] = [
      {
        label: 'Info',
        icon: InfoIcon,
        action: () => handleOpenDialogInfoCustomers(true),
        isVisible: !customerId?.trim(),
      },
      {
        label: 'Editar',
        icon: PencilLineIcon,
        action: () => {
          if (!customer.active) {
            toaster.error({
              title: 'Cliente inativo',
              description: 'Não é possível editar um cliente inativo.',
            })

            return
          }

          handleOpenSidebarUpdateCustomers(true)
        },
        disabled: !customer.active,
      },
      {
        label: 'Status',
        icon: ShieldMinusIcon,
        action: () => handleOpenDialogInactiveCustomers(true),
      },
    ]

    return customerMenuOptions.reduce<CustomerMenuAction[]>(
      (visibleActions, { isVisible = true, ...menuAction }) => {
        if (isVisible) {
          visibleActions.push(menuAction)
        }

        return visibleActions
      },
      [],
    )
  }, [
    customer.active,
    customerId,
    handleOpenDialogInactiveCustomers,
    handleOpenDialogInfoCustomers,
    handleOpenSidebarUpdateCustomers,
  ])

  return {
    state,
    customerMenuActions,
    handleOpenDialogInfoCustomers,
    handleOpenSidebarUpdateCustomers,
    handleOpenDialogInactiveCustomers,
  }
}
