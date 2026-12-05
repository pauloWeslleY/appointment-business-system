import { createFileRoute, Outlet, useMatches } from '@tanstack/react-router'

import Loader from '@/components/loader'
import LoaderFull from '@/components/loader-full'
import { useRefreshSessionContext } from '@/features/authentication/hooks/use-refresh-session-context'
import {
  validateEnsureAuthRoute,
  validateEnsureSessionRoute,
} from '@/features/authentication/validations/validate-auth-route'

export const Route = createFileRoute('/_app')({
  beforeLoad: async ({ context, location }) => {
    const session = await validateEnsureSessionRoute(
      context.queryClient,
      location.pathname,
    )
    await validateEnsureAuthRoute(
      context.queryClient,
      location.pathname,
    )

    return { session }
  },
  component: AppLayout,
  pendingComponent: AppPendingLoader,
})

function AppLayout() {
  const hasSessionChanged = useRefreshSessionContext()
  return hasSessionChanged ? <AppPendingLoader /> : <Outlet />
}

function AppPendingLoader() {
  const hasAuthenticatedLayout = useMatches({
    select: (matches) =>
      matches.some((match) => match.routeId === '/_app/_authenticated'),
  })

  if (hasAuthenticatedLayout) {
    return <LoaderFull />
  }

  return <Loader />
}
