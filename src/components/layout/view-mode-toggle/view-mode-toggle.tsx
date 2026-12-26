import { chakra, For, Icon, useSlotRecipe } from '@chakra-ui/react'

import { viewModeToggleSlotRecipe } from '@/theme/recipes/view-mode-toggle.recipe'

import { useViewModeToggle } from './use-view-mode-toggle'
import type { ViewModeToggleOption } from './view-mode-toggle.type'

interface ViewModeToggleProps<TValue extends string> {
  options: ViewModeToggleOption<TValue>[]
  value: TValue
  onValueChange: (selectedValue: TValue) => void
}

const ViewModeToggle = <TValue extends string>({
  options,
  value,
  onValueChange,
}: ViewModeToggleProps<TValue>) => {
  const viewModeToggleRecipe = useSlotRecipe({
    recipe: viewModeToggleSlotRecipe,
  })
  const viewModeToggleStyles = viewModeToggleRecipe()

  const {
    indicatorIndex,
    isViewModeSelected,
    getViewModeItemTabIndex,
    registerViewModeItem,
    selectViewMode,
    handleViewModeItemKeyDown,
  } = useViewModeToggle({ options, value, onValueChange })

  return (
    <chakra.div
      role="radiogroup"
      aria-label="Modo de visualização"
      css={{
        ...viewModeToggleStyles.root,
        '--view-mode-toggle-count': options.length,
      }}
    >
      <chakra.span
        aria-hidden="true"
        css={{
          ...viewModeToggleStyles.indicator,
          '--view-mode-toggle-index': indicatorIndex,
        }}
      />

      <For each={options}>
        {(viewModeOption, viewModeOptionIndex) => (
          <chakra.button
            key={viewModeOption.value}
            ref={registerViewModeItem(viewModeOptionIndex)}
            type="button"
            role="radio"
            aria-checked={isViewModeSelected(viewModeOption.value)}
            tabIndex={getViewModeItemTabIndex(viewModeOptionIndex)}
            css={viewModeToggleStyles.item}
            onClick={() => selectViewMode(viewModeOption.value)}
            onKeyDown={(event) =>
              handleViewModeItemKeyDown(event, viewModeOptionIndex)
            }
          >
            {viewModeOption.icon && (
              <Icon
                as={viewModeOption.icon}
                css={viewModeToggleStyles.itemIcon}
              />
            )}
            {viewModeOption.label}
          </chakra.button>
        )}
      </For>
    </chakra.div>
  )
}

export default ViewModeToggle
