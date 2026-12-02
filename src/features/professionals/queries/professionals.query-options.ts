import {
  infiniteQueryOptions,
  queryOptions,
  skipToken,
} from '@tanstack/react-query'

import { ProfessionalAvailabilityApiRequestSchema } from '../schemas/professional-request.api.schema'
import {
  getProfessionalAvailabilityService,
  getProfessionalService,
  listProfessionalsService,
} from '../services/professional.service'
import {
  getProfessionalMetricsService,
  listProfessionalAppointmentsService,
  listProfessionalCustomersService,
} from '../services/professional-portfolio.service'
import type { ProfessionalAvailabilityApiRequest } from '../types/professional-api.type'
import type {
  ProfessionalAppointmentsFilters,
  ProfessionalCustomersFilters,
  ProfessionalPortfolioQueryScope,
} from '../types/professional-portfolio-api.type'
import { professionalsQueryKeys } from './professionals.query-key'

export function professionalMetricsQueryOptions(
  professionalPortfolioScope: ProfessionalPortfolioQueryScope,
) {
  const { userId, organizationId, establishmentId, professionalId } =
    professionalPortfolioScope

  return queryOptions({
    queryKey: professionalsQueryKeys.portfolioMetrics(
      professionalPortfolioScope,
    ),
    queryFn:
      userId && organizationId
        ? ({ signal }) =>
            getProfessionalMetricsService(
              { professionalId, establishmentId },
              signal,
            )
        : skipToken,
  })
}

export function professionalCustomersQueryOptions(
  professionalPortfolioScope: ProfessionalPortfolioQueryScope,
  professionalCustomersFilters: ProfessionalCustomersFilters,
) {
  const { userId, organizationId, establishmentId, professionalId } =
    professionalPortfolioScope

  return infiniteQueryOptions({
    queryKey: professionalsQueryKeys.portfolioCustomers(
      professionalPortfolioScope,
      professionalCustomersFilters,
    ),
    queryFn:
      userId && organizationId
        ? ({ pageParam, signal }) =>
            listProfessionalCustomersService(
              {
                professionalId,
                establishmentId,
                cursor: pageParam,
                ...professionalCustomersFilters,
              },
              signal,
            )
        : skipToken,
    initialPageParam: null as string | null,
    getNextPageParam: (professionalCustomersPage) =>
      professionalCustomersPage.nextCursor,
  })
}

export function professionalAppointmentsQueryOptions(
  professionalPortfolioScope: ProfessionalPortfolioQueryScope,
  professionalAppointmentsFilters: ProfessionalAppointmentsFilters,
) {
  const { userId, organizationId, establishmentId, professionalId } =
    professionalPortfolioScope

  return infiniteQueryOptions({
    queryKey: professionalsQueryKeys.portfolioAppointments(
      professionalPortfolioScope,
      professionalAppointmentsFilters,
    ),
    queryFn:
      userId && organizationId
        ? ({ pageParam, signal }) =>
            listProfessionalAppointmentsService(
              {
                professionalId,
                establishmentId,
                cursor: pageParam,
                ...professionalAppointmentsFilters,
              },
              signal,
            )
        : skipToken,
    initialPageParam: null as string | null,
    getNextPageParam: (professionalAppointmentsPage) =>
      professionalAppointmentsPage.nextCursor,
  })
}

export function professionalsListQueryOptions(
  establishmentId?: string,
  userId?: string,
  organizationId?: string,
) {
  const canFetchProfessionalsList =
    !!establishmentId && !!userId && !!organizationId
  return queryOptions({
    queryKey: professionalsQueryKeys.list(
      establishmentId,
      userId,
      organizationId,
    ),
    queryFn: canFetchProfessionalsList
      ? () => listProfessionalsService(establishmentId)
      : skipToken,
  })
}

export function professionalDetailsQueryOptions(
  professionalId?: string,
  userId?: string,
  organizationId?: string,
) {
  return queryOptions({
    queryKey: professionalsQueryKeys.detail(
      professionalId,
      userId,
      organizationId,
    ),
    queryFn:
      !!professionalId && !!userId && !!organizationId
        ? () => getProfessionalService(professionalId)
        : skipToken,
  })
}

export function professionalAvailabilityQueryOptions(
  availabilityRequest: ProfessionalAvailabilityApiRequest,
  userId?: string,
) {
  const canFetchProfessionalAvailability =
    !!userId &&
    ProfessionalAvailabilityApiRequestSchema.safeParse(availabilityRequest)
      .success
  return queryOptions({
    queryKey: professionalsQueryKeys.availability(availabilityRequest, userId),
    queryFn: canFetchProfessionalAvailability
      ? () => getProfessionalAvailabilityService(availabilityRequest)
      : skipToken,
    staleTime: 0,
    retry: false,
  })
}
