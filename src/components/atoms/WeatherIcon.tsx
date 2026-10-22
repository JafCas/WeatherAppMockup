import type { Condition } from '../../data/weather'

const sun = (
  <g stroke="var(--accent)" strokeWidth="3" strokeLinecap="round">
    <circle cx="32" cy="32" r="10" fill="var(--accent)" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <line key={a} x1="32" y1="10" x2="32" y2="15" transform={`rotate(${a} 32 32)`} />
    ))}
  </g>
)
const cloud = (fill = 'var(--sky)', dy = 0) => (
  <path
    transform={`translate(0 ${dy})`}
    d="M20 46a10 10 0 0 1-1-20 13 13 0 0 1 25 3 8.5 8.5 0 0 1 0 17z"
    fill={fill}
  />
)
const drops = (
  <g stroke="var(--sky)" strokeWidth="3" strokeLinecap="round">
    <line x1="23" y1="50" x2="21" y2="57" />
    <line x1="32" y1="50" x2="30" y2="57" />
    <line x1="41" y1="50" x2="39" y2="57" />
  </g>
)

export function WeatherIcon({ condition, size = 40 }: { condition: Condition; size?: number }) {
  let body
  switch (condition) {
    case 'sunny':
      body = sun
      break
    case 'partly':
      body = (
        <>
          <g transform="translate(-8 -8) scale(.8)">{sun}</g>
          {cloud('var(--sky)', 4)}
        </>
      )
      break
    case 'cloudy':
      body = cloud('var(--muted)')
      break
    case 'rain':
      body = (
        <>
          {cloud('var(--sky)', -4)}
          {drops}
        </>
      )
      break
    case 'storm':
      body = (
        <>
          {cloud('var(--muted)', -4)}
          <path d="M33 44l-6 9h5l-2 7 8-11h-5z" fill="var(--accent)" />
        </>
      )
      break
    case 'snow':
      body = (
        <>
          {cloud('var(--sky)', -4)}
          <g fill="var(--fg)">
            <circle cx="23" cy="53" r="2" />
            <circle cx="32" cy="56" r="2" />
            <circle cx="41" cy="53" r="2" />
          </g>
        </>
      )
      break
    default:
      body = (
        <g stroke="var(--muted)" strokeWidth="3" strokeLinecap="round">
          {cloud('var(--sky)', -8)}
          <line x1="14" y1="48" x2="50" y2="48" />
          <line x1="20" y1="55" x2="44" y2="55" />
        </g>
      )
  }
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} role="img" aria-label={condition}>
      {body}
    </svg>
  )
}
