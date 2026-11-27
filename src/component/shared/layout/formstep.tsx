import { ArrowLeft, ArrowRight, type LucideIcon } from 'lucide-react'
import { type SyntheticEvent, useState } from 'react'
import { Button } from '../button'
import { Input, type InputProps } from '../input'
import { formatCurrencyMask } from '../../../utils/currency'
import { useLanguage } from '../../../languages/useLanguage'

export interface FormStepProps {
  id: string
  icon: LucideIcon
  title: string
  question: string
  inputProps: InputProps
  submitButtonProps?: {
    label: string
    emojiIcon?: string
  }
}

interface ActionsButtonsProps {
  onBack: () => void
  onNext: (value: string) => void
  hideBackButton?: boolean
  initialValue?: string
}

export function FormStep({
  icon: Icon,
  title,
  question,
  inputProps,
  submitButtonProps,
  hideBackButton,
  initialValue = '',
  onBack,
  onNext,
}: FormStepProps & ActionsButtonsProps) {
  const [inputValue, setInputValue] = useState(initialValue)
  const { language, t } = useLanguage()

  const currencyByLanguage = {
    'en-US': { locale: 'en-US', currency: 'USD' },
    'pt-BR': { locale: 'pt-BR', currency: 'BRL' },
    'ja-JP': { locale: 'ja-JP', currency: 'JPY' },
  } as const

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!inputValue) {
      return
    }

    onNext(inputValue)
  }

  return (
    <div className="bg-card rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] sm:p-8">
      <div className="bg-primary mb-4 flex h-15 w-15 items-center justify-center rounded-xl">
        <Icon size={32} className="text-primary-foreground" />
      </div>
      <h2 className="text-primary mb-1 text-xs font-semibold tracking-widest uppercase">
        {title}
      </h2>
      <h3 className="text-foreground mb-6 text-xl leading-snug font-semibold sm:text-2xl">
        {question}
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          {...inputProps}
          value={inputValue}
          onChange={(e) => {
            const hasCurrency = Boolean(
              inputProps.prefix &&
                (inputProps.prefix.includes('$') ||
                  inputProps.prefix === 'R$' ||
                  inputProps.prefix === '¥'),
            )

            if (hasCurrency) {
              const currencyConfig = currencyByLanguage[language]
              setInputValue(
                formatCurrencyMask(
                  e.target.value,
                  currencyConfig.locale,
                  currencyConfig.currency,
                ),
              )
              return
            }

            setInputValue(e.target.value)
          }}
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
          {!hideBackButton && (
            <Button
              type="button"
              onClick={onBack}
              variant="ghost"
              icon={ArrowLeft}
              className="order-2 flex-1 justify-center rounded-xl py-3 sm:order-1"
            >
              {t('common.back')}
            </Button>
          )}
          <Button
            type="submit"
            variant="primary"
            icon={!submitButtonProps ? ArrowRight : undefined}
            disabled={!inputValue}
            className="order-1 flex-1 sm:order-2"
          >
            {submitButtonProps?.label ?? t('common.next')}
            {submitButtonProps?.emojiIcon}
          </Button>
        </div>
      </form>
    </div>
  )
}