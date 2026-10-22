import type { Condition, Unit } from '../../data/weather'
import { Label } from '../atoms/Label'
import { Temperature } from '../atoms/Temperature'
import { WeatherIcon } from '../atoms/WeatherIcon'

export function HourlyItem({ h, t, c, unit, now }: { h: string; t: number; c: Condition; unit: Unit; now?: boolean }) {
  return (
    <li className={`${now ? 'sk-inset' : 'sk-raised-sm'} flex w-[74px] shrink-0 flex-col items-center gap-2 rounded-full px-2 py-4`}>
      <Label className={now ? '!text-accent' : ''}>{h}</Label>
      <WeatherIcon condition={c} size={30} />
      <Temperature value={t} unit={unit} className="text-sm font-medium" />
    </li>
  )
}
