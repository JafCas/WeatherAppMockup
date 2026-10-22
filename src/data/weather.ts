export type Condition = 'sunny' | 'partly' | 'cloudy' | 'rain' | 'storm' | 'snow' | 'fog'
export type Unit = 'C' | 'F'

export interface City {
  id: string
  name: string
  country: string
  temp: number
  feels: number
  condition: Condition
  hi: number
  lo: number
  humidity: number
  wind: number
  uv: number
  pressure: number
  visibility: number
  sunrise: string
  sunset: string
  hourly: { h: string; t: number; c: Condition }[]
  daily: { d: string; hi: number; lo: number; c: Condition }[]
}

export const CONDITION_LABEL: Record<Condition, string> = {
  sunny: 'Clear and bright',
  partly: 'Partly cloudy',
  cloudy: 'Overcast',
  rain: 'Light rain',
  storm: 'Thunderstorms',
  snow: 'Soft snowfall',
  fog: 'Morning fog',
}

export const CONDITIONS = Object.keys(CONDITION_LABEL) as Condition[]

export const CITIES: City[] = [
  {
    id: 'lis', name: 'Lisbon', country: 'Portugal', temp: 23, feels: 24, condition: 'sunny', hi: 26, lo: 17,
    humidity: 54, wind: 14, uv: 6, pressure: 1018, visibility: 10, sunrise: '07:41', sunset: '18:52',
    hourly: [
      { h: 'Now', t: 23, c: 'sunny' }, { h: '14', t: 25, c: 'sunny' }, { h: '15', t: 26, c: 'partly' },
      { h: '16', t: 25, c: 'partly' }, { h: '17', t: 24, c: 'sunny' }, { h: '18', t: 22, c: 'sunny' },
      { h: '19', t: 20, c: 'partly' }, { h: '20', t: 19, c: 'cloudy' },
    ],
    daily: [
      { d: 'Fri', hi: 26, lo: 17, c: 'sunny' }, { d: 'Sat', hi: 24, lo: 16, c: 'partly' },
      { d: 'Sun', hi: 21, lo: 15, c: 'rain' }, { d: 'Mon', hi: 22, lo: 15, c: 'cloudy' },
      { d: 'Tue', hi: 25, lo: 16, c: 'sunny' },
    ],
  },
  {
    id: 'rey', name: 'Reykjavík', country: 'Iceland', temp: 2, feels: -2, condition: 'snow', hi: 3, lo: -3,
    humidity: 81, wind: 29, uv: 1, pressure: 996, visibility: 4, sunrise: '08:43', sunset: '17:48',
    hourly: [
      { h: 'Now', t: 2, c: 'snow' }, { h: '14', t: 2, c: 'snow' }, { h: '15', t: 1, c: 'snow' },
      { h: '16', t: 1, c: 'cloudy' }, { h: '17', t: 0, c: 'cloudy' }, { h: '18', t: -1, c: 'fog' },
      { h: '19', t: -2, c: 'fog' }, { h: '20', t: -3, c: 'cloudy' },
    ],
    daily: [
      { d: 'Fri', hi: 3, lo: -3, c: 'snow' }, { d: 'Sat', hi: 4, lo: -1, c: 'cloudy' },
      { d: 'Sun', hi: 2, lo: -2, c: 'snow' }, { d: 'Mon', hi: 5, lo: 0, c: 'rain' },
      { d: 'Tue', hi: 4, lo: -1, c: 'partly' },
    ],
  },
  {
    id: 'kyo', name: 'Kyoto', country: 'Japan', temp: 17, feels: 16, condition: 'rain', hi: 19, lo: 12,
    humidity: 78, wind: 9, uv: 2, pressure: 1009, visibility: 7, sunrise: '06:12', sunset: '17:09',
    hourly: [
      { h: 'Now', t: 17, c: 'rain' }, { h: '14', t: 17, c: 'rain' }, { h: '15', t: 16, c: 'rain' },
      { h: '16', t: 16, c: 'cloudy' }, { h: '17', t: 15, c: 'cloudy' }, { h: '18', t: 14, c: 'cloudy' },
      { h: '19', t: 13, c: 'fog' }, { h: '20', t: 13, c: 'fog' },
    ],
    daily: [
      { d: 'Fri', hi: 19, lo: 12, c: 'rain' }, { d: 'Sat', hi: 20, lo: 12, c: 'cloudy' },
      { d: 'Sun', hi: 22, lo: 13, c: 'partly' }, { d: 'Mon', hi: 23, lo: 14, c: 'sunny' },
      { d: 'Tue', hi: 21, lo: 14, c: 'storm' },
    ],
  },
  {
    id: 'nyc', name: 'New York', country: 'United States', temp: 14, feels: 12, condition: 'partly', hi: 16, lo: 8,
    humidity: 62, wind: 18, uv: 3, pressure: 1014, visibility: 10, sunrise: '07:13', sunset: '18:04',
    hourly: [
      { h: 'Now', t: 14, c: 'partly' }, { h: '14', t: 15, c: 'partly' }, { h: '15', t: 16, c: 'sunny' },
      { h: '16', t: 15, c: 'sunny' }, { h: '17', t: 13, c: 'partly' }, { h: '18', t: 11, c: 'cloudy' },
      { h: '19', t: 10, c: 'cloudy' }, { h: '20', t: 9, c: 'cloudy' },
    ],
    daily: [
      { d: 'Fri', hi: 16, lo: 8, c: 'partly' }, { d: 'Sat', hi: 15, lo: 7, c: 'cloudy' },
      { d: 'Sun', hi: 13, lo: 6, c: 'rain' }, { d: 'Mon', hi: 14, lo: 5, c: 'sunny' },
      { d: 'Tue', hi: 17, lo: 8, c: 'sunny' },
    ],
  },
  {
    id: 'nbo', name: 'Nairobi', country: 'Kenya', temp: 26, feels: 27, condition: 'storm', hi: 28, lo: 15,
    humidity: 66, wind: 12, uv: 8, pressure: 1013, visibility: 8, sunrise: '06:22', sunset: '18:27',
    hourly: [
      { h: 'Now', t: 26, c: 'storm' }, { h: '14', t: 25, c: 'storm' }, { h: '15', t: 23, c: 'rain' },
      { h: '16', t: 22, c: 'rain' }, { h: '17', t: 21, c: 'cloudy' }, { h: '18', t: 20, c: 'partly' },
      { h: '19', t: 19, c: 'partly' }, { h: '20', t: 18, c: 'sunny' },
    ],
    daily: [
      { d: 'Fri', hi: 28, lo: 15, c: 'storm' }, { d: 'Sat', hi: 27, lo: 15, c: 'rain' },
      { d: 'Sun', hi: 28, lo: 16, c: 'partly' }, { d: 'Mon', hi: 29, lo: 16, c: 'sunny' },
      { d: 'Tue', hi: 28, lo: 15, c: 'partly' },
    ],
  },
]

export const toUnit = (c: number, unit: Unit) => Math.round(unit === 'C' ? c : (c * 9) / 5 + 32)
