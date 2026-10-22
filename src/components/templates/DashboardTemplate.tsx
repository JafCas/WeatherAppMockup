import type { ReactNode } from 'react'

interface Props {
  header: ReactNode
  hero: ReactNode
  hourly: ReactNode
  forecast: ReactNode
  stats: ReactNode
  dev: ReactNode
}

export function DashboardTemplate({ header, hero, hourly, forecast, stats, dev }: Props) {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-5 py-6 pb-28 sm:px-8 sm:py-10 lg:gap-10">
      {header}
      <main className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
        <div className="flex min-w-0 flex-col gap-8 lg:gap-10">
          {hero}
          {hourly}
        </div>
        <div className="flex flex-col gap-8">
          {forecast}
          {stats}
        </div>
      </main>
      <footer className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        Mock data · for design exploration
      </footer>
      {dev}
    </div>
  )
}
