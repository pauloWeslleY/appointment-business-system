import dayjs from 'dayjs'

import type { FinancialPeriodApiResponse } from '../types/financial-api.type'
import {
  financialGranularityBucketFormat,
  type FinancialGranularityType,
} from '../types/financial-granularity.type'

const FINANCIAL_DISPLAY_DATE_FORMAT = 'DD/MM/YYYY'
const PERCENTAGE_DIVISOR = 100

const financialPercentageFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  maximumFractionDigits: 1,
})

export function formatFinancialDate(localDate: string): string {
  return dayjs(localDate).format(FINANCIAL_DISPLAY_DATE_FORMAT)
}

export function formatFinancialPeriod(
  financialPeriod: FinancialPeriodApiResponse,
): string {
  const formattedStartDate = formatFinancialDate(financialPeriod.startDate)
  const formattedEndDate = formatFinancialDate(financialPeriod.endDate)

  return `${formattedStartDate} a ${formattedEndDate}`
}

export function formatFinancialBucket(
  bucketStart: string,
  granularity: FinancialGranularityType,
): string {
  return dayjs(bucketStart)
    .locale('pt-br')
    .format(financialGranularityBucketFormat[granularity])
}

export function formatFinancialPercentage(percentage: number): string {
  return financialPercentageFormatter.format(percentage / PERCENTAGE_DIVISOR)
}
