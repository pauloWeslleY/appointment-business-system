import { type DatePicker, parseDate } from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import { useState } from 'react'

import {
  FinancialPeriodPreset,
  financialPeriodPresetLabel,
} from '../types/financial-period-preset.type'
import type { FinancialPeriodRange } from '../types/financial-period-range.type'
import {
  financialPeriodPresetRange,
  isSameFinancialPeriodRange,
} from '../utils/financial-period-range'
import { formatFinancialPeriod } from '../utils/format-financial-values'
import { useFinancialPeriodRange } from './use-financial-period-range'
import { useFinancialSearch } from './use-financial-search'

type FinancialDateRangeValue = DatePicker.ValueChangeDetails['value']

const dashboardSlugRoute = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useFinancialPeriodFilter() {
  const { establishment } = dashboardSlugRoute.useLoaderData()
  const [, setFinancialSearch] = useFinancialSearch()
  const financialPeriodRange = useFinancialPeriodRange()
  const [pendingFinancialDateRange, setPendingFinancialDateRange] =
    useState<FinancialDateRangeValue | null>(null)

  const selectedFinancialDateRange: FinancialDateRangeValue = [
    parseDate(financialPeriodRange.from),
    parseDate(financialPeriodRange.to),
  ]
  const financialDateRangeValue =
    pendingFinancialDateRange ?? selectedFinancialDateRange

  const displayedFinancialPeriod = formatFinancialPeriod({
    startDate: financialPeriodRange.from,
    endDate: financialPeriodRange.to,
  })

  const financialPeriodPresetOptions = Object.values(FinancialPeriodPreset).map(
    (periodPreset) => {
      const periodPresetRange = financialPeriodPresetRange(
        periodPreset,
        establishment.timezone,
      )

      return {
        periodPreset,
        periodPresetRange,
        label: financialPeriodPresetLabel[periodPreset],
        isSelected: isSameFinancialPeriodRange(
          periodPresetRange,
          financialPeriodRange,
        ),
      }
    },
  )

  const selectFinancialPeriodRange = (
    selectedPeriodRange: FinancialPeriodRange,
  ) => {
    setPendingFinancialDateRange(null)
    void setFinancialSearch({
      from: selectedPeriodRange.from,
      to: selectedPeriodRange.to,
    })
  }

  const changeFinancialDateRange = (
    financialDateRangeDetails: DatePicker.ValueChangeDetails,
  ) => {
    const [selectedStartDate, selectedEndDate] = financialDateRangeDetails.value

    if (!selectedStartDate || !selectedEndDate) {
      setPendingFinancialDateRange(financialDateRangeDetails.value)
      return
    }

    selectFinancialPeriodRange({
      from: selectedStartDate.toString(),
      to: selectedEndDate.toString(),
    })
  }

  return {
    financialDateRangeValue,
    displayedFinancialPeriod,
    financialPeriodPresetOptions,
    selectFinancialPeriodRange,
    changeFinancialDateRange,
  }
}
