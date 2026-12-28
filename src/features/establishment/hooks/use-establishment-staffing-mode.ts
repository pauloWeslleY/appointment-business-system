import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { useParams } from '@tanstack/react-router'
import { useState } from 'react'

import { toaster } from '@/components/ui/toaster'
import { useMemberContext } from '@/features/members/hooks/use-member-context'
import { PERMISSION_ACTIONS, RESOURCES } from '@/shared/constants/permission'
import { hasPermission } from '@/shared/helpers/has-permission'

import { establishmentMutationOptions } from '../queries/establishment.mutation-options'
import { establishmentAdminSlugQueryOptions } from '../queries/establishment.query-options'
import {
  EstablishmentStaffingMode,
  establishmentStaffingModeDescription,
  establishmentStaffingModeLabel,
} from '../types/establishment-staffing-mode.type'

export function useEstablishmentStaffingMode() {
  const establishmentSlug = useParams({
    from: '/_app/_authenticated/dashboard/$slug',
    select: (dashboardParams) => dashboardParams.slug,
  })
  const memberContext = useMemberContext()
  const { data: establishment } = useSuspenseQuery(
    establishmentAdminSlugQueryOptions(establishmentSlug),
  )
  const [isSwitchToTeamDialogOpen, setIsSwitchToTeamDialogOpen] =
    useState(false)
  const {
    mutate: switchEstablishmentToTeam,
    isPending: isPendingSwitchEstablishmentToTeam,
  } = useMutation(establishmentMutationOptions.updateStaffingMode())

  const isSoloEstablishment =
    establishment.staffingMode === EstablishmentStaffingMode.SOLO

  const canUpdateEstablishment = hasPermission(
    memberContext?.permissions ?? [],
    {
      resource: RESOURCES.ESTABLISHMENT,
      action: PERMISSION_ACTIONS.UPDATE,
    },
  )
  const canSwitchEstablishmentToTeam =
    isSoloEstablishment && canUpdateEstablishment
  const currentStaffingModeLabel =
    establishmentStaffingModeLabel[establishment.staffingMode]
  const currentStaffingModeDescription =
    establishmentStaffingModeDescription[establishment.staffingMode]

  const changeSwitchToTeamDialogOpen = (
    shouldOpenSwitchToTeamDialog: boolean,
  ) => {
    if (isPendingSwitchEstablishmentToTeam) {
      return
    }

    setIsSwitchToTeamDialogOpen(shouldOpenSwitchToTeamDialog)
  }

  const confirmSwitchEstablishmentToTeam = () => {
    if (isPendingSwitchEstablishmentToTeam) {
      return
    }

    switchEstablishmentToTeam(
      {
        establishmentId: establishment.id,
        staffingMode: EstablishmentStaffingMode.TEAM,
      },
      {
        onSuccess: () => {
          toaster.success({
            title: 'Estabelecimento passou a operar com equipe',
            description:
              'Profissional, serviços, horários e histórico foram preservados.',
          })
          setIsSwitchToTeamDialogOpen(false)
        },
        onError: (switchEstablishmentToTeamError) => {
          toaster.error({
            title: 'Não foi possível alterar o modo operacional',
            description: switchEstablishmentToTeamError.message,
          })
        },
      },
    )
  }

  return {
    isSoloEstablishment,
    canSwitchEstablishmentToTeam,
    currentStaffingModeLabel,
    currentStaffingModeDescription,
    isSwitchToTeamDialogOpen,
    isPendingSwitchEstablishmentToTeam,
    changeSwitchToTeamDialogOpen,
    confirmSwitchEstablishmentToTeam,
  }
}
