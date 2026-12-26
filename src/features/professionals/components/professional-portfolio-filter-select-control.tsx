import { Select } from '@chakra-ui/react'

import { inputFieldCss } from '@/theme/styles/global-styles'

interface ProfessionalPortfolioFilterSelectControlProps {
  placeholder: string
  isClearable?: boolean
}

const ProfessionalPortfolioFilterSelectControl = ({
  placeholder,
  isClearable = false,
}: ProfessionalPortfolioFilterSelectControlProps) => {
  return (
    <>
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger {...inputFieldCss}>
          <Select.ValueText placeholder={placeholder} />
        </Select.Trigger>
        <Select.IndicatorGroup>
          {isClearable && <Select.ClearTrigger />}
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
    </>
  )
}

export default ProfessionalPortfolioFilterSelectControl
