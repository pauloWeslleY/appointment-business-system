export const taxInformationQueryKeys = {
  all: ['tax-information'] as const,

  document: (id?: string) =>
    [...taxInformationQueryKeys.all, 'document', id] as const,

  summary: (id?: string) =>
    [...taxInformationQueryKeys.all, 'summary', id] as const,

  lists: (organizationId?: string | null) =>
    [...taxInformationQueryKeys.all, 'list', organizationId] as const,

  list: (
    organizationId: string | null,
    userId: string | undefined,
    limit: number,
  ) =>
    [
      ...taxInformationQueryKeys.lists(organizationId),
      {
        userId: userId ?? null,
        limit,
      },
    ] as const,
} as const
