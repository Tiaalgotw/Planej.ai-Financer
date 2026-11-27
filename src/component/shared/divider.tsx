interface DividerProps {
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

export function Divider({ orientation = 'horizontal', className = '' }: DividerProps) {
  const isVertical = orientation === 'vertical'

  return (
    <div
      className={[
        'bg-border',
        isVertical ? 'h-full w-px' : 'h-px w-full',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}
