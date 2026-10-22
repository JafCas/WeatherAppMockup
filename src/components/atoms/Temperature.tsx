import { toUnit, type Unit } from '../../data/weather'

export function Temperature({ value, unit, className = '', degree = true }: { value: number; unit: Unit; className?: string; degree?: boolean }) {
  return (
    <span className={`tabular-nums ${className}`}>
      {toUnit(value, unit)}
      {degree && '°'}
    </span>
  )
}
