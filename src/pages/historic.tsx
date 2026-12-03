import { useState } from 'react'
import { Plus, Trash2, TrendingUp } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { Button } from '../component/shared/button'
import type { SimulationRecord } from '../data/simulation'
import { clearHistory, getHistory, removeSimulation } from '../utils/history'
import { calculateSimulation, formatCurrency } from '../utils/simulation'
import { useLanguage } from '../languages/useLanguage'

export function HistoricPage() {
  const navigate = useNavigate()
  const { language, t } = useLanguage()
  const [history, setHistory] = useState<SimulationRecord[]>(getHistory)

  const currencyConfig = {
    'en-US': { locale: 'en-US', currency: 'USD' },
    'pt-BR': { locale: 'pt-BR', currency: 'BRL' },
    'ja-JP': { locale: 'ja-JP', currency: 'JPY' },
  }[language]

  const handleRemove = (id: string) => {
    removeSimulation(id)
    setHistory(getHistory())
  }

  const handleClear = () => {
    clearHistory()
    setHistory([])
  }

  const openResult = (record: SimulationRecord) => {
    void navigate('/result', { state: { record } })
  }

  const money = (value: number) =>
    formatCurrency(value, currencyConfig.locale, currencyConfig.currency)

  return (
    <main className="mx-auto min-h-[calc(100vh-64px)] max-w-4xl px-4 py-10">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-primary text-xs font-semibold tracking-widest uppercase">
            {t('history.eyebrow')}
          </p>
          <h1 className="text-foreground mt-2 text-3xl font-bold">
            {t('history.title')}
          </h1>
        </div>

        <Button
          variant="primary"
          icon={Plus}
          className="px-4 py-3"
          onClick={() => void navigate('/')}
        >
          {t('common.new')}
        </Button>
      </div>

      {history.length === 0 ? (
        <section className="bg-card rounded-2xl p-8 text-center shadow-[4px_4px_18px_0px_rgba(0,0,0,0.12)]">
          <TrendingUp className="text-primary mx-auto mb-4" size={40} />
          <h2 className="text-foreground text-xl font-bold">
            {t('history.noSimulationsTitle')}
          </h2>
          <p className="text-muted-foreground mt-2">
            {t('history.noSimulationsDescription')}
          </p>
        </section>
      ) : (
        <>
          <div className="mb-4 flex justify-end">
            <Button
              variant="ghost"
              icon={Trash2}
              className="px-3 py-2 text-red-500"
              onClick={handleClear}
            >
              {t('history.clearHistory')}
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {history.map((record) => {
              const calculation = calculateSimulation(
                record.income,
                record.expenses,
                record.debts,
                record.goalAmount,
                record.goalDeadline,
              )

              const recordCurrencyConfig = {
                locale: record.locale,
                currency: record.currency,
              }
              const recordMoney = (value: number) =>
                formatCurrency(value, recordCurrencyConfig.locale, recordCurrencyConfig.currency)

              return (
                <article
                  key={record.id}
                  className="bg-card rounded-2xl p-5 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.12)]"
                >
                  <button
                    type="button"
                    className="w-full text-left"
                    onClick={() => openResult(record)}
                  >
                    <p className="text-muted-foreground text-xs">
                      {new Date(record.createdAt).toLocaleDateString(record.locale)}
                    </p>
                    <h2 className="text-foreground mt-1 text-xl font-bold">
                      {record.goalName}
                    </h2>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-muted-foreground text-sm">{t('history.goal')}</span>
                      <span className="text-foreground font-semibold">
                        {recordMoney(calculation.goalAmount)}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-muted-foreground text-sm">
                        {t('history.availableMonthly')}
                      </span>
                      <span className="text-foreground font-semibold">
                        {recordMoney(calculation.monthlyAvailable)}
                      </span>
                    </div>
                  </button>

                  <Button
                    variant="ghost"
                    icon={Trash2}
                    className="mt-4 w-full py-2 text-red-500"
                    onClick={() => handleRemove(record.id)}
                  >
                    {t('history.remove')}
                  </Button>
                </article>
              )
            })}
          </div>
        </>
      )}
    </main>
  )
}
