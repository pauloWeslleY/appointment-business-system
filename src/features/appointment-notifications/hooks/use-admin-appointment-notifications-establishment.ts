import { createListCollection } from '@chakra-ui/react'
import { useQuery } from '@tanstack/react-query'
import { parseAsString, useQueryStates } from 'nuqs'

import { establishmentByIdQueryOptions } from '@/features/establishment/queries/establishment.query-options'
import { useMemberContext } from '@/features/members/hooks/use-member-context'

export function useAdminAppointmentNotificationsEstablishment() {
  const memberContext = useMemberContext()
  const [
    { establishment: selectedNotificationsEstablishmentId },
    setAdminAppointmentNotificationsSearch,
  ] = useQueryStates({
    establishment: parseAsString,
    notification: parseAsString,
  })
  const { data: selectedNotificationsEstablishment } = useQuery(
    establishmentByIdQueryOptions(selectedNotificationsEstablishmentId ?? ''),
  )

  const notificationsEstablishmentsCollection = createListCollection({
    items: memberContext?.establishments ?? [],
    itemToString: (memberEstablishment) => memberEstablishment.name,
    itemToValue: (memberEstablishment) => memberEstablishment.id,
  })
  const hasSelectedNotificationsEstablishment =
    selectedNotificationsEstablishmentId !== null
  const selectedNotificationsEstablishmentSlug =
    selectedNotificationsEstablishment?.slug
  const selectedNotificationsEstablishmentValue =
    selectedNotificationsEstablishmentId
      ? [selectedNotificationsEstablishmentId]
      : []

  const changeNotificationsEstablishment = (establishmentIds: string[]) => {
    const [establishmentId] = establishmentIds

    if (!establishmentId) {
      return
    }

    void setAdminAppointmentNotificationsSearch({
      establishment: establishmentId,
      notification: null,
    })
  }

  return {
    notificationsEstablishmentsCollection,
    selectedNotificationsEstablishmentId,
    selectedNotificationsEstablishmentSlug,
    selectedNotificationsEstablishmentValue,
    hasSelectedNotificationsEstablishment,
    changeNotificationsEstablishment,
  }
}
