import { type KeyboardEvent, useOptimistic, useRef, useTransition } from 'react'

import type { ViewModeToggleOption } from './view-mode-toggle.type'

const VIEW_MODE_TOGGLE_KEY = {
  NEXT_HORIZONTAL: 'ArrowRight',
  NEXT_VERTICAL: 'ArrowDown',
  PREVIOUS_HORIZONTAL: 'ArrowLeft',
  PREVIOUS_VERTICAL: 'ArrowUp',
  FIRST: 'Home',
  LAST: 'End',
} as const

const FIRST_VIEW_MODE_INDEX = 0

interface UseViewModeToggleParams<TValue extends string> {
  options: ViewModeToggleOption<TValue>[]
  value: TValue
  onValueChange: (selectedValue: TValue) => void
}

export function useViewModeToggle<TValue extends string>({
  options,
  value,
  onValueChange,
}: UseViewModeToggleParams<TValue>) {
  const [, startViewModeTransition] = useTransition()
  const [selectedViewMode, setSelectedViewMode] = useOptimistic(value)
  const viewModeItemRefs = useRef<Array<HTMLButtonElement | null>>([])

  const selectedViewModeIndex = options.findIndex(
    (option) => option.value === selectedViewMode,
  )
  const hasSelectedViewMode = selectedViewModeIndex >= FIRST_VIEW_MODE_INDEX
  const indicatorIndex = hasSelectedViewMode
    ? selectedViewModeIndex
    : FIRST_VIEW_MODE_INDEX
  const lastViewModeIndex = options.length - 1

  const isViewModeSelected = (optionValue: TValue) =>
    optionValue === selectedViewMode

  const getViewModeItemTabIndex = (optionIndex: number) => {
    const isFocusableViewMode = optionIndex === indicatorIndex

    if (isFocusableViewMode) {
      return 0
    }

    return -1
  }

  const registerViewModeItem =
    (optionIndex: number) => (viewModeItem: HTMLButtonElement | null) => {
      viewModeItemRefs.current[optionIndex] = viewModeItem
    }

  const selectViewMode = (nextViewMode: TValue) => {
    const isCurrentViewMode = nextViewMode === selectedViewMode

    if (isCurrentViewMode) {
      return
    }

    startViewModeTransition(() => {
      setSelectedViewMode(nextViewMode)
      onValueChange(nextViewMode)
    })
  }

  const resolveNextViewModeIndex = (
    pressedKey: string,
    currentIndex: number,
  ) => {
    const isLastViewMode = currentIndex === lastViewModeIndex
    const isFirstViewMode = currentIndex === FIRST_VIEW_MODE_INDEX
    const nextIndex = isLastViewMode ? FIRST_VIEW_MODE_INDEX : currentIndex + 1
    const previousIndex = isFirstViewMode ? lastViewModeIndex : currentIndex - 1

    const viewModeIndexByKey: Partial<Record<string, number>> = {
      [VIEW_MODE_TOGGLE_KEY.NEXT_HORIZONTAL]: nextIndex,
      [VIEW_MODE_TOGGLE_KEY.NEXT_VERTICAL]: nextIndex,
      [VIEW_MODE_TOGGLE_KEY.PREVIOUS_HORIZONTAL]: previousIndex,
      [VIEW_MODE_TOGGLE_KEY.PREVIOUS_VERTICAL]: previousIndex,
      [VIEW_MODE_TOGGLE_KEY.FIRST]: FIRST_VIEW_MODE_INDEX,
      [VIEW_MODE_TOGGLE_KEY.LAST]: lastViewModeIndex,
    }

    return viewModeIndexByKey[pressedKey]
  }

  const handleViewModeItemKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const nextViewModeIndex = resolveNextViewModeIndex(event.key, currentIndex)

    if (nextViewModeIndex === undefined) {
      return
    }

    const nextViewModeOption = options[nextViewModeIndex]

    if (!nextViewModeOption) {
      return
    }

    event.preventDefault()
    viewModeItemRefs.current[nextViewModeIndex]?.focus()
    selectViewMode(nextViewModeOption.value)
  }

  return {
    indicatorIndex,
    isViewModeSelected,
    getViewModeItemTabIndex,
    registerViewModeItem,
    selectViewMode,
    handleViewModeItemKeyDown,
  }
}
