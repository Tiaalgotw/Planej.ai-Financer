import { useLanguage } from '../../languages/useLanguage'

interface ProgressProps {
  currentStep: number
  totalSteps: number
}

export function StepProgress({ currentStep, totalSteps }: ProgressProps) {
  const { t } = useLanguage()
  const progress = (currentStep / totalSteps) * 100
  const progressLabel = t('progress.step', {
    current: currentStep,
    total: totalSteps,
  })

  return (
    <div className="mt-1 w-full">
      <p className="mb-2 text-xs font-medium text-muted-foreground">
        {progressLabel}
      </p>

      <div
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={0}
        aria-valuemax={totalSteps}
        aria-label={progressLabel}
        className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700"
      >
        <div
          className="h-full rounded-full bg-blue-600"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}