/**
 * Efteling seasonal events and special programming periods.
 */

export interface EftelingEvent {
  name: string
  description: string
  start: string // YYYY-MM-DD
  end: string   // YYYY-MM-DD
}

export const EFTELING_EVENTS: EftelingEvent[] = [
  {
    name: 'Winter Efteling',
    description: 'Betoverende wintersfeer met lichtjes, sneeuwscènes en het unieke winterspektakel',
    start: '2024-11-22',
    end: '2025-01-12',
  },
  {
    name: 'Lente in de Efteling',
    description: 'Het park bloeit op met speciale lenteactiviteiten en nieuwe attracties',
    start: '2025-03-29',
    end: '2025-05-18',
  },
  {
    name: 'Zomerfestival',
    description: 'Extra shows, verlengde openingstijden en zomerse festiviteiten',
    start: '2025-06-21',
    end: '2025-08-31',
  },
  {
    name: 'Halloween in de Efteling',
    description: 'Spookachtige decoraties, griezelshows en een magische herfstsfeer',
    start: '2025-10-04',
    end: '2025-11-02',
  },
  {
    name: 'Winter Efteling',
    description: 'Betoverende wintersfeer met lichtjes, sneeuwscènes en het unieke winterspektakel',
    start: '2025-11-21',
    end: '2026-01-11',
  },
  {
    name: 'Lente in de Efteling',
    description: 'Het park bloeit op met speciale lenteactiviteiten',
    start: '2026-03-28',
    end: '2026-05-17',
  },
  {
    name: 'Zomerfestival',
    description: 'Extra shows, verlengde openingstijden en zomerse festiviteiten',
    start: '2026-06-20',
    end: '2026-08-30',
  },
]

export function getActiveEvents(dateStr: string): EftelingEvent[] {
  return EFTELING_EVENTS.filter(e => dateStr >= e.start && dateStr <= e.end)
}
