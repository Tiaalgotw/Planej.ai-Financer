export type SupportedLocale = 'en-US' | 'pt-BR' | 'ja-JP'
export type SupportedCurrency = 'USD' | 'BRL' | 'JPY'

export function formatCurrencyMask(
  value: string,
  locale: SupportedLocale = 'en-US',
  currency: SupportedCurrency = 'USD',
): string {
  const digits = value.replace(/\D/g, '')

  if (!digits) return ''

  if (currency === 'JPY') {
    return (Number(digits) || 0).toLocaleString(locale, {
      maximumFractionDigits: 0,
    })
  }

  const amount = (Number(digits) || 0) / 100

  return amount.toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function parseCurrencyInput(
  maskedValue: string,
  currency: SupportedCurrency,
): number {
  const digits = maskedValue.replace(/\D/g, '')

  if (!digits) return 0

  if (currency === 'JPY') {
    return Number(digits)
  }

  const amount = Number(digits) / 100
  return Number.isFinite(amount) ? amount : 0
}
