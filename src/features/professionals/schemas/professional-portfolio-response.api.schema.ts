import z from 'zod'

import { AppointmentStatusSchema } from '@/features/appointment/types/appointment-status.type'

const ProfessionalPortfolioReferenceApiResponseSchema = z.object({
  id: z.uuid(),
  name: z.string(),
})

const AppointmentCountApiResponseSchema = z.number().int().nonnegative()

export const ProfessionalMetricsApiResponseSchema = z.object({
  portfolioCustomers: AppointmentCountApiResponseSchema,
  attendedCustomers: AppointmentCountApiResponseSchema,
  newCustomers: AppointmentCountApiResponseSchema,
  recurringCustomers: AppointmentCountApiResponseSchema,
  totalAppointments: AppointmentCountApiResponseSchema,
  concludedAppointments: AppointmentCountApiResponseSchema,
  cancelledAppointments: AppointmentCountApiResponseSchema,
  upcomingAppointments: AppointmentCountApiResponseSchema,
  cancellationRate: z.number().min(0).max(1).nullable(),
})

export const ProfessionalCustomerApiResponseSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  imageUrl: z.string().nullable(),
  phones: z.array(z.string()),
  firstConcludedAt: z.iso.datetime({ offset: true }).nullable(),
  lastConcludedAt: z.iso.datetime({ offset: true }).nullable(),
  concludedAppointments: AppointmentCountApiResponseSchema,
  cancelledAppointments: AppointmentCountApiResponseSchema,
  nextConfirmedAppointmentAt: z.iso.datetime({ offset: true }).nullable(),
  mostPerformedService:
    ProfessionalPortfolioReferenceApiResponseSchema.nullable(),
})

export const ListProfessionalCustomersApiResponseSchema = z.object({
  items: z.array(ProfessionalCustomerApiResponseSchema),
  total: AppointmentCountApiResponseSchema,
  nextCursor: z.string().nullable(),
  hasNextPage: z.boolean(),
})

export const ProfessionalAppointmentApiResponseSchema = z.object({
  id: z.uuid(),
  customer: ProfessionalPortfolioReferenceApiResponseSchema,
  service: ProfessionalPortfolioReferenceApiResponseSchema,
  startsAt: z.iso.datetime({ offset: true }),
  endsAt: z.iso.datetime({ offset: true }),
  durationInMinutes: z.number().int().nonnegative(),
  priceInCents: z.number().int().nonnegative(),
  status: AppointmentStatusSchema,
})

export const ListProfessionalAppointmentsApiResponseSchema = z.object({
  items: z.array(ProfessionalAppointmentApiResponseSchema),
  nextCursor: z.string().nullable(),
  hasNextPage: z.boolean(),
})
