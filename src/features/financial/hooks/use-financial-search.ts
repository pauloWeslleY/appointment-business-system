import { parseAsArrayOf, parseAsString, useQueryStates } from 'nuqs'

export function useFinancialSearch() {
  return useQueryStates({
    from: parseAsString,
    to: parseAsString,
    services: parseAsArrayOf(parseAsString).withDefault([]),
    professionals: parseAsArrayOf(parseAsString).withDefault([]),
  })
}
