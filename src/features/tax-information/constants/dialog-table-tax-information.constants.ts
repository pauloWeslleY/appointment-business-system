export const DIALOG_TABLE_TAX_INFORMATION = {
  UPDATE: 'open_dialog_update',
  SUMMARY: 'open_dialog_summary',
} as const

export type DialogTableTaxInformationType =
  (typeof DIALOG_TABLE_TAX_INFORMATION)[keyof typeof DIALOG_TABLE_TAX_INFORMATION]
