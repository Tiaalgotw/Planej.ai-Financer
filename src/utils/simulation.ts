export interface SimulationCalculation {
  income: number
  expenses: number
  debts: number
  monthlyAvailable: number
  goalAmount: number
  goalDeadline: number
  requiredMonthlySavings: number
  estimatedGoalMonths: number | null
  monthsDifference: number | null
  isGoalAchievable: boolean
}

export function parseAmount(value: string): number {
  const normalized = value.replace(/[^0-9.-]/g, '')
  const amount = Number(normalized)
  return Number.isFinite(amount) ? amount : 0
}

export function calculateSimulation(
  income: string,
  expenses: string,
  debts: string,
  goalAmount: string,
  goalDeadline: string,
): SimulationCalculation {
  const parsedIncome = parseAmount(income)
  const parsedExpenses = parseAmount(expenses)
  const parsedDebts = parseAmount(debts)
  const parsedGoalAmount = parseAmount(goalAmount)
  const parsedGoalDeadline = parseAmount(goalDeadline)

  const monthlyAvailable = parsedIncome - parsedExpenses - parsedDebts
  const requiredMonthlySavings = parsedGoalDeadline > 0
    ? parsedGoalAmount / parsedGoalDeadline
    : 0
  const estimatedGoalMonths = monthlyAvailable > 0
    ? Math.ceil(parsedGoalAmount / monthlyAvailable)
    : null
  const monthsDifference = estimatedGoalMonths !== null
    ? parsedGoalDeadline - estimatedGoalMonths
    : null

  return {
    income: parsedIncome,
    expenses: parsedExpenses,
    debts: parsedDebts,
    monthlyAvailable,
    goalAmount: parsedGoalAmount,
    goalDeadline: parsedGoalDeadline,
    requiredMonthlySavings,
    estimatedGoalMonths,
    monthsDifference,
    isGoalAchievable:
      monthlyAvailable >= requiredMonthlySavings && monthlyAvailable > 0,
  }
}

export function formatCurrency(
  value: number,
  locale = 'en-US',
  currency = 'USD',
): string {
  return value.toLocaleString(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: currency === 'JPY' ? 0 : 2,
    maximumFractionDigits: currency === 'JPY' ? 0 : 2,
  })
}
