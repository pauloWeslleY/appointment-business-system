import { useQuery } from '@tanstack/react-query'

import { getAddressByEstablishmentQueryOptions } from '@/features/address/queries/address.query-options'
import type { GetMeContextResponse } from '@/features/members/types/member-response.type'

import { establishmentAdminSlugQueryOptions } from '../queries/establishment.query-options'

export function useEstablishmentAddress(
  establishmentSlug: string,
  memberContext: Pick<GetMeContextResponse, 'user' | 'organization'>,
) {
  const {
    data: establishment,
    error: establishmentDetailsError,
    isPending: isLoadingEstablishment,
    refetch: refetchEstablishmentDetails,
  } = useQuery(establishmentAdminSlugQueryOptions(establishmentSlug))

  const {
    data: establishmentAddress,
    error: establishmentAddressError,
    isPending: isLoadingEstablishmentAddress,
    refetch: refetchEstablishmentAddress,
  } = useQuery(
    getAddressByEstablishmentQueryOptions(
      {
        userId: memberContext.user.id,
        organizationId: memberContext.organization.id,
      },
      {
        establishmentId: establishment?.id || '',
      },
    ),
  )

  const isLoadingEstablishmentAddressForm =
    isLoadingEstablishment || isLoadingEstablishmentAddress

  const retryEstablishmentDetails = () => refetchEstablishmentDetails()
  const retryEstablishmentAddress = () => refetchEstablishmentAddress()

  return {
    establishment,
    establishmentDetailsError,
    establishmentAddressError,
    establishmentAddress,
    isLoadingEstablishmentAddressForm,
    retryEstablishmentAddress,
    retryEstablishmentDetails,
  }
}
