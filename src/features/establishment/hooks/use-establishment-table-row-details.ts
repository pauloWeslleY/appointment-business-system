import { type LucideIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react'

import { toaster } from '@/components/ui/toaster'
import { useStorageImage } from '@/shared/hooks/use-get-storage-image'
import { weekDaysLabels } from '@/shared/utils/create-list-weekdays'
import { formattedPhone } from '@/shared/utils/formatted-mask'

import { openingHoursEstablishmentMapper } from '../helpers/opening-hours-establishment-mapper'
import { mapStatusEstablishment } from '../types/establishment-status.type'
import type { EstablishmentOrganizationProfileApiResponse } from '../types/get-establishment-api.response.type'
import { getEstablishmentStorageImageKey } from '../utils/establishment-storage-image'
import {
  formatEstablishmentDateTime,
  getEstablishmentCurrentDate,
} from '../utils/establishment-timezone-date'
import { buildEstablishmentWebsite } from '../utils/establishment-website'

interface EstablishmentContact {
  label: string
  icon: LucideIcon
  value: string
}

const formatEstablishmentAddress = (
  address: EstablishmentOrganizationProfileApiResponse['address'],
) => {
  const isEstablishmentAddressComplete = [
    address.street,
    address.number,
    address.neighborhood,
    address.city,
    address.state,
  ].every(Boolean)

  if (!isEstablishmentAddressComplete) {
    return 'Endereço não cadastrado'
  }

  const formattedAddressComplement = address.complement
    ? ` - ${address.complement}`
    : ''

  return `${address.street}, ${address.number}${formattedAddressComplement} - ${address.neighborhood}, ${address.city} - ${address.state}`
}

export function useEstablishmentTableRowDetails(
  establishment: EstablishmentOrganizationProfileApiResponse,
) {
  const { data: establishmentStorageImageUrl } = useStorageImage(
    getEstablishmentStorageImageKey(establishment.imageUrl),
  )

  const establishmentStatus = mapStatusEstablishment(establishment.status)
  const establishmentWebsiteUrl = buildEstablishmentWebsite(
    establishment.websiteUrl,
  )
  const establishmentAddress = formatEstablishmentAddress(establishment.address)
  const establishmentOpeningHoursByDay = openingHoursEstablishmentMapper(
    establishment.openingHours,
  )
  const establishmentCurrentDate = getEstablishmentCurrentDate(
    establishment.timezone,
  )
  const establishmentNextAppointment = formatEstablishmentDateTime(
    establishment.nextAppointmentAt,
    establishment.timezone,
  )

  const establishmentImageUrl =
    establishmentStorageImageUrl ?? establishment.imageUrl

  const establishmentTodayLabel = establishmentCurrentDate
    ? weekDaysLabels[establishmentCurrentDate.day()]
    : null

  const listEstablishmentCityAndState = [
    establishment.address.city,
    establishment.address.state,
  ]

  const establishmentCityAndState =
    listEstablishmentCityAndState.filter(Boolean)

  const formatEstablishmentPhones = () => {
    if (establishment.phones.length === 0) {
      return {
        primaryPhone: 'N/A',
        allPhones: 'N/A',
      }
    }

    return {
      primaryPhone: formattedPhone(establishment.phones[0]),
      allPhones: establishment.phones.map(formattedPhone).join(' - '),
    }
  }

  const listEstablishmentContacts: EstablishmentContact[] = [
    {
      label: 'E-mail',
      icon: MailIcon,
      value: establishment.email,
    },
    {
      label: 'Telefone',
      icon: PhoneIcon,
      value: formatEstablishmentPhones().primaryPhone,
    },
    {
      label: 'Cidade',
      icon: MapPinIcon,
      value: establishmentCityAndState.join(' - '),
    },
  ]

  const establishmentContacts = listEstablishmentContacts.filter(
    (establishmentContact) => Boolean(establishmentContact.value),
  )

  const handleCopyCustomerAreaUrlEstablishment = () => {
    if (establishmentWebsiteUrl) {
      navigator.clipboard.writeText(establishmentWebsiteUrl)
      toaster.success({
        title: 'URL copiada com sucesso',
        description:
          'O link do site do estabelecimento foi copiado para a área de transferência.',
      })
    } else {
      toaster.error({
        title: 'URL indisponível',
      })
    }
  }

  return {
    establishmentImageUrl,
    establishmentStatus,
    establishmentOpeningHoursByDay,
    establishmentTodayLabel,
    establishmentContacts,
    establishmentNextAppointment,
    establishmentWebsiteUrl,
    establishmentAddress,
    formatEstablishmentPhones,
    handleCopyCustomerAreaUrlEstablishment,
  }
}
