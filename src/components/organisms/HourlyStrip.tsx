import type { City, Unit } from '../../data/weather'
import { Label } from '../atoms/Label'
import { HourlyItem } from '../molecules/HourlyItem'

export function HourlyStrip({ hourly, unit }: { hourly: City['hourly']; unit: Unit }) {
  return (
    <section className="flex flex-col gap-4">
      <Label>Next hours</Label>
      <ul className="-mx-5 px-5 py-4 -my-4 flex gap-4 overflow-x-auto sm:mx-0 sm:px-3">
        {hourly.map((x, i) => (
          <HourlyItem key={x.h} {...x} unit={unit} now={i === 0} />
        ))}
      </ul>
    </section>
  )
}
