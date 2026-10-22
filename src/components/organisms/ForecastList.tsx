import type { City, Unit } from '../../data/weather'
import { Label } from '../atoms/Label'
import { DayRow } from '../molecules/DayRow'

export function ForecastList({ daily, unit }: { daily: City['daily']; unit: Unit }) {
  const min = Math.min(...daily.map((d) => d.lo))
  const max = Math.max(...daily.map((d) => d.hi))
  return (
    <section className="sk-raised rounded-3xl p-6">
      <Label>Five days</Label>
      <ul className="mt-2 divide-y divide-[color-mix(in_srgb,var(--muted)_20%,transparent)]">
        {daily.map((d) => (
          <DayRow key={d.d} {...d} unit={unit} min={min} max={max} />
        ))}
      </ul>
    </section>
  )
}
