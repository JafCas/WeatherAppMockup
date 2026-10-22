import type { ButtonHTMLAttributes } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
}

export function Button({ active, className = '', ...rest }: Props) {
  return (
    <button
      {...rest}
      aria-pressed={active}
      className={`rounded-full px-4 py-2 text-sm font-medium cursor-pointer whitespace-nowrap ${
        active ? 'sk-inset text-accent' : 'sk-raised-sm sk-press text-fg'
      } ${className}`}
    />
  )
}
