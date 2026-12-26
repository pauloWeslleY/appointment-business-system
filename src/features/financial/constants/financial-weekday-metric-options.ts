import type { ViewModeToggleOption } from '@/components/layout/view-mode-toggle/view-mode-toggle.type'

import {
  FinancialWeekdayMetric,
  financialWeekdayMetricLabel,
  type FinancialWeekdayMetricType,
} from '../types/financial-weekday-metric.type'

export const FINANCIAL_WEEKDAY_METRIC_OPTIONS = [
  {
    value: FinancialWeekdayMetric.TOTAL,
    label: financialWeekdayMetricLabel[FinancialWeekdayMetric.TOTAL],
  },
  {
    value: FinancialWeekdayMetric.AVERAGE,
    label: financialWeekdayMetricLabel[FinancialWeekdayMetric.AVERAGE],
  },
] satisfies ViewModeToggleOption<FinancialWeekdayMetricType>[]
