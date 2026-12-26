import { httpDependencies } from '@/shared/factory/http-dependencies'
import { HttpMethod } from '@/shared/protocols'

import {
  CustomerPageApiRequestSchema,
  CustomerPageApiResponseSchema,
} from '../schemas/customer-page-api.schema'
import type {
  CustomerPageApiRequest,
  CustomerPageApiResponse,
} from '../types/customer-page-api.type'
import type { CustomersApiResponse } from '../types/customer-response.api.type'

const FIRST_CUSTOMER_PAGE = 1
const MAX_CUSTOMERS_PER_PAGE = 100

export async function getCustomerPageService(
  input: CustomerPageApiRequest,
  signal?: AbortSignal,
): Promise<CustomerPageApiResponse> {
  const { establishmentId, ...params } =
    CustomerPageApiRequestSchema.parse(input)
  const { api, validate } = httpDependencies<CustomerPageApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/customers/establishment/${establishmentId}`,
    params,
    signal,
  })

  return CustomerPageApiResponseSchema.parse(validate.errors(response))
}

const getEstablishmentCustomerPage = (
  establishmentId: string,
  customerPageNumber: number,
  signal?: AbortSignal,
) =>
  getCustomerPageService(
    {
      establishmentId,
      page: customerPageNumber,
      pageSize: MAX_CUSTOMERS_PER_PAGE,
    },
    signal,
  )

const listRemainingCustomerPageNumbers = (totalCustomers: number) => {
  const totalCustomerPages = Math.ceil(totalCustomers / MAX_CUSTOMERS_PER_PAGE)
  const remainingCustomerPagesCount = Math.max(
    totalCustomerPages - FIRST_CUSTOMER_PAGE,
    0,
  )

  return Array.from(
    { length: remainingCustomerPagesCount },
    (_, remainingCustomerPageIndex) =>
      FIRST_CUSTOMER_PAGE + remainingCustomerPageIndex + 1,
  )
}

export async function listAllEstablishmentCustomersService(
  establishmentId: string,
  signal?: AbortSignal,
): Promise<CustomersApiResponse> {
  const firstCustomerPage = await getEstablishmentCustomerPage(
    establishmentId,
    FIRST_CUSTOMER_PAGE,
    signal,
  )

  const remainingCustomerPageNumbers = listRemainingCustomerPageNumbers(
    firstCustomerPage.total,
  )

  const remainingCustomerPages = await Promise.all(
    remainingCustomerPageNumbers.map((customerPageNumber) =>
      getEstablishmentCustomerPage(establishmentId, customerPageNumber, signal),
    ),
  )

  return [firstCustomerPage, ...remainingCustomerPages].flatMap(
    (customerPage) => customerPage.customers,
  )
}
