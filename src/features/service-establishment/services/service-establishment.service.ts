import { z } from 'zod'

import { httpDependencies } from '@/shared/factory/http-dependencies'
import { HttpMethod } from '@/shared/protocols'
import {
  type UploadFileResponse,
  uploadFileToR2,
} from '@/shared/services/storage/upload.service'

import {
  CreateServiceEstablishmentApiRequestSchema,
  StatusServiceEstablishmentApiRequestSchema,
  UpdateServiceEstablishmentApiRequestSchema,
} from '../schemas/service-establishment-api-request.schema'
import {
  ServiceEstablishmentApiResponseSchema,
  ServiceEstablishmentDetailsApiResponseSchema,
  ServiceEstablishmentListItemApiResponseSchema,
} from '../schemas/service-establishment-api-response.schema'
import {
  CreateServiceFormApiRequestSchema,
  UpdateServiceFormApiRequestSchema,
} from '../schemas/service-establishment-form-api-request.schema'
import {
  ServicePageApiRequestSchema,
  ServicePageApiResponseSchema,
} from '../schemas/service-page-api.schema'
import type { CreateServiceEstablishmentRequest } from '../types/create-service-establishment-request.type'
import type { ListServicesEstablishmentModel } from '../types/list-services-establishment.model'
import type { ServiceEstablishmentModel } from '../types/service-establishment.model'
import type {
  StatusServiceEstablishmentRequest,
  UpdateServiceEstablishmentRequest,
} from '../types/service-establishment-api-request.type'
import type { ServiceEstablishmentDetailsApiResponse } from '../types/service-establishment-details-api-response'
import type {
  CreateServiceFormRequest,
  UpdateServiceFormRequest,
} from '../types/service-establishment-form-api-request.type'
import type {
  ServicePageApiRequest,
  ServicePageApiResponse,
} from '../types/service-page-api.type'

export const getServicePageService = async (
  input: ServicePageApiRequest,
  signal?: AbortSignal,
): Promise<ServicePageApiResponse> => {
  const { establishmentId, ...params } =
    ServicePageApiRequestSchema.parse(input)
  const { api, validate } = httpDependencies<ServicePageApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/service/establishment/establishments/${establishmentId}/page`,
    params,
    signal,
  })

  return ServicePageApiResponseSchema.parse(validate.errors(response))
}

export const getServiceEstablishmentDetailService = async (
  serviceEstablishmentId: string,
): Promise<ServiceEstablishmentDetailsApiResponse> => {
  const serviceId = z.uuid().parse(serviceEstablishmentId)
  const { api, validate } =
    httpDependencies<ServiceEstablishmentDetailsApiResponse>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/service/establishment/details/${serviceId}`,
  })

  return ServiceEstablishmentDetailsApiResponseSchema.parse(
    validate.errors(response),
  )
}

export const getServicesByEstablishmentService = async (
  idEstablishment: string,
): Promise<ListServicesEstablishmentModel[]> => {
  const establishmentId = z.uuid().parse(idEstablishment)
  const { api, validate } = httpDependencies<ListServicesEstablishmentModel[]>()
  const response = await api.request({
    method: HttpMethod.GET,
    url: `/admin/service/establishment/establishments/${establishmentId}`,
  })

  return z
    .array(ServiceEstablishmentListItemApiResponseSchema)
    .parse(validate.errors(response))
}

export const createServiceEstablishmentService = async (
  data: CreateServiceEstablishmentRequest,
): Promise<ServiceEstablishmentModel> => {
  const { api, validate } = httpDependencies<ServiceEstablishmentModel>()
  const response = await api.request({
    method: HttpMethod.POST,
    url: '/admin/service/establishment',
    body: CreateServiceEstablishmentApiRequestSchema.parse(data),
  })

  return ServiceEstablishmentApiResponseSchema.parse(validate.errors(response))
}

export const updateServiceEstablishmentService = async (
  data: UpdateServiceEstablishmentRequest,
): Promise<ServiceEstablishmentModel> => {
  const { api, validate } = httpDependencies<ServiceEstablishmentModel>()
  const response = await api.request({
    method: HttpMethod.PUT,
    url: '/admin/service/establishment',
    body: UpdateServiceEstablishmentApiRequestSchema.parse(data),
  })

  return ServiceEstablishmentApiResponseSchema.parse(validate.errors(response))
}

export const statusServiceEstablishmentService = async (
  service: StatusServiceEstablishmentRequest,
): Promise<ServiceEstablishmentModel> => {
  const { api, validate } = httpDependencies<ServiceEstablishmentModel>()
  const response = await api.request({
    method: HttpMethod.PATCH,
    url: `/admin/service/establishment/status`,
    body: StatusServiceEstablishmentApiRequestSchema.parse(service),
  })

  return ServiceEstablishmentApiResponseSchema.parse(validate.errors(response))
}

export async function createServiceEstablishmentFromForm(
  input: CreateServiceFormRequest,
): Promise<ServiceEstablishmentModel> {
  const data = CreateServiceFormApiRequestSchema.parse(input)
  let uploadImage: UploadFileResponse | undefined

  if (data.image) {
    uploadImage = await uploadFileToR2({
      id: `${data.name}/${data.establishmentId}`,
      file: data.image,
      folder: 'services',
    })
  }

  return createServiceEstablishmentService({
    ...data,
    imageUrl: uploadImage?.publicUrl ?? null,
  })
}

export async function updateServiceEstablishmentFromForm(
  input: UpdateServiceFormRequest,
): Promise<ServiceEstablishmentModel> {
  const data = UpdateServiceFormApiRequestSchema.parse(input)
  let uploadImage: UploadFileResponse | undefined

  if (data.image) {
    uploadImage = await uploadFileToR2({
      id: `${data.name}/${data.establishmentId}`,
      file: data.image,
      folder: 'services',
    })
  }

  return updateServiceEstablishmentService({
    ...data,
    id: data.serviceEstablishmentId,
    imageUrl: uploadImage?.publicUrl ?? data.imageUrl,
  })
}
