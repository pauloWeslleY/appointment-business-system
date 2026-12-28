import { parseAsInteger, useQueryState } from 'nuqs'

import { toaster } from '@/components/ui/toaster'

import { CREATE_ESTABLISHMENT_STEP } from '../constants/create-establishment-step'
import { storageEstablishment } from '../helpers/storage-establishment'
import { establishmentStaffingModeLabel } from '../types/establishment-staffing-mode.type'
import { useEstablishmentStaffingModeSelection } from './use-establishment-staffing-mode-selection'

export function useStepCreateEstablishment() {
  const [stepCreateEstablishment, setStepCreateEstablishment] = useQueryState(
    'step',
    parseAsInteger.withDefault(CREATE_ESTABLISHMENT_STEP.STAFFING_MODE),
  )
  const {
    hasSelectedEstablishmentStaffingMode,
    selectedEstablishmentStaffingMode: selectedOnboardingStaffingMode,
  } = useEstablishmentStaffingModeSelection()
  const createdEstablishment = storageEstablishment.get()

  const labelSelectedOnboardingStaffingMode = selectedOnboardingStaffingMode
    ? establishmentStaffingModeLabel[selectedOnboardingStaffingMode]
    : 'Selecionar modo de atendimento'

  const onChangeStepCreateEstablishment = (targetEstablishmentStep: number) => {
    const requiresEstablishmentStaffingMode =
      targetEstablishmentStep >= CREATE_ESTABLISHMENT_STEP.ESTABLISHMENT
    const requiresCreatedEstablishment =
      targetEstablishmentStep >= CREATE_ESTABLISHMENT_STEP.ADDRESS

    if (
      requiresEstablishmentStaffingMode &&
      !hasSelectedEstablishmentStaffingMode
    ) {
      toaster.warning({
        title: 'Para prosseguir',
        description: 'Escolha o modo de atendimento do estabelecimento.',
      })
      return
    }

    if (requiresCreatedEstablishment && !createdEstablishment?.created) {
      toaster.warning({
        title: 'Para prosseguir',
        description: 'Você precisa concluir o cadastro do estabelecimento.',
      })
      return
    }

    setStepCreateEstablishment(targetEstablishmentStep)
  }

  const goToCreateEstablishmentForm = () => {
    void setStepCreateEstablishment(CREATE_ESTABLISHMENT_STEP.ESTABLISHMENT)
  }

  const nextStepCreateEstablishment = () => {
    setStepCreateEstablishment(
      (currentEstablishmentStep) => currentEstablishmentStep + 1,
    )
  }

  const previousStepCreateEstablishment = () => {
    setStepCreateEstablishment(
      (currentEstablishmentStep) => currentEstablishmentStep - 1,
    )
  }

  return {
    createdEstablishment,
    stepCreateEstablishment,
    goToCreateEstablishmentForm,
    nextStepCreateEstablishment,
    previousStepCreateEstablishment,
    onChangeStepCreateEstablishment,
    labelSelectedOnboardingStaffingMode,
  }
}
