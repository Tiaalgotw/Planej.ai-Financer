import type { ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'primary' | 'secondary' | 'ghost' | 'icon'
  icon?: LucideIcon
}

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:opacity-50'

const variantClasses = {
  primary: 'bg-primary text-primary-foreground hover:opacity-90',
  secondary: 'border border-border bg-secondary-button text-foreground hover:bg-muted-primary/10',
  ghost: 'rounded-lg text-foreground hover:bg-secondary-button',
  icon: 'h-10 w-10 rounded-full border border-border bg-secondary-button p-0 text-foreground hover:bg-muted-primary/10',
} as const

export function Button({
  variant,
  icon: Icon,
  children,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={[baseClasses, variantClasses[variant], className].filter(Boolean).join(' ')}
    >
      {Icon && <Icon size={30} />}
      {children}
    </button>
  )
}