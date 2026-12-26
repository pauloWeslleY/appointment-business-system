export const formatCurrencyInCents = (amount: number) => {
  const price = amount / 100
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  return formattedPrice.format(price)
}

export const convertCentsToCurrency = (amount?: number) => (amount ?? 0) / 100

export const convertCurrencyToCents = (amount: number) =>
  Math.round(amount * 100)
