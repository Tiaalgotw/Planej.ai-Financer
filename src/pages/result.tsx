import { useEffect } from 'react'
import { ArrowLeft, RefreshCw, Target, TrendingUp, Wallet } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

import { Button } from '../component/shared/button'
import type { SimulationRecord } from '../data/simulation'
import { calculateSimulation, formatCurrency } from '../utils/simulation'
import { saveSimulation } from '../utils/history'
import { useLanguage } from '../languages/useLanguage'

interface ResultLocationState {
  record?: SimulationRecord
}

export function ResultPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { language, t } = useLanguage()
  const state = location.state as ResultLocationState | null
  const record = state?.record

  const currencyConfig = record
    ? { locale: record.locale, currency: record.currency }
    : {
        'en-US': { locale: 'en-US', currency: 'USD' },
        'pt-BR': { locale: 'pt-BR', currency: 'BRL' },
        'ja-JP': { locale: 'ja-JP', currency: 'JPY' },
      }[language]

  useEffect(() => {
    if (record) {
      saveSimulation(record)
    }
  }, [record])

  if (!record) {
    return (
      <main className="mx-auto flex min-h-[calc(100vh-64px)] max-w-2xl items-center justify-center px-4">
        <div className="bg-card w-full rounded-2xl p-8 text-center shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)]">
          <h1 className="text-foreground text-2xl font-bold">
            {t('result.noSimulationTitle')}
          </h1>
          <p className="text-muted-foreground mt-2">
            {t('result.noSimulationDescription')}
          </p>
          <Button
            variant="primary"
            icon={RefreshCw}
            className="mt-6 px-5 py-3"
            onClick={() => void navigate('/')}
          >
            {t('result.startSimulation')}
          </Button>
        </div>
      </main>
    )
  }

  const calculation = calculateSimulation(
    record.income,
    record.expenses,
    record.debts,
    record.goalAmount,
    record.goalDeadline,
  )

  const monthsDifference = calculation.monthsDifference

  const money = (value: number) =>
    formatCurrency(value, currencyConfig.locale, currencyConfig.currency)

  return (
    <main className="mx-auto min-h-[calc(100vh-64px)] max-w-3xl px-4 py-10">
      <div className="mb-8 text-center">
        <p className="text-primary text-xs font-semibold tracking-widest uppercase">
          {t('result.eyebrow')}
        </p>
        <h1 className="text-foreground mt-2 text-3xl font-bold">
          {record.goalName}
        </h1>
        <p className="text-muted-foreground mt-2">
          {t('result.target')}: {record.goalDeadline} {t('common.months')}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <article className="bg-card rounded-2xl p-5 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.12)]">
          <Wallet className="text-primary mb-3" size={24} />
          <p className="text-muted-foreground text-sm">{t('result.availableMonthly')}</p>
          <p className="text-foreground mt-1 text-2xl font-bold">
            {money(calculation.monthlyAvailable)}
          </p>
        </article>

        <article className="bg-card rounded-2xl p-5 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.12)]">
          <TrendingUp className="text-primary mb-3" size={24} />
          <p className="text-muted-foreground text-sm">{t('result.suggestedMonthlySavings')}</p>
          <p className="text-foreground mt-1 text-2xl font-bold">
            {money(calculation.requiredMonthlySavings)}
          </p>
        </article>

        <article className="bg-card rounded-2xl p-5 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.12)]">
          <Target className="text-primary mb-3" size={24} />
          <p className="text-muted-foreground text-sm">{t('result.goalAmount')}</p>
          <p className="text-foreground mt-1 text-2xl font-bold">
            {money(calculation.goalAmount)}
          </p>
        </article>
      </div>

      <section className="bg-card mt-6 rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.12)]">
        {calculation.status === 'no-capacity' ? (
          <>
            <h2 className="text-foreground text-xl font-bold">
              {t('result.needsAdjustmentTitle')}
            </h2>
            <p className="text-muted-foreground mt-2">
              {t('result.needsAdjustmentDescription')}
            </p>
          </>
        ) : (
          <>
            <h2 className="text-foreground text-xl font-bold">
              {t('result.estimatedTime')}: {calculation.estimatedGoalMonths} {t('common.months')}
            </h2>
            <p className="text-muted-foreground mt-2">
              {calculation.status === 'insufficient'
                ? `${t('result.insufficientSavings')} ${t('result.reachLater', {
                    amount: money(Math.max(
                      0,
                      calculation.requiredMonthlySavings - calculation.monthlyAvailable,
                    )),
                  })}`
                : calculation.status === 'ahead-of-schedule'
                  ? t('result.reachEarlier', {
                      months: String(monthsDifference ?? 0),
                    })
                  : t('result.onSchedule')}
            </p>
          </>
        )}
      </section>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button
          variant="ghost"
          icon={ArrowLeft}
          className="flex-1 py-3"
          onClick={() => void navigate('/')}
        >
          {t('result.newSimulation')}
        </Button>
        <Button
          variant="primary"
          className="flex-1 py-3"
          onClick={() => void navigate('/historic')}
        >
          {t('result.viewHistory')}
        </Button>
      </div>
    </main>
  )
}
