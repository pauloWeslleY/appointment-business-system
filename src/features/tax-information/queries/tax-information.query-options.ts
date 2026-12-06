import {
  infiniteQueryOptions,
  queryOptions,
  skipToken,
} from '@tanstack/react-query'

import {
  getLegalEntityDocumentService,
  getLegalEntityItemService,
  getLegalEntityListService,
} from '../services/tax-information.service'
import { taxInformationQueryKeys } from './tax-information.query-key'

export const taxInformationSummaryQueryOptions = (
  taxInformationId?: string,
) => {
  return queryOptions({
    queryKey: taxInformationQueryKeys.summary(taxInformationId),
    queryFn:
      taxInformationId !== undefined && taxInformationId.trim() !== ''
        ? () => getLegalEntityItemService(taxInformationId)
        : skipToken,
  })
}

export const taxInformationDocumentQueryOptions = (
  taxInformationId?: string,
) => {
  return queryOptions({
    queryKey: taxInformationQueryKeys.document(taxInformationId),
    queryFn:
      taxInformationId !== undefined && taxInformationId.trim() !== ''
        ? () => getLegalEntityDocumentService(taxInformationId)
        : skipToken,
  })
}

export const taxInformationListQueryOptions = (
  organizationId: string | null,
  userId: string | undefined,
  limit: number,
) => {
  async function fetchLegalEntityList(
    pageParam: string | null,
    signal: AbortSignal,
  ) {
    return await getLegalEntityListService(
      {
        limit,
        cursor: pageParam ?? undefined,
      },
      signal,
    )
  }

  return infiniteQueryOptions({
    queryKey: taxInformationQueryKeys.list(organizationId, userId, limit),
    queryFn:
      organizationId && userId
        ? ({ pageParam, signal }) => fetchLegalEntityList(pageParam, signal)
        : skipToken,
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  })
}
