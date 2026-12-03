export type SimulationStatus =
  | 'no-capacity'
  | 'insufficient'
  | 'on-schedule'
  | 'ahead-of-schedule'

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
  status: SimulationStatus
}

export function calculateSimulation(
  income: number,
  expenses: number,
  debts: number,
  goalAmount: number,
  goalDeadline: number,
): SimulationCalculation {
  const safeNumber = (value: number) =>
    Number.isFinite(value) && value >= 0 ? value : 0

  const parsedIncome = safeNumber(income)
  const parsedExpenses = safeNumber(expenses)
  const parsedDebts = safeNumber(debts)
  const parsedGoalAmount = safeNumber(goalAmount)
  const parsedGoalDeadline =
    Number.isFinite(goalDeadline) && goalDeadline >= 1
      ? Math.floor(goalDeadline)
      : 0

  const monthlyAvailable = parsedIncome - parsedExpenses - parsedDebts
  const requiredMonthlySavings = parsedGoalDeadline > 0
    ? parsedGoalAmount / parsedGoalDeadline
    : 0
  const estimatedGoalMonths = monthlyAvailable > 0
    ? parsedGoalAmount === 0
      ? 0
      : Math.ceil(parsedGoalAmount / monthlyAvailable)
    : null
  const monthsDifference = estimatedGoalMonths !== null
    ? parsedGoalDeadline - estimatedGoalMonths
    : null

  const isGoalAchievable =
    parsedGoalDeadline > 0 &&
    parsedGoalAmount >= 0 &&
    monthlyAvailable >= requiredMonthlySavings &&
    monthlyAvailable > 0

  const status: SimulationStatus = monthlyAvailable <= 0
    ? 'no-capacity'
    : !Number.isFinite(requiredMonthlySavings) || monthlyAvailable < requiredMonthlySavings
      ? 'insufficient'
      : monthsDifference !== null && monthsDifference > 0
        ? 'ahead-of-schedule'
        : 'on-schedule'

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
    isGoalAchievable,
    status,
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
