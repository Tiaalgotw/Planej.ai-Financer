import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { FormStep } from '../component/shared/layout/formstep'
import { StepProgress } from '../component/shared/progress'
import {
  simulationFormSteps,
  type SimulationAnswer,
  type SimulationRecord,
} from '../data/simulation'
import { useLanguage } from '../languages/useLanguage'
import { formatCurrencyMask } from '../utils/currency'

export function SimulationForm() {
  const navigate = useNavigate()
  const { language, t } = useLanguage()
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [answers, setAnswers] = useState<Partial<Record<string, SimulationAnswer>>>({})

  const step = simulationFormSteps[currentStepIndex]
  const isLastStep = currentStepIndex === simulationFormSteps.length - 1

  const currencyPrefix = {
    'en-US': '$',
    'pt-BR': 'R$',
    'ja-JP': '¥',
  }[language]

  const hasCurrencyInput = ['income', 'expenses', 'debts', 'goalAmount'].includes(step.id)
  const isDeadlineInput = step.id === 'goalDeadline'

  const handleNext = (value: string | number) => {
    const nextAnswers = {
      ...answers,
      [step.id]: value,
    }

    setAnswers(nextAnswers)

    if (isLastStep) {
      const currency = {
        'en-US': 'USD',
        'pt-BR': 'BRL',
        'ja-JP': 'JPY',
      }[language] as 'USD' | 'BRL' | 'JPY'

      const income = Number(nextAnswers.income)
      const expenses = Number(nextAnswers.expenses)
      const debts = Number(nextAnswers.debts)
      const goalAmount = Number(nextAnswers.goalAmount)
      const goalDeadline = Number(nextAnswers.goalDeadline)
      const goalName = String(nextAnswers.goalName ?? '').trim()

      if (
        !goalName
        ||
        [income, expenses, debts, goalAmount].some(
          (amount) => !Number.isFinite(amount) || amount < 0,
        ) ||
        goalAmount <= 0 ||
        !Number.isInteger(goalDeadline) ||
        goalDeadline < 1 ||
        goalDeadline > 120
      ) {
        return
      }

      const record: SimulationRecord = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        income,
        expenses,
        debts,
        goalName,
        goalAmount,
        goalDeadline,
        locale: language,
        currency,
      }

      void navigate('/result', {
        state: { record },
      })
      return
    }

    setCurrentStepIndex((index) => index + 1)
  }

  const handleBack = () => {
    setCurrentStepIndex((index) => Math.max(0, index - 1))
  }

  const currencyCode = {
    'en-US': 'USD',
    'pt-BR': 'BRL',
    'ja-JP': 'JPY',
  }[language] as 'USD' | 'BRL' | 'JPY'

  const answerValue = answers[step.id]
  const initialValue =
    answerValue == null
      ? ''
      : hasCurrencyInput
      ? formatCurrencyMask(
          currencyCode === 'JPY'
            ? String(answerValue)
            : String(Math.round(Number(answerValue) * 100)),
          language,
          currencyCode,
        )
      : String(answerValue)

  return (
    <div className="mx-auto mt-2 max-w-2xl px-4 pb-8 pt-1">
      <StepProgress
        currentStep={currentStepIndex + 1}
        totalSteps={simulationFormSteps.length}
      />

      <div className="mt-8">
        <FormStep
          key={step.id}
          {...step}
          title={t(`form.${step.id}.title`)}
          question={t(`form.${step.id}.question`)}
          inputProps={{
            ...step.inputProps,
            placeholder: t(`form.${step.id}.placeholder`),
            prefix: hasCurrencyInput ? currencyPrefix : undefined,
            suffix: isDeadlineInput ? t('common.months') : undefined,
          }}
          submitButtonProps={
            isLastStep
              ? {
                  label: t('form.generateSimulation'),
                  emojiIcon: '✨',
                }
              : undefined
          }
          initialValue={initialValue}
          hideBackButton={currentStepIndex === 0}
          onBack={handleBack}
          onNext={handleNext}
        />
      </div>
    </div>
  )
}