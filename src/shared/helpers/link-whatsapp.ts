const landingWhatsAppBaseUrl = (cellphone: string) =>
  `https://wa.me/${cellphone}`

const whatsappText = (text: string) => `?text=${encodeURIComponent(text)}`

const ownerWhatsAppCellphone = landingWhatsAppBaseUrl('5511958908263')

export const setupHelpWhatsAppText = (message: string) =>
  `${ownerWhatsAppCellphone}${whatsappText(message)}`

interface LinkWhatsAppClientParams {
  cellphone: string
  message: string
}

export const linkWhatsAppClient = (params: LinkWhatsAppClientParams) =>
  `${landingWhatsAppBaseUrl(params.cellphone)}${whatsappText(params.message)}`
