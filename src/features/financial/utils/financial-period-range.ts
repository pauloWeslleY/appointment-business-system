import dayjs, { type Dayjs } from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

import {
  FinancialPeriodPreset,
  type FinancialPeriodPresetType,
} from '../types/financial-period-preset.type'
import type { FinancialPeriodRange } from '../types/financial-period-range.type'

dayjs.extend(utc)
dayjs.extend(timezone)

const FINANCIAL_LOCAL_DATE_FORMAT = 'YYYY-MM-DD'

function formatFinancialPeriodRange(
  periodStart: Dayjs,
  periodEnd: Dayjs,
): FinancialPeriodRange {
  return {
    from: periodStart.format(FINANCIAL_LOCAL_DATE_FORMAT),
    to: periodEnd.format(FINANCIAL_LOCAL_DATE_FORMAT),
  }
}

export function financialPeriodPresetRange(
  periodPreset: FinancialPeriodPresetType,
  establishmentTimezone: string,
): FinancialPeriodRange {
  const establishmentToday = dayjs().tz(establishmentTimezone).utc(true)
  const previousMonth = establishmentToday.subtract(1, 'month')

  const periodRanges: Record<FinancialPeriodPresetType, FinancialPeriodRange> =
    {
      [FinancialPeriodPreset.CURRENT_MONTH]: formatFinancialPeriodRange(
        establishmentToday.startOf('month'),
        establishmentToday.endOf('month'),
      ),
      [FinancialPeriodPreset.PREVIOUS_MONTH]: formatFinancialPeriodRange(
        previousMonth.startOf('month'),
        previousMonth.endOf('month'),
      ),
      [FinancialPeriodPreset.LAST_SEVEN_DAYS]: formatFinancialPeriodRange(
        establishmentToday.subtract(6, 'day'),
        establishmentToday,
      ),
      [FinancialPeriodPreset.LAST_THIRTY_DAYS]: formatFinancialPeriodRange(
        establishmentToday.subtract(29, 'day'),
        establishmentToday,
      ),
      [FinancialPeriodPreset.LAST_NINETY_DAYS]: formatFinancialPeriodRange(
        establishmentToday.subtract(89, 'day'),
        establishmentToday,
      ),
      [FinancialPeriodPreset.CURRENT_YEAR]: formatFinancialPeriodRange(
        establishmentToday.startOf('year'),
        establishmentToday.endOf('year'),
      ),
    }

  return periodRanges[periodPreset]
}

export function isSameFinancialPeriodRange(
  periodRange: FinancialPeriodRange,
  selectedPeriodRange: FinancialPeriodRange,
): boolean {
  const isSameStart = periodRange.from === selectedPeriodRange.from
  const isSameEnd = periodRange.to === selectedPeriodRange.to

  return isSameStart && isSameEnd
}
