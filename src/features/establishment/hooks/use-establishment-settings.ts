import { useQuery } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'

import { toaster } from '@/components/ui/toaster'
import { useAppSession } from '@/features/authentication/hooks/use-app-session'
import type { GetMeContextResponse } from '@/features/members/types/member-response.type'
import { authClient } from '@/lib/auth'

import { establishmentSettingsQueryOptions } from '../queries/establishment.query-options'
import type { EstablishmentSettingsScope } from '../types/establishment-settings.type'

const toEstablishmentSettingsScopeIdentity = (
  establishmentSettingsScope: EstablishmentSettingsScope,
) =>
  [
    establishmentSettingsScope.userId,
    establishmentSettingsScope.organizationId,
    establishmentSettingsScope.slug,
  ].join(':')

export function useEstablishmentSettings(
  establishmentSlug: string,
  memberContext: GetMeContextResponse,
) {
  const { data: appSession } = useAppSession()

  const establishmentSettingsScope: EstablishmentSettingsScope = {
    userId: appSession?.user.id ?? '',
    organizationId: appSession?.session.activeOrganizationId ?? '',
    slug: establishmentSlug,
  }

  const establishmentSettingsScopeIdentity =
    toEstablishmentSettingsScopeIdentity(establishmentSettingsScope)

  const activeEstablishmentSettingsScopeIdentity = useRef(
    establishmentSettingsScopeIdentity,
  )

  useEffect(() => {
    activeEstablishmentSettingsScopeIdentity.current =
      establishmentSettingsScopeIdentity
  }, [establishmentSettingsScopeIdentity])

  const establishmentSettingsQuery = useQuery(
    establishmentSettingsQueryOptions(establishmentSettingsScope),
  )

  const canUpdateEstablishmentSettings =
    memberContext.organization.id ===
      establishmentSettingsScope.organizationId &&
    memberContext.permissions.some(
      (permission) =>
        permission.resource === 'establishment' &&
        permission.action === 'update',
    )

  async function isCurrentEstablishmentSettingsScope(
    savedEstablishmentSettingsScope: EstablishmentSettingsScope,
  ) {
    const { data: currentSession } = await authClient.getSession()

    return (
      currentSession?.user.id === savedEstablishmentSettingsScope.userId &&
      currentSession.session.activeOrganizationId ===
        savedEstablishmentSettingsScope.organizationId &&
      activeEstablishmentSettingsScopeIdentity.current ===
        toEstablishmentSettingsScopeIdentity(savedEstablishmentSettingsScope)
    )
  }

  function resolveEstablishmentIdToSave(
    hasEstablishmentSettingsChanges: boolean,
  ): string | null {
    const establishmentSettings = establishmentSettingsQuery.data
    const doesEstablishmentBelongToActiveOrganization =
      establishmentSettings?.organizationId ===
      establishmentSettingsScope.organizationId

    if (
      !establishmentSettings ||
      !doesEstablishmentBelongToActiveOrganization ||
      !canUpdateEstablishmentSettings
    ) {
      toaster.error({
        title: 'Você não tem acesso para alterar estas configurações.',
      })

      return null
    }

    if (!hasEstablishmentSettingsChanges) {
      toaster.info({ title: 'Nenhuma alteração para salvar.' })
      return null
    }

    return establishmentSettings.id
  }

  return {
    establishmentSettingsScope,
    establishmentSettingsScopeIdentity,
    establishmentSettingsQuery,
    canUpdateEstablishmentSettings,
    isCurrentEstablishmentSettingsScope,
    resolveEstablishmentIdToSave,
  }
}
