import { getRouteApi } from '@tanstack/react-router'

import { toaster } from '@/components/ui/toaster'
import { useAppSession } from '@/features/authentication/hooks/use-app-session'

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useCategoryContext() {
  const { establishment, organizationProfile } =
    dashboardSlugRoute.useLoaderData()
  const { data: session } = useAppSession()

  const isActiveOrganizationChanged =
    session?.session.activeOrganizationId !== organizationProfile.organizationId

  const notifyActiveOrganizationChanged = () => {
    toaster.error({
      title: 'A organização foi alterada. Recarregue a página.',
    })
  }

  return {
    establishment,
    isActiveOrganizationChanged,
    notifyActiveOrganizationChanged,
  }
}
