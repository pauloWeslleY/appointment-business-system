import {
  Button,
  ButtonGroup,
  DatePicker,
  For,
  Icon,
  Popover,
  Stack,
} from '@chakra-ui/react'
import { Calendar } from 'lucide-react'

import { contentCss, inputFieldCss } from '@/theme/styles/global-styles'

import { useFinancialPeriodFilter } from '../hooks/use-financial-period-filter'

const FinancialPeriodFilter = () => {
  const {
    financialDateRangeValue,
    displayedFinancialPeriod,
    financialPeriodPresetOptions,
    selectFinancialPeriodRange,
    changeFinancialDateRange,
  } = useFinancialPeriodFilter()

  return (
    <Popover.Root positioning={{ placement: 'bottom-start' }}>
      <Popover.Trigger asChild>
        <Button
          size="sm"
          maxW="full"
          whiteSpace="normal"
          aria-label="Selecionar período financeiro"
          borderColor={inputFieldCss.borderColor}
          rounded={inputFieldCss.rounded}
          bg={inputFieldCss.bg}
          color={{ _light: 'gray.700', _dark: 'gray.100' }}
          _hover={{ bg: { _light: 'blackAlpha.200', _dark: 'gray.950/60' } }}
        >
          <Icon as={Calendar} boxSize="4" />
          {displayedFinancialPeriod}
        </Button>
      </Popover.Trigger>
      <Popover.Positioner>
        <Popover.Content w="auto" css={contentCss}>
          <Popover.Body
            display="flex"
            flexDirection={{ base: 'column', md: 'row-reverse' }}
            gap="2"
          >
            <DatePicker.Root
              selectionMode="range"
              inline
              w="fit"
              locale="pt-br"
              value={financialDateRangeValue}
              onValueChange={changeFinancialDateRange}
            >
              <DatePicker.Content unstyled>
                <DatePicker.View view="day">
                  <DatePicker.Header />
                  <DatePicker.DayTable />
                </DatePicker.View>
                <DatePicker.View view="month">
                  <DatePicker.Header />
                  <DatePicker.MonthTable />
                </DatePicker.View>
                <DatePicker.View view="year">
                  <DatePicker.Header />
                  <DatePicker.YearTable />
                </DatePicker.View>
              </DatePicker.Content>
            </DatePicker.Root>

            <Stack w="fit">
              <ButtonGroup
                size="xs"
                flexDir="column"
                colorPalette="secondary"
                attached={false}
              >
                <For each={financialPeriodPresetOptions}>
                  {(periodPresetOption) => (
                    <Popover.CloseTrigger
                      key={periodPresetOption.periodPreset}
                      asChild
                    >
                      <Button
                        w="full"
                        rounded="lg"
                        variant={
                          periodPresetOption.isSelected ? 'solid' : 'surface'
                        }
                        aria-pressed={periodPresetOption.isSelected}
                        onClick={() =>
                          selectFinancialPeriodRange(
                            periodPresetOption.periodPresetRange,
                          )
                        }
                      >
                        {periodPresetOption.label}
                      </Button>
                    </Popover.CloseTrigger>
                  )}
                </For>
              </ButtonGroup>
            </Stack>
          </Popover.Body>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.Root>
  )
}

export default FinancialPeriodFilter
