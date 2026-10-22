import { CITIES, type Unit } from '../../data/weather'
import type { Theme } from '../../hooks/useTheme'
import { Button } from '../atoms/Button'
import { Label } from '../atoms/Label'
import { ThemeToggle } from '../molecules/ThemeToggle'

interface Props {
  cityId: string
  onCity: (id: string) => void
  unit: Unit
  onUnit: (u: Unit) => void
  theme: Theme
  onTheme: () => void
}

export function Header({ cityId, onCity, unit, onUnit, theme, onTheme }: Props) {
  return (
    <header className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Label>Field Notes / Weather</Label>
          <h1 className="font-display text-2xl italic mt-1">Overcast, a small almanac</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex gap-2" role="group" aria-label="Unit">
            {(['C', 'F'] as Unit[]).map((u) => (
              <Button key={u} active={unit === u} onClick={() => onUnit(u)} className="!px-3.5">
                °{u}
              </Button>
            ))}
          </div>
          <ThemeToggle theme={theme} onToggle={onTheme} />
        </div>
      </div>
      <nav className="-mx-5 px-5 py-3 -my-3 overflow-x-auto sm:mx-0 sm:px-0">
        <ul className="flex gap-3 w-max sm:w-auto sm:flex-wrap">
          {CITIES.map((c) => (
            <li key={c.id}>
              <Button active={cityId === c.id} onClick={() => onCity(c.id)}>
                {c.name}
              </Button>
            </li>
          ))}
          <li className="sm:hidden flex gap-2">
            {(['C', 'F'] as Unit[]).map((u) => (
              <Button key={u} active={unit === u} onClick={() => onUnit(u)} className="!px-3.5">
                °{u}
              </Button>
            ))}
          </li>
        </ul>
      </nav>
    </header>
  )
}
