import { type DatePicker, parseDate } from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import dayjs from 'dayjs'
import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'
import { useEffect, useMemo, useState } from 'react'

import { periodRangeFilter } from '@/features/appointment/helpers/appointment-period-range'

type DateRangeValueType = DatePicker.ValueChangeDetails['value']

interface DateFilterPickerParams {
  from: string
  to: string
}

const RouteDashboardLayout = getRouteApi('/_app/_authenticated/dashboard/$slug')

export function useFilterDatePicker(
  initialFrom?: string,
  initialTo?: string,
  resetPagination = false,
) {
  const [{ from, to }, setFilterDataPicker] = useQueryStates(
    {
      from: parseAsString.withDefault(initialFrom ?? ''),
      to: parseAsString.withDefault(initialTo ?? ''),
      page: parseAsInteger.withDefault(1),
    },
    {
      shallow: resetPagination,
    },
  )

  const queryDateValue = useMemo<DateRangeValueType>(() => {
    const listToDateFilter = [from, to].filter((date): date is string =>
      Boolean(date),
    )
    return listToDateFilter.map((date) => parseDate(date))
  }, [from, to])

  const [dateValue, setDateValue] = useState<DateRangeValueType>(queryDateValue)
  const { establishment } = RouteDashboardLayout.useLoaderData()
  const {
    filterDateCurrentMonth,
    filterDateThisWeek,
    filterDateNextWeek,
    filterDateNextSevenDays,
    filterDateNextThirtyDays,
    filterDateNextMonth,
    dateResetFilterPicker,
  } = periodRangeFilter(establishment.timezone)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDateValue(queryDateValue)
  }, [queryDateValue])

  const displayedDate = useMemo(() => {
    const formatDate = (date: string) =>
      dayjs(date).locale('pt-br').format('DD MMM YYYY')

    if (from && to) {
      return `${formatDate(from)} - ${formatDate(to)}`
    }

    if (from) {
      return formatDate(from)
    }

    return 'Selecione um período'
  }, [from, to])

  function handleSelectDateFilter(dateFilter: DateFilterPickerParams) {
    setFilterDataPicker({
      from: dateFilter.from,
      to: dateFilter.to,
      ...(resetPagination && { page: 1 }),
    })
  }

  function onChangeInputCalendar(details: DatePicker.ValueChangeDetails) {
    setDateValue(details.value)
    const dateFrom = details.value[0]?.toString()
    const dateTo = details.value[1]?.toString()

    if (!dateFrom || !dateTo) {
      return
    }

    setFilterDataPicker({
      from: dateFrom,
      to: dateTo,
      ...(resetPagination && { page: 1 }),
    })
  }

  return {
    dateValue,
    displayedDate,
    filterDateThisWeek,
    filterDateNextWeek,
    filterDateNextSevenDays,
    filterDateNextThirtyDays,
    filterDateNextMonth,
    filterDateCurrentMonth,
    dateResetFilterPicker,
    handleSelectDateFilter,
    onChangeInputCalendar,
  }
}
