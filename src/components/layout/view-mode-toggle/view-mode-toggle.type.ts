import type { LucideIcon } from 'lucide-react'

export interface ViewModeToggleOption<TValue extends string> {
  value: TValue
  label: string
  icon?: LucideIcon
}
