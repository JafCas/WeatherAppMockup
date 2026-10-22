import type { ReactNode } from 'react'
import { Label } from '../atoms/Label'

export function StatTile({ label, value, unit, hint, children }: { label: string; value: string | number; unit?: string; hint?: string; children?: ReactNode }) {
  return (
    <div className="sk-raised rounded-3xl p-5 flex flex-col gap-3">
      <Label>{label}</Label>
      <div className="flex items-baseline gap-1">
        <span className="font-display text-4xl leading-none">{value}</span>
        {unit && <span className="text-sm text-muted">{unit}</span>}
      </div>
      {children}
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  )
}
