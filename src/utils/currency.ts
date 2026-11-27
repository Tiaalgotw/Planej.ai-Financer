export function formatCurrencyMask(
  value: string,
  locale = 'en-US',
  currency = 'USD',
) {
  const onlyNums = String(value).replace(/\D/g, '')

  if (currency === 'JPY') {
    const number = parseFloat(onlyNums) || 0
    return number.toLocaleString(locale, {
      maximumFractionDigits: 0,
    })
  }

  const number = (parseFloat(onlyNums) || 0) / 100
  return number.toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}
