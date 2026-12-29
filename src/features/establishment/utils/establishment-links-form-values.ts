import type { EstablishmentLinksForm } from '../types/establishment-links-form.type'
import type { EstablishmentSettingsApiResponse } from '../types/establishment-settings.type'

export const getEstablishmentLinksFormValues = (
  settings?: EstablishmentSettingsApiResponse,
): EstablishmentLinksForm => ({
  websiteUrl: settings?.websiteUrl ?? '',
  instagram: settings?.instagram ?? '',
  facebook: settings?.facebook ?? '',
  whatsapp: settings?.whatsapp ?? '',
  requiresBookingDeposit: settings?.requiresBookingDeposit ?? false,
  limitsCustomerCancellation: settings?.limitsCustomerCancellation ?? false,
  paymentLink: settings?.paymentLink ?? '',
  paymentQrCodeUrl: settings?.paymentQrCodeUrl ?? '',
  qrCodeFile: null,
})
