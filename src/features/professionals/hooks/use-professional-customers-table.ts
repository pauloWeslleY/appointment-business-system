import type { ProfessionalCustomerApiResponse } from '../types/professional-portfolio-api.type'
import {
  formatProfessionalCustomerLastVisit,
  formatProfessionalCustomerNextAppointment,
  formatProfessionalPortfolioMonthYear,
} from '../utils/professional-portfolio-date'
import { useProfessionalPortfolioProfile } from './use-professional-portfolio-profile'
import { useProfessionalPortfolioScope } from './use-professional-portfolio-scope'
import { useProfessionalPortfolioTab } from './use-professional-portfolio-tab'

const EMPTY_PROFESSIONAL_CUSTOMER_VALUE = '—'

export function useProfessionalCustomersTable(
  professionalCustomers: ProfessionalCustomerApiResponse[],
) {
  const { establishmentTimezone } = useProfessionalPortfolioScope()
  const { professionalFirstName } = useProfessionalPortfolioProfile()
  const { openProfessionalCustomerHistory } = useProfessionalPortfolioTab()

  const professionalCustomersColumns = [
    'Cliente',
    `Visitas com ${professionalFirstName}`,
    'Último atendimento',
    'Serviço mais feito',
    'Próximo horário',
  ]

  const professionalCustomersRows = professionalCustomers.map(
    (professionalCustomer) => ({
      id: professionalCustomer.id,
      name: professionalCustomer.name,
      imageUrl: professionalCustomer.imageUrl,
      concludedAppointments: professionalCustomer.concludedAppointments,
      customerSinceLabel: professionalCustomer.firstConcludedAt
        ? `cliente desde ${formatProfessionalPortfolioMonthYear(professionalCustomer.firstConcludedAt, establishmentTimezone)}`
        : EMPTY_PROFESSIONAL_CUSTOMER_VALUE,
      lastVisitLabel: professionalCustomer.lastConcludedAt
        ? formatProfessionalCustomerLastVisit(
            professionalCustomer.lastConcludedAt,
            establishmentTimezone,
          )
        : EMPTY_PROFESSIONAL_CUSTOMER_VALUE,
      mostPerformedServiceName:
        professionalCustomer.mostPerformedService?.name ??
        EMPTY_PROFESSIONAL_CUSTOMER_VALUE,
      nextAppointmentLabel: professionalCustomer.nextConfirmedAppointmentAt
        ? formatProfessionalCustomerNextAppointment(
            professionalCustomer.nextConfirmedAppointmentAt,
            establishmentTimezone,
          )
        : EMPTY_PROFESSIONAL_CUSTOMER_VALUE,
    }),
  )

  return {
    professionalCustomersColumns,
    professionalCustomersRows,
    openProfessionalCustomerHistory,
  }
}
