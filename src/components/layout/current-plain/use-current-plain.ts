import { useQuery } from '@tanstack/react-query'
import { useRouteContext } from '@tanstack/react-router'
import { useMemo } from 'react'

import { subscriptionAccessQueryOptions } from '@/features/subscriptions/queries/subscription.query-options'
import { mapLabelBillingInterval } from '@/features/subscriptions/types/billing-interval.type'
import {
  mapLabelSubscriptionStatus,
  mapLabelSubscriptionStatusColor,
  SubscriptionStatuses,
} from '@/features/subscriptions/types/subscription-status.type'
import { RESOURCES } from '@/shared/constants/permission'
import { usePermissions } from '@/shared/hooks/use-permissions'
import { useMenuCollapse } from '@/shared/store/menu-collapse'

export function useCurrentPlain(expanded?: boolean) {
  const { session } = useRouteContext({ from: '/_app' })
  const { collapsed: menuCollapsed } = useMenuCollapse()
  const { subscriptions } = usePermissions([RESOURCES.SUBSCRIPTION])
  const {
    data: currentSubscription,
    isError: hasSubscriptionError,
    isLoading: isLoadingSubscription,
  } = useQuery(
    subscriptionAccessQueryOptions(
      session.user.id,
      session.session.activeOrganizationId ?? '',
    ),
  )
  const collapsed = !expanded && menuCollapsed

  const isOnlyRead =
    currentSubscription?.access.canRead && !currentSubscription?.access.canWrite
  const isOnlyModeRead = isOnlyRead ?? true
  const statusSubscription =
    currentSubscription?.access?.status ?? SubscriptionStatuses.PAYMENT_REQUIRED

  const currentPlan = useMemo(
    () => ({
      status: mapLabelSubscriptionStatus[statusSubscription],
      mapStatusColor: mapLabelSubscriptionStatusColor[statusSubscription],
    }),
    [statusSubscription],
  )

  const planLabelCurrent = useMemo(() => {
    if (!currentSubscription) {
      return
    }

    const { subscription, access } = currentSubscription
    const isTrial = access.status === SubscriptionStatuses.TRIALING

    let planLabel = 'Sem assinatura contratada'
    if (subscription) {
      planLabel = `Básico · ${mapLabelBillingInterval[subscription.billingInterval]}`
    } else if (isTrial) {
      planLabel = 'Teste gratuito'
    }

    return planLabel
  }, [currentSubscription])

  return {
    collapsed,
    subscriptions,
    currentSubscription,
    isLoadingSubscription,
    hasSubscriptionError,
    isOnlyModeRead,
    currentPlan,
    planLabelCurrent,
  }
}
