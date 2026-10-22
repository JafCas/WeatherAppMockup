import type { City } from '../../data/weather'
import { StatTile } from '../molecules/StatTile'

const Gauge = ({ pct }: { pct: number }) => (
  <div className="sk-inset h-2.5 rounded-full">
    <div className="h-full rounded-full bg-gradient-to-r from-sage to-accent" style={{ width: `${Math.min(pct, 100)}%` }} />
  </div>
)

export function StatsGrid({ c }: { c: City }) {
  return (
    <section className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
      <StatTile label="Humidity" value={c.humidity} unit="%"><Gauge pct={c.humidity} /></StatTile>
      <StatTile label="Wind" value={c.wind} unit="km/h" hint={c.wind > 25 ? 'Brisk, hold your hat' : 'Gentle air'} />
      <StatTile label="UV index" value={c.uv} hint={c.uv >= 6 ? 'Wear sunscreen' : 'Low exposure'}><Gauge pct={(c.uv / 11) * 100} /></StatTile>
      <StatTile label="Pressure" value={c.pressure} unit="hPa" />
      <StatTile label="Visibility" value={c.visibility} unit="km" />
      <StatTile label="Daylight" value={c.sunrise} hint={`Sunset ${c.sunset}`} />
    </section>
  )
}
