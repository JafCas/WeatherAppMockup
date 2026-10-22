import { CONDITION_LABEL, type Condition, type Unit } from '../../data/weather'
import { Label } from '../atoms/Label'
import { Temperature } from '../atoms/Temperature'
import { WeatherIcon } from '../atoms/WeatherIcon'

interface Props {
  name: string
  country: string
  temp: number
  feels: number
  hi: number
  lo: number
  condition: Condition
  unit: Unit
  loading: boolean
}

const ORB: Record<Condition, string> = {
  sunny: 'from-[#f6d3a8] to-[#e39a6c]',
  partly: 'from-[#f1d9bd] to-[#a9c4d9]',
  cloudy: 'from-[#cfd3d8] to-[#9aa3ad]',
  rain: 'from-[#c4d6e4] to-[#7fa1bc]',
  storm: 'from-[#b6b4c4] to-[#7a7894]',
  snow: 'from-[#f2f4f7] to-[#bfd0df]',
  fog: 'from-[#dcd9d4] to-[#b2b3b4]',
}

export function CurrentConditions({ name, country, temp, feels, hi, lo, condition, unit, loading }: Props) {
  return (
    <section
      aria-live="polite"
      className={`sk-raised relative overflow-hidden rounded-[2.5rem] p-7 sm:p-10 grid gap-8 md:grid-cols-[1fr_auto] items-center ${loading ? 'pulse-soft' : ''}`}
    >
      <div className="flex flex-col gap-5 order-2 md:order-1">
        <div>
          <Label>{country}</Label>
          <h2 className="font-display text-5xl sm:text-6xl leading-none mt-2">{name}</h2>
        </div>
        <div className="flex items-start">
          <Temperature value={temp} unit={unit} className="font-display text-[7rem] sm:text-[10rem] leading-[0.85]" degree={false} />
          <span className="font-display text-5xl sm:text-6xl text-accent mt-2">°{unit}</span>
        </div>
        <p className="text-lg">{CONDITION_LABEL[condition]}</p>
        <div className="flex flex-wrap gap-3 text-sm">
          {[
            ['High', <Temperature value={hi} unit={unit} />],
            ['Low', <Temperature value={lo} unit={unit} />],
            ['Feels', <Temperature value={feels} unit={unit} />],
          ].map(([k, v]) => (
            <span key={k as string} className="sk-inset rounded-full px-4 py-2 flex gap-2 items-baseline">
              <Label>{k}</Label>
              <span className="font-medium">{v}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="order-1 md:order-2 justify-self-center">
        <div
          className={`sk-orb relative grid size-44 sm:size-64 place-items-center rounded-full bg-gradient-to-br ${ORB[condition]}`}
          style={{ animation: 'drift 6s ease-in-out infinite' }}
        >
          <span className="absolute top-5 left-8 h-8 w-16 -rotate-[30deg] rounded-full bg-white/40 blur-md" />
          <span className="scale-[2.4] sm:scale-[3.4] drop-shadow-lg">
            <WeatherIcon condition={condition} size={48} />
          </span>
        </div>
      </div>
    </section>
  )
}
