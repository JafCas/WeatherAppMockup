import { useEffect, useMemo, useState } from 'react'
import { CITIES, type Unit } from './data/weather'
import { useBreakpoint } from './hooks/useBreakpoint'
import { useTheme } from './hooks/useTheme'
import { DashboardTemplate } from './components/templates/DashboardTemplate'
import { Header } from './components/organisms/Header'
import { CurrentConditions } from './components/organisms/CurrentConditions'
import { HourlyStrip } from './components/organisms/HourlyStrip'
import { ForecastList } from './components/organisms/ForecastList'
import { StatsGrid } from './components/organisms/StatsGrid'
import { DevPanel, type DevState } from './components/organisms/DevPanel'

export default function App() {
  const { theme, toggle } = useTheme()
  const bp = useBreakpoint()
  const [cityId, setCityId] = useState(CITIES[0].id)
  const [unit, setUnit] = useState<Unit>('C')
  const [loading, setLoading] = useState(false)
  const [dev, setDev] = useState<DevState>({ conditionOverride: null, tempOffset: 0, slow: false })

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), dev.slow ? 2000 : 350)
    return () => clearTimeout(t)
  }, [cityId, dev.slow])

  const city = useMemo(() => {
    const base = CITIES.find((c) => c.id === cityId)!
    const o = dev.tempOffset
    return {
      ...base,
      condition: dev.conditionOverride ?? base.condition,
      temp: base.temp + o, feels: base.feels + o, hi: base.hi + o, lo: base.lo + o,
      hourly: base.hourly.map((h) => ({ ...h, t: h.t + o })),
      daily: base.daily.map((d) => ({ ...d, hi: d.hi + o, lo: d.lo + o })),
    }
  }, [cityId, dev.conditionOverride, dev.tempOffset])

  return (
    <DashboardTemplate
      header={<Header cityId={cityId} onCity={setCityId} unit={unit} onUnit={setUnit} theme={theme} onTheme={toggle} />}
      hero={<CurrentConditions {...city} unit={unit} loading={loading} />}
      hourly={<HourlyStrip hourly={city.hourly} unit={unit} />}
      forecast={<ForecastList daily={city.daily} unit={unit} />}
      stats={<StatsGrid c={city} />}
      dev={<DevPanel dev={dev} setDev={setDev} breakpoint={bp} snapshot={{ cityId, unit, theme, loading }} />}
    />
  )
}
