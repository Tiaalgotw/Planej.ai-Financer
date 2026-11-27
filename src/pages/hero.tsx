import { useLanguage } from '../languages/useLanguage'

export function Simulation() {
  const { t } = useLanguage()

  return (
    <div className="-mt-1 mb-1 text-center leading-none">
      <div className="flex flex-col items-center">
        <h1 className="text-sm font-semibold text-foreground sm:text-base">
          {t('hero.title')}
        </h1>
      </div>

      <p className="mt-1 text-[9px] text-muted-foreground sm:text-[10px]">
        {t('hero.description')}
      </p>
    </div>
  )
}