import type { Condition, Unit } from '../../data/weather'
import { Label } from '../atoms/Label'
import { Temperature } from '../atoms/Temperature'
import { WeatherIcon } from '../atoms/WeatherIcon'

export function DayRow({ d, hi, lo, c, unit, min, max }: { d: string; hi: number; lo: number; c: Condition; unit: Unit; min: number; max: number }) {
  const span = max - min || 1
  return (
    <li className="grid grid-cols-[44px_36px_36px_1fr_36px] items-center gap-3 py-2.5">
      <Label>{d}</Label>
      <WeatherIcon condition={c} size={28} />
      <Temperature value={lo} unit={unit} className="text-sm text-muted text-right" />
      <div className="sk-inset h-2.5 rounded-full relative">
        <div
          className="absolute top-0 h-full rounded-full bg-gradient-to-r from-sky to-accent"
          style={{ left: `${((lo - min) / span) * 100}%`, width: `${Math.max(((hi - lo) / span) * 100, 8)}%` }}
        />
      </div>
      <Temperature value={hi} unit={unit} className="text-sm font-medium" />
    </li>
  )
}
