import { env } from '@/shared/config/env'

export function getEstablishmentWebsitePath(value?: string | null): string {
  const website = value?.trim() ?? ''
  const legacyBase = 'https://cliente.agendros.com.br'

  if (website === legacyBase) {
    return '/'
  }

  if (website.startsWith(`${legacyBase}/`)) {
    return website.slice(legacyBase.length)
  }

  if (website === env.VITE_CUSTOMER_AREA_URL) {
    return '/'
  }

  if (website.startsWith(`${env.VITE_CUSTOMER_AREA_URL}/`)) {
    return website.slice(env.VITE_CUSTOMER_AREA_URL.length)
  }

  return website
}

export function buildEstablishmentWebsite(
  value?: string | null,
): string | null {
  const path = getEstablishmentWebsitePath(value)

  if (!path) {
    return null
  }

  return `${env.VITE_CUSTOMER_AREA_URL}/${path.replace(/^\/+/, '')}`
}
