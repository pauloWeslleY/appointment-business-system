import { useMemberContext } from '@/features/members/hooks/use-member-context'

export function useNotificationsEstablishmentId(
  currentEstablishmentId?: string,
) {
  const memberContext = useMemberContext()

  const [firstMemberEstablishment] = memberContext?.establishments ?? []
  const memberEstablishmentId =
    memberContext?.establishmentId ?? firstMemberEstablishment?.id ?? ''
  const notificationsEstablishmentId =
    currentEstablishmentId ?? memberEstablishmentId

  return {
    memberEstablishmentId,
    notificationsEstablishmentId,
  }
}
