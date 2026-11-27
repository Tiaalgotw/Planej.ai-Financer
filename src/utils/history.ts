import type { SimulationRecord } from '../data/simulation'

const HISTORY_KEY = 'financer.simulations'

export function getHistory(): SimulationRecord[] {
  if (typeof window === 'undefined') return []

  try {
    const stored = localStorage.getItem(HISTORY_KEY)
    const history = stored ? JSON.parse(stored) : []
    return Array.isArray(history) ? history : []
  } catch {
    return []
  }
}

export function saveSimulation(record: SimulationRecord): void {
  const history = getHistory()
  const withoutDuplicate = history.filter((item) => item.id !== record.id)
  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify([record, ...withoutDuplicate]),
  )
}

export function removeSimulation(id: string): void {
  const history = getHistory().filter((item) => item.id !== id)
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY)
}
