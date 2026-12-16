import { useQuery } from '@tanstack/react-query'
import { parseAsBoolean, parseAsString, useQueryStates } from 'nuqs'

import { useAppSession } from '@/features/authentication/hooks/use-app-session'

import { listOpeningHoursEstablishmentQueryOptions } from '../queries/opening-hours.query-options'
import type { EstablishmentOpeningHoursItemApiResponse } from '../types/opening-hours-response.api.type'

export function useRegisteredOpeningHours(establishmentId?: string) {
  const { data: session } = useAppSession()
  const {
    data: registeredOpeningHoursData,
    error: registeredOpeningHoursError,
    isLoading: isLoadingRegisteredOpeningHours,
    refetch: refetchRegisteredOpeningHours,
  } = useQuery(
    listOpeningHoursEstablishmentQueryOptions(
      {
        userId: session?.user.id ?? '',
        organizationId: session?.session.activeOrganizationId ?? '',
      },
      establishmentId,
    ),
  )
  const [
    {
      is_open_dialog_delete: isDeleteRegisteredOpeningHoursDialogOpen,
      hour_to_delete: registeredOpeningHoursIdToDelete,
    },
    setRegisteredOpeningHoursSearch,
  ] = useQueryStates(
    {
      is_open_dialog_delete: parseAsBoolean.withDefault(false),
      hour_to_delete: parseAsString.withDefault(''),
    },
    { shallow: true },
  )

  const registeredOpeningHours = registeredOpeningHoursData ?? []
  const hasRegisteredOpeningHoursItems = registeredOpeningHours.length > 0
  const hasNoRegisteredOpeningHoursItems =
    !isLoadingRegisteredOpeningHours &&
    !registeredOpeningHoursError &&
    !hasRegisteredOpeningHoursItems

  const retryRegisteredOpeningHours = () => {
    void refetchRegisteredOpeningHours()
  }

  const openDeleteRegisteredOpeningHours = (
    registeredOpeningHoursItem: EstablishmentOpeningHoursItemApiResponse,
  ) => {
    void setRegisteredOpeningHoursSearch({
      is_open_dialog_delete: true,
      hour_to_delete: registeredOpeningHoursItem.id,
    })
  }

  const changeDeleteRegisteredOpeningHoursDialog = (isOpen: boolean) => {
    void setRegisteredOpeningHoursSearch({
      is_open_dialog_delete: isOpen,
      ...(!isOpen && { hour_to_delete: '' }),
    })
  }

  return {
    registeredOpeningHours,
    registeredOpeningHoursError,
    isLoadingRegisteredOpeningHours,
    hasRegisteredOpeningHoursItems,
    hasNoRegisteredOpeningHoursItems,
    isDeleteRegisteredOpeningHoursDialogOpen,
    registeredOpeningHoursIdToDelete,
    retryRegisteredOpeningHours,
    openDeleteRegisteredOpeningHours,
    changeDeleteRegisteredOpeningHoursDialog,
  }
}
