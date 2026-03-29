import type { Lang } from '../i18n/translations.ts'

export interface HolidayPeriod {
  name: Record<Lang, string>
  start: string
  end: string
  type: 'school' | 'public'
}

export const DUTCH_HOLIDAYS: HolidayPeriod[] = [
  // 2025 Public holidays
  { name: { en: 'King\'s Day', nl: 'Koningsdag' }, start: '2025-04-26', end: '2025-04-26', type: 'public' },
  { name: { en: 'Liberation Day', nl: 'Bevrijdingsdag' }, start: '2025-05-05', end: '2025-05-05', type: 'public' },
  { name: { en: 'Ascension Day', nl: 'Hemelvaartsdag' }, start: '2025-05-29', end: '2025-05-29', type: 'public' },
  { name: { en: 'Whitsun', nl: 'Pinksteren' }, start: '2025-06-08', end: '2025-06-09', type: 'public' },
  { name: { en: 'Christmas', nl: 'Kerstmis' }, start: '2025-12-25', end: '2025-12-26', type: 'public' },
  { name: { en: "New Year's Day", nl: 'Nieuwjaarsdag' }, start: '2025-01-01', end: '2025-01-01', type: 'public' },

  // 2026 Public holidays
  { name: { en: "New Year's Day", nl: 'Nieuwjaarsdag' }, start: '2026-01-01', end: '2026-01-01', type: 'public' },
  { name: { en: 'Good Friday', nl: 'Goede Vrijdag' }, start: '2026-04-03', end: '2026-04-03', type: 'public' },
  { name: { en: 'Easter', nl: 'Pasen' }, start: '2026-04-05', end: '2026-04-06', type: 'public' },
  { name: { en: 'King\'s Day', nl: 'Koningsdag' }, start: '2026-04-27', end: '2026-04-27', type: 'public' },
  { name: { en: 'Liberation Day', nl: 'Bevrijdingsdag' }, start: '2026-05-05', end: '2026-05-05', type: 'public' },
  { name: { en: 'Ascension Day', nl: 'Hemelvaartsdag' }, start: '2026-05-14', end: '2026-05-14', type: 'public' },
  { name: { en: 'Whitsun', nl: 'Pinksteren' }, start: '2026-05-24', end: '2026-05-25', type: 'public' },
  { name: { en: 'Christmas', nl: 'Kerstmis' }, start: '2026-12-25', end: '2026-12-26', type: 'public' },

  // 2025 School holidays (Zuid-Nederland)
  { name: { en: 'Spring Half-Term', nl: 'Krokusvakantie' }, start: '2025-02-22', end: '2025-03-02', type: 'school' },
  { name: { en: 'Easter Holidays', nl: 'Paasvakantie' }, start: '2025-04-12', end: '2025-04-27', type: 'school' },
  { name: { en: 'May Holiday', nl: 'Meivakantie' }, start: '2025-04-26', end: '2025-05-04', type: 'school' },
  { name: { en: 'Summer Holidays', nl: 'Zomervakantie' }, start: '2025-07-05', end: '2025-08-17', type: 'school' },
  { name: { en: 'Autumn Half-Term', nl: 'Herfstvakantie' }, start: '2025-10-18', end: '2025-10-26', type: 'school' },
  { name: { en: 'Christmas Holidays', nl: 'Kerstvakantie' }, start: '2025-12-20', end: '2026-01-04', type: 'school' },

  // 2026 School holidays (Zuid-Nederland)
  { name: { en: 'Spring Half-Term', nl: 'Krokusvakantie' }, start: '2026-02-21', end: '2026-03-01', type: 'school' },
  { name: { en: 'Easter Holidays', nl: 'Paasvakantie' }, start: '2026-04-04', end: '2026-04-19', type: 'school' },
  { name: { en: 'May Holiday', nl: 'Meivakantie' }, start: '2026-04-25', end: '2026-05-10', type: 'school' },
  { name: { en: 'Summer Holidays', nl: 'Zomervakantie' }, start: '2026-07-11', end: '2026-08-23', type: 'school' },
]

export function getActiveHolidays(dateStr: string): HolidayPeriod[] {
  return DUTCH_HOLIDAYS.filter(h => dateStr >= h.start && dateStr <= h.end)
}
