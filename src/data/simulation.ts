import {
  CalendarClock,
  CreditCard,
  Goal,
  Landmark,
  PiggyBank,
  Wallet,
} from 'lucide-react'

import type { InsightData } from '../services/aiService'

import type { FormStepProps } from '../component/shared/layout/formstep'

export const simulationFormSteps = [
  {
    id: 'income',
    icon: PiggyBank,
    title: 'Gross monthly income',
    question:
      'How much is deposited into your account each month (total from all sources)?',
    inputProps: {
      placeholder: 'e.g. 5,000.00',
      prefix: '$',
      maxLength: 12,
    },
  },
  {
    id: 'expenses',
    icon: CreditCard,
    title: 'Fixed living expenses',
    question:
      'How much do you spend monthly on fixed costs (rent, bills, etc)?',
    inputProps: {
      placeholder: 'e.g. 2,000.00',
      prefix: '$',
      maxLength: 12,
    },
  },
  {
    id: 'debts',
    icon: Landmark,
    title: 'Debts / installments',
    question:
      'Do you have any monthly obligations from installments or loans?',
    inputProps: {
      placeholder: 'e.g. 500.00',
      prefix: '$',
      maxLength: 12,
    },
  },
  {
    id: 'goalName',
    icon: Goal,
    title: 'Goal name',
    question: 'What goal do you want to achieve?',
    inputProps: {
      placeholder: 'e.g. Trip to Japan',
      maxLength: 50,
    },
  },
  {
    id: 'goalAmount',
    icon: Wallet,
    title: 'Goal amount',
    question: 'How much does achieving this goal cost?',
    inputProps: {
      placeholder: 'e.g. 15,000.00',
      prefix: '$',
      maxLength: 12,
    },
  },
  {
    id: 'goalDeadline',
    icon: CalendarClock,
    title: 'Target deadline',
    question: 'In how many months do you plan to reach this goal?',
    inputProps: {
      type: 'number',
      placeholder: 'e.g. 12',
      suffix: 'months',
      min: 1,
      max: 120,
    },
    submitButtonProps: {
      label: 'Generate simulation',
      emojiIcon: '✨',
    },
  },
] satisfies FormStepProps[]



export type SimulationAnswer = string | number

export type SimulationRecord = {
  id: string
  createdAt: string
  income: number
  expenses: number
  debts: number
  goalName: string
  goalAmount: number
  goalDeadline: number
  locale: 'en-US' | 'pt-BR' | 'ja-JP'
  currency: 'USD' | 'BRL' | 'JPY'
  insight?: InsightData
}