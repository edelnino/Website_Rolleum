import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

interface CommonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

const baseClasses =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[8px] px-5 py-3 text-[15px] font-bold tracking-[0.01em] transition-colors duration-150 cursor-pointer select-none whitespace-normal text-center'

const variantClasses = {
  primary: 'bevel-primary-btn',
  secondary:
    'border border-[var(--color-outline)] bg-[var(--color-surface-container)] text-[var(--color-on-surface)] hover:bg-[var(--color-surface-high)]',
}

export function BevelButton(props: ButtonProps | AnchorProps) {
  const { children, variant = 'primary', className = '', ...rest } = props
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`.trim()

  if ('href' in props && props.href !== undefined) {
    const anchorRest = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a className={classes} {...anchorRest}>
        {children}
      </a>
    )
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type={buttonRest.type ?? 'button'} className={classes} {...buttonRest}>
      {children}
    </button>
  )
}
