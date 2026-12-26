import { getRouteApi } from '@tanstack/react-router'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'

import { useMemberContext } from '@/features/members/hooks/use-member-context'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { hasPermission } from '@/shared/helpers/has-permission'

import { ProfessionalAppointmentView } from '../types/professional-appointment-view.type'
import {
  ProfessionalPortfolioTab,
  type ProfessionalPortfolioTabType,
} from '../types/professional-portfolio-tab.type'

const professionalPortfolioRoute = getRouteApi(
  '/_app/_authenticated/dashboard/$slug/professionals/_pages/$professionalId/',
)

export function useProfessionalPortfolioTab() {
  const [, setProfessionalPortfolioTabSearch] = useQueryStates(
    {
      tab: parseAsString,
      q: parseAsString,
      view: parseAsString,
      relationship: parseAsString,
      sort_by: parseAsString,
      status: parseAsString,
      customer_id: parseAsString,
      service_id: parseAsString,
      from: parseAsString,
      to: parseAsString,
      page: parseAsInteger,
    },
    { shallow: true },
  )
  const { tab: requestedProfessionalPortfolioTab } =
    professionalPortfolioRoute.useSearch()
  const memberContext = useMemberContext()

  const canReadProfessionalCustomers = hasPermission(
    memberContext?.permissions ?? [],
    {
      resource: RESOURCES.CUSTOMER,
      action: PERMISSION_ACTIONS.READ,
    },
  )
  const defaultProfessionalPortfolioTab = canReadProfessionalCustomers
    ? ProfessionalPortfolioTab.CUSTOMERS
    : ProfessionalPortfolioTab.APPOINTMENTS
  const selectedProfessionalPortfolioTab =
    requestedProfessionalPortfolioTab ?? defaultProfessionalPortfolioTab
  const isSelectedTabAllowed =
    selectedProfessionalPortfolioTab !== ProfessionalPortfolioTab.CUSTOMERS ||
    canReadProfessionalCustomers
  const professionalPortfolioTab = isSelectedTabAllowed
    ? selectedProfessionalPortfolioTab
    : ProfessionalPortfolioTab.APPOINTMENTS
  const isProfessionalCustomersTab =
    professionalPortfolioTab === ProfessionalPortfolioTab.CUSTOMERS

  const clearedProfessionalPortfolioSearch = {
    q: null,
    view: null,
    relationship: null,
    sort_by: null,
    status: null,
    customer_id: null,
    service_id: null,
    from: null,
    to: null,
    page: null,
  }

  const changeProfessionalPortfolioTab = (
    changedProfessionalPortfolioTab: ProfessionalPortfolioTabType,
  ) => {
    void setProfessionalPortfolioTabSearch({
      ...clearedProfessionalPortfolioSearch,
      tab: changedProfessionalPortfolioTab,
    })
  }

  const openProfessionalCustomerHistory = (professionalCustomerId: string) => {
    void setProfessionalPortfolioTabSearch({
      ...clearedProfessionalPortfolioSearch,
      tab: ProfessionalPortfolioTab.APPOINTMENTS,
      view: ProfessionalAppointmentView.HISTORY,
      customer_id: professionalCustomerId,
    })
  }

  return {
    canReadProfessionalCustomers,
    professionalPortfolioTab,
    isProfessionalCustomersTab,
    changeProfessionalPortfolioTab,
    openProfessionalCustomerHistory,
  }
}
