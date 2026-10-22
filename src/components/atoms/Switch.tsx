import type { ReactNode } from 'react'

interface Props {
  checked: boolean
  onChange: () => void
  label: string
  on: ReactNode
  off: ReactNode
}

export function Switch({ checked, onChange, label, on, off }: Props) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className="sk-inset relative h-11 w-[84px] shrink-0 cursor-pointer rounded-full"
    >
      <span className="absolute inset-0 flex items-center justify-between px-3 text-muted">
        <span className="size-5">{off}</span>
        <span className="size-5">{on}</span>
      </span>
      <span
        className="sk-raised-sm absolute top-1 left-1 grid size-9 place-items-center rounded-full text-accent transition-transform duration-300"
        style={{ transform: checked ? 'translateX(40px)' : 'none' }}
      >
        <span className="size-5">{checked ? on : off}</span>
      </span>
    </button>
  )
}
