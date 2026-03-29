/**
 * Dutch school holiday periods and public holidays for 2025–2026.
 * Dates are for the southern Netherlands region (relevant for Efteling in North Brabant).
 */

export interface HolidayPeriod {
  name: string
  start: string // YYYY-MM-DD
  end: string   // YYYY-MM-DD
  type: 'school' | 'public'
}

export const DUTCH_HOLIDAYS: HolidayPeriod[] = [
  // 2025 Public holidays
  { name: 'Koningsdag', start: '2025-04-26', end: '2025-04-26', type: 'public' },
  { name: 'Bevrijdingsdag', start: '2025-05-05', end: '2025-05-05', type: 'public' },
  { name: 'Hemelvaartsdag', start: '2025-05-29', end: '2025-05-29', type: 'public' },
  { name: 'Pinksteren', start: '2025-06-08', end: '2025-06-09', type: 'public' },
  { name: 'Kerstmis', start: '2025-12-25', end: '2025-12-26', type: 'public' },
  { name: 'Nieuwjaarsdag', start: '2025-01-01', end: '2025-01-01', type: 'public' },

  // 2026 Public holidays
  { name: 'Nieuwjaarsdag', start: '2026-01-01', end: '2026-01-01', type: 'public' },
  { name: 'Goede Vrijdag', start: '2026-04-03', end: '2026-04-03', type: 'public' },
  { name: 'Pasen', start: '2026-04-05', end: '2026-04-06', type: 'public' },
  { name: 'Koningsdag', start: '2026-04-27', end: '2026-04-27', type: 'public' },
  { name: 'Bevrijdingsdag', start: '2026-05-05', end: '2026-05-05', type: 'public' },
  { name: 'Hemelvaartsdag', start: '2026-05-14', end: '2026-05-14', type: 'public' },
  { name: 'Pinksteren', start: '2026-05-24', end: '2026-05-25', type: 'public' },
  { name: 'Kerstmis', start: '2026-12-25', end: '2026-12-26', type: 'public' },

  // 2025 School holidays (Zuid-Nederland)
  { name: 'Krokusvakantie', start: '2025-02-22', end: '2025-03-02', type: 'school' },
  { name: 'Paasvakantie', start: '2025-04-12', end: '2025-04-27', type: 'school' },
  { name: 'Meivakantie', start: '2025-04-26', end: '2025-05-04', type: 'school' },
  { name: 'Zomervakantie', start: '2025-07-05', end: '2025-08-17', type: 'school' },
  { name: 'Herfstvakantie', start: '2025-10-18', end: '2025-10-26', type: 'school' },
  { name: 'Kerstvakantie', start: '2025-12-20', end: '2026-01-04', type: 'school' },

  // 2026 School holidays (Zuid-Nederland)
  { name: 'Krokusvakantie', start: '2026-02-21', end: '2026-03-01', type: 'school' },
  { name: 'Paasvakantie', start: '2026-04-04', end: '2026-04-19', type: 'school' },
  { name: 'Meivakantie', start: '2026-04-25', end: '2026-05-10', type: 'school' },
  { name: 'Zomervakantie', start: '2026-07-11', end: '2026-08-23', type: 'school' },
]

export function getActiveHolidays(dateStr: string): HolidayPeriod[] {
  return DUTCH_HOLIDAYS.filter(h => dateStr >= h.start && dateStr <= h.end)
}
