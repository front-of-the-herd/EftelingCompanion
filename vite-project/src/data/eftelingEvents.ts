import type { Lang } from '../i18n/translations.ts'

export interface EftelingEvent {
  name: Record<Lang, string>
  description: Record<Lang, string>
  start: string
  end: string
}

export const EFTELING_EVENTS: EftelingEvent[] = [
  {
    name: { en: 'Winter Efteling', nl: 'Winter Efteling' },
    description: {
      en: 'Enchanting winter atmosphere with lights, snow scenes and unique winter spectacle',
      nl: 'Betoverende wintersfeer met lichtjes, sneeuwscènes en het unieke winterspektakel',
    },
    start: '2024-11-22',
    end: '2025-01-12',
  },
  {
    name: { en: 'Spring in the Efteling', nl: 'Lente in de Efteling' },
    description: {
      en: 'The park blooms with special spring activities and new attractions',
      nl: 'Het park bloeit op met speciale lenteactiviteiten en nieuwe attracties',
    },
    start: '2025-03-29',
    end: '2025-05-18',
  },
  {
    name: { en: 'Summer Festival', nl: 'Zomerfestival' },
    description: {
      en: 'Extra shows, extended opening hours and summer festivities',
      nl: 'Extra shows, verlengde openingstijden en zomerse festiviteiten',
    },
    start: '2025-06-21',
    end: '2025-08-31',
  },
  {
    name: { en: 'Halloween at the Efteling', nl: 'Halloween in de Efteling' },
    description: {
      en: 'Spooky decorations, fright shows and a magical autumn atmosphere',
      nl: 'Spookachtige decoraties, griezelshows en een magische herfstsfeer',
    },
    start: '2025-10-04',
    end: '2025-11-02',
  },
  {
    name: { en: 'Winter Efteling', nl: 'Winter Efteling' },
    description: {
      en: 'Enchanting winter atmosphere with lights, snow scenes and unique winter spectacle',
      nl: 'Betoverende wintersfeer met lichtjes, sneeuwscènes en het unieke winterspektakel',
    },
    start: '2025-11-21',
    end: '2026-01-11',
  },
  {
    name: { en: 'Spring in the Efteling', nl: 'Lente in de Efteling' },
    description: {
      en: 'The park blooms with special spring activities',
      nl: 'Het park bloeit op met speciale lenteactiviteiten',
    },
    start: '2026-03-28',
    end: '2026-05-17',
  },
  {
    name: { en: 'Summer Festival', nl: 'Zomerfestival' },
    description: {
      en: 'Extra shows, extended opening hours and summer festivities',
      nl: 'Extra shows, verlengde openingstijden en zomerse festiviteiten',
    },
    start: '2026-06-20',
    end: '2026-08-30',
  },
]

export function getActiveEvents(dateStr: string): EftelingEvent[] {
  return EFTELING_EVENTS.filter(e => dateStr >= e.start && dateStr <= e.end)
}
