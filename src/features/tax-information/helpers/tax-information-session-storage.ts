export const taxInformationSessionStorageKey = '@selected_legal_entity_id'

class SessionStorageSelectedLegalEntity {
  get(): string | null {
    return sessionStorage.getItem(taxInformationSessionStorageKey)
  }

  set(id: string): void {
    sessionStorage.setItem(taxInformationSessionStorageKey, id)
  }

  remove(): void {
    sessionStorage.removeItem(taxInformationSessionStorageKey)
  }
}

export const sessionStorageSelectedLegalEntity =
  new SessionStorageSelectedLegalEntity()
