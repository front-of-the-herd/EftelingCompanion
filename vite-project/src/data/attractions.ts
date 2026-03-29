/**
 * Major Efteling attractions used for availability forecasting.
 */

export interface Attraction {
  id: string
  name: string
  type: 'thrill' | 'family' | 'dark_ride' | 'water' | 'fairytale'
  throughput: 'high' | 'medium' | 'low'
  description: string
}

export const ATTRACTIONS: Attraction[] = [
  { id: 'baron1898', name: 'Baron 1898', type: 'thrill', throughput: 'medium', description: 'Duikvlucht achtbaan' },
  { id: 'joris_draak', name: 'Joris en de Draak', type: 'thrill', throughput: 'medium', description: 'Racing houten achtbaan' },
  { id: 'symbolica', name: 'Symbolica', type: 'dark_ride', throughput: 'high', description: 'Palace of Fantasy donkerrit' },
  { id: 'vogel_rok', name: 'Vogel Rok', type: 'thrill', throughput: 'high', description: 'Indoor achtbaan in het donker' },
  { id: 'fata_morgana', name: 'Fata Morgana', type: 'dark_ride', throughput: 'high', description: 'Boottocht door Orient' },
  { id: 'piraña', name: 'Piraña', type: 'water', throughput: 'medium', description: 'Wildwaterbaan' },
  { id: 'python', name: 'Python', type: 'thrill', throughput: 'medium', description: 'Klassieke looping achtbaan' },
  { id: 'de_vliegende_hollander', name: 'De Vliegende Hollander', type: 'water', throughput: 'medium', description: 'Spectaculaire boottocht' },
  { id: 'stoomtrein', name: 'Stoomtrein', type: 'family', throughput: 'high', description: 'Rondrit door het park' },
  { id: 'droomvlucht', name: 'Droomvlucht', type: 'dark_ride', throughput: 'high', description: 'Magische vlucht door sprookjesland' },
  { id: 'aquanura', name: 'Aquanura', type: 'family', throughput: 'high', description: 'Watershow Gondoletta meer' },
  { id: 'sprookjesbos', name: 'Sprookjesbos', type: 'fairytale', throughput: 'high', description: 'Betoverd wandelbos met sprookjes' },
  { id: 'carnaval_festival', name: 'Carnaval Festival', type: 'dark_ride', throughput: 'high', description: 'Vrolijk boottochten door de wereld' },
  { id: 'gondoletta', name: 'Gondoletta', type: 'family', throughput: 'medium', description: 'Rustgevende boottocht' },
  { id: 'raveleijn', name: 'Raveleijn', type: 'family', throughput: 'high', description: 'Riddershow in het arena-theater' },
  { id: 'kinderspoor', name: 'Kinderspoor', type: 'family', throughput: 'medium', description: 'Treintje voor kleine kinderen' },
  { id: 'bob', name: 'Bob', type: 'thrill', throughput: 'medium', description: 'Bob-baan door de bergen' },
  { id: 'diorama', name: 'Diorama', type: 'fairytale', throughput: 'high', description: 'Miniatuurlandschappen van sprookjes' },
]

// Attractions that realistically go into maintenance (closed for season or upkeep)
export const SEASONAL_CLOSURES: { id: string; name: string; reason: string; monthsOpen: number[] }[] = [
  { id: 'piraña', name: 'Piraña', reason: 'Jaarlijks winteronderhoud — heropening in het voorjaar', monthsOpen: [4, 5, 6, 7, 8, 9, 10] },
  { id: 'de_vliegende_hollander', name: 'De Vliegende Hollander', reason: 'Waterinspectie en onderhoud', monthsOpen: [3, 4, 5, 6, 7, 8, 9, 10, 11] },
  { id: 'gondoletta', name: 'Gondoletta', reason: 'Seizoensluiting — niet beschikbaar in de winter', monthsOpen: [4, 5, 6, 7, 8, 9, 10] },
  { id: 'aquanura', name: 'Aquanura', reason: 'Watershow seizoensluiting', monthsOpen: [4, 5, 6, 7, 8, 9, 10] },
]

export function getSeasonalClosures(month: number): string[] {
  return SEASONAL_CLOSURES
    .filter(a => !a.monthsOpen.includes(month))
    .map(a => a.name)
}
