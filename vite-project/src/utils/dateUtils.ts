const NL_DAYS_SHORT = ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za']
const NL_DAYS_LONG = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag']
const NL_MONTHS_SHORT = ['Jan', 'Feb', 'Mrt', 'Apr', 'Mei', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec']

export function toDateString(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function dayShort(date: Date): string {
  return NL_DAYS_SHORT[date.getDay()]
}

export function dayLong(date: Date): string {
  return NL_DAYS_LONG[date.getDay()]
}

export function formatDateLabel(date: Date, isToday: boolean): string {
  if (isToday) return 'Vandaag'
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  if (toDateString(date) === toDateString(tomorrow)) return 'Morgen'
  return `${NL_DAYS_SHORT[date.getDay()]} ${date.getDate()} ${NL_MONTHS_SHORT[date.getMonth()]}`
}

export function formatDateFull(date: Date): string {
  return `${NL_DAYS_LONG[date.getDay()]} ${date.getDate()} ${NL_MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`
}

export function isWeekend(date: Date): boolean {
  const day = date.getDay()
  return day === 0 || day === 6
}

export function isSaturday(date: Date): boolean {
  return date.getDay() === 6
}

export function isSunday(date: Date): boolean {
  return date.getDay() === 0
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

export function generate14Days(): Date[] {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Array.from({ length: 15 }, (_, i) => addDays(today, i))
}
