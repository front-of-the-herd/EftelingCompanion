import type {
  DayForecast, CrowdData, CrowdLevel, WeatherData, WeatherCondition,
  AttractionData, TravelData, MagicalTip, Gateway, TrainRoute, TrafficLevel,
} from '../types/index.ts'
import { createSeededRandom, dateSeed, randInt, randPick } from '../utils/seedRandom.ts'
import { toDateString, isWeekend, isSunday } from '../utils/dateUtils.ts'
import { getActiveHolidays } from './dutchHolidays.ts'
import { getActiveEvents } from './eftelingEvents.ts'
import { ATTRACTIONS, getSeasonalClosures } from './attractions.ts'
import type { Lang } from '../i18n/translations.ts'

// ─── Crowd ─────────────────────────────────────────────────────────────────

const CROWD_REASONS: Record<string, Record<Lang, string>> = {
  sunday:        { en: 'Sunday — traditionally the busiest day of the week', nl: 'Zondag — traditioneel drukste dag van de week' },
  saturday:      { en: 'Saturday — popular family day out', nl: 'Zaterdag — populaire gezinsuitstapdag' },
  summer:        { en: 'Summer holiday season — park at full capacity', nl: 'Zomervakantieseizoen — park op volle toeren' },
  low_season:    { en: 'Low season — ideal for short queue times', nl: 'Rustig laagseizoen — ideaal voor korte wachttijden' },
  regular:       { en: 'Regular weekday — pleasantly busy', nl: 'Gewone doordeweekse dag — aangenaam druk' },
}

function buildCrowdData(date: Date, rng: () => number, lang: Lang): CrowdData {
  const dateStr = toDateString(date)
  const holidays = getActiveHolidays(dateStr)
  const events = getActiveEvents(dateStr)
  const month = date.getMonth() + 1

  let score = 3 + randInt(rng, 0, 2)
  const reasons: string[] = []

  if (isSunday(date)) {
    score += 3
    reasons.push(CROWD_REASONS.sunday[lang])
  } else if (isWeekend(date)) {
    score += 2
    reasons.push(CROWD_REASONS.saturday[lang])
  }

  const schoolHols = holidays.filter(h => h.type === 'school')
  const pubHols = holidays.filter(h => h.type === 'public')

  if (schoolHols.length > 0) {
    score += 4
    reasons.push(lang === 'en'
      ? `School holiday: ${schoolHols[0].name[lang]}`
      : `Schoolvakantie: ${schoolHols[0].name[lang]}`)
  }
  if (pubHols.length > 0) {
    score += 2
    reasons.push(lang === 'en'
      ? `Public holiday: ${pubHols[0].name[lang]}`
      : `Feestdag: ${pubHols[0].name[lang]}`)
  }
  if (events.length > 0) {
    score += 2
    reasons.push(lang === 'en'
      ? `Special period: ${events[0].name[lang]}`
      : `Speciale periode: ${events[0].name[lang]}`)
  }

  if ([1, 2, 3, 11].includes(month) && schoolHols.length === 0 && pubHols.length === 0) {
    score -= 2
    reasons.push(CROWD_REASONS.low_season[lang])
  }

  if ([7, 8].includes(month)) {
    score += 2
    if (!reasons.some(r => r.toLowerCase().includes('holiday') || r.toLowerCase().includes('vakantie'))) {
      reasons.push(CROWD_REASONS.summer[lang])
    }
  }

  score = Math.max(1, Math.min(10, score))

  const level: CrowdLevel =
    score <= 3 ? 'Low' :
    score <= 5 ? 'Moderate' :
    score <= 7 ? 'High' : 'Very High'

  if (reasons.length === 0) reasons.push(CROWD_REASONS.regular[lang])

  return { level, score, reasons }
}

// ─── Weather ────────────────────────────────────────────────────────────────

const WEATHER_BY_MONTH: Record<number, { minRange: [number, number]; maxRange: [number, number]; conditions: [WeatherCondition, number][] }> = {
  1:  { minRange: [0, 4],   maxRange: [5, 8],   conditions: [['Cloudy', 40], ['Rainy', 30], ['Partly Cloudy', 20], ['Snowy', 10]] },
  2:  { minRange: [0, 4],   maxRange: [5, 9],   conditions: [['Cloudy', 35], ['Rainy', 25], ['Partly Cloudy', 30], ['Snowy', 10]] },
  3:  { minRange: [2, 6],   maxRange: [9, 13],  conditions: [['Partly Cloudy', 40], ['Cloudy', 30], ['Rainy', 20], ['Sunny', 10]] },
  4:  { minRange: [4, 8],   maxRange: [12, 16], conditions: [['Partly Cloudy', 35], ['Sunny', 30], ['Cloudy', 25], ['Rainy', 10]] },
  5:  { minRange: [7, 11],  maxRange: [16, 20], conditions: [['Sunny', 35], ['Partly Cloudy', 35], ['Cloudy', 20], ['Rainy', 10]] },
  6:  { minRange: [11, 14], maxRange: [20, 24], conditions: [['Sunny', 40], ['Partly Cloudy', 35], ['Cloudy', 15], ['Rainy', 10]] },
  7:  { minRange: [13, 16], maxRange: [22, 27], conditions: [['Sunny', 45], ['Partly Cloudy', 35], ['Cloudy', 10], ['Rainy', 10]] },
  8:  { minRange: [13, 16], maxRange: [22, 26], conditions: [['Sunny', 40], ['Partly Cloudy', 35], ['Cloudy', 15], ['Rainy', 10]] },
  9:  { minRange: [9, 13],  maxRange: [17, 21], conditions: [['Partly Cloudy', 40], ['Sunny', 25], ['Cloudy', 25], ['Rainy', 10]] },
  10: { minRange: [6, 10],  maxRange: [12, 16], conditions: [['Cloudy', 35], ['Partly Cloudy', 30], ['Rainy', 25], ['Sunny', 10]] },
  11: { minRange: [2, 6],   maxRange: [7, 11],  conditions: [['Cloudy', 40], ['Rainy', 35], ['Partly Cloudy', 20], ['Snowy', 5]] },
  12: { minRange: [0, 4],   maxRange: [4, 8],   conditions: [['Cloudy', 40], ['Rainy', 30], ['Partly Cloudy', 20], ['Snowy', 10]] },
}

export const CONDITION_ICONS: Record<WeatherCondition, string> = {
  'Sunny': '☀️',
  'Partly Cloudy': '⛅',
  'Cloudy': '☁️',
  'Rainy': '🌧️',
  'Stormy': '⛈️',
  'Snowy': '🌨️',
}

const CONDITION_DESCRIPTIONS: Record<WeatherCondition, Record<Lang, string[]>> = {
  Sunny: {
    en: ['Brilliant sunny day — perfect park weather!', 'Beautiful blue skies over Kaatsheuvel', 'Wall-to-wall sunshine — bring sunscreen!'],
    nl: ['Stralend zonnige dag — perfect parkweer!', 'Prachtige blauwe luchten boven Kaatsheuvel', 'Volop zon — zonnebrand niet vergeten!'],
  },
  'Partly Cloudy': {
    en: ['Alternating cloud and sunny spells', 'Pleasant mix of sunshine and cloud', 'Light cloud cover, comfortable temperature'],
    nl: ['Afwisselend bewolkt met zonnige perioden', 'Aangename mix van zon en wolken', 'Zachte bewolking, aangenaam temperatuur'],
  },
  Cloudy: {
    en: ['Mostly overcast but dry', 'Grey skies but no rain expected', 'Cloudy with possible bright spells'],
    nl: ['Overwegend bewolkt maar droog', 'Grijze lucht maar geen regen verwacht', 'Bewolkt met kans op opklaringen'],
  },
  Rainy: {
    en: ['Rainy day — bring a waterproof jacket!', 'Showers expected — waterproof footwear recommended', 'Rain showers throughout the day'],
    nl: ['Regenachtige dag — neem een regenjas mee!', 'Buien verwacht — waterbestendig schoeisel aangeraden', 'Regenbuien gedurende de dag'],
  },
  Stormy: {
    en: ['Thunderstorms possible — check park alerts', 'Stormy weather — outdoor rides may close temporarily', 'Heavy showers and wind expected'],
    nl: ['Onweer mogelijk — check parkberichten', 'Stormachtig weer — buiten attracties mogelijk dicht', 'Heftige buien en wind verwacht'],
  },
  Snowy: {
    en: ['Snow expected — magical winter atmosphere!', 'Chance of snow — enchanting winter experience', 'Cold with possible snow showers'],
    nl: ['Sneeuw verwacht — sprookjesachtige wintersfeer!', 'Sneeuwkans — magische winterbeleving', 'Kouder met mogelijk sneeuwbuien'],
  },
}

const PARK_IMPACT: Record<WeatherCondition, Record<Lang, string[]>> = {
  Sunny: {
    en: [
      'Perfect day for outdoor rides. Queues at popular coasters grow longer in the sun — arrive early.',
      'Ideal for exploring the Fairytale Forest. Use sun protection when waiting in exposed queues.',
    ],
    nl: [
      'Perfecte dag voor buiten attracties. Wachtrijen bij populaire achtbanen zijn langer in de zon.',
      'Ideaal om de Sprookjesbos te verkennen. Gebruik zonnescherm bij lang wachten.',
    ],
  },
  'Partly Cloudy': {
    en: [
      'Comfortable conditions for a full park day.',
      'Pleasant temperature makes long walks enjoyable. Good day for outdoor shows.',
    ],
    nl: [
      'Comfortabele omstandigheden voor een volledige parkdag.',
      'Aangename temperatuur maakt lang wandelen prettig. Goed moment voor outdoor shows.',
    ],
  },
  Cloudy: {
    en: [
      'Cloud cover keeps temperatures comfortable. Fewer queues at water rides.',
      'Indoor rides like Symbolica extra popular. Good day for outdoor exploration too.',
    ],
    nl: [
      'Bewolking houdt de temperatuur aangenaam. Minder kans op rijen bij water attracties.',
      'Indoor attracties zoals Symbolica extra populair. Goede dag voor buiten verkenning.',
    ],
  },
  Rainy: {
    en: [
      'Rain means shorter queues at outdoor rides — a hidden advantage!',
      'Prioritise covered rides: Symbolica, Fata Morgana, Carnaval Festival.',
    ],
    nl: [
      'Regen leidt tot kortere wachttijden bij outdoor attracties — verborgen voordeel!',
      'Prioriteer overdekte attracties: Symbolica, Fata Morgana, Carnaval Festival.',
    ],
  },
  Stormy: {
    en: [
      'Outdoor rides may close temporarily during lightning. Keep the park app handy.',
      'Storms can cause delays. Plan flexibly and start with indoor experiences.',
    ],
    nl: [
      'Buiten attracties kunnen tijdelijk sluiten bij bliksem. Houd parkapp in de gaten.',
      'Onweer kan voor vertraging zorgen. Plan flexibel en begin met indoor belevenissen.',
    ],
  },
  Snowy: {
    en: [
      'Magical winter atmosphere but watch for icy paths. Some outdoor rides may be closed.',
      'Ideal for Winter Efteling ambiance — warm clothing is essential.',
    ],
    nl: [
      'Magische wintersfeer maar let op gladde paden. Sommige buiten attracties gesloten.',
      'Ideaal voor Winter Efteling sfeer — warm kleding noodzakelijk.',
    ],
  },
}

function pickWeighted(rng: () => number, options: [string, number][]): string {
  const total = options.reduce((sum, [, w]) => sum + w, 0)
  let r = rng() * total
  for (const [val, weight] of options) {
    r -= weight
    if (r <= 0) return val
  }
  return options[options.length - 1][0]
}

function buildWeatherData(date: Date, rng: () => number, lang: Lang): WeatherData {
  const month = date.getMonth() + 1
  const config = WEATHER_BY_MONTH[month] ?? WEATHER_BY_MONTH[6]

  const tempMin = randInt(rng, config.minRange[0], config.minRange[1])
  const tempMax = randInt(rng, config.maxRange[0], config.maxRange[1])
  const condition = pickWeighted(rng, config.conditions) as WeatherCondition

  const description = randPick(rng, CONDITION_DESCRIPTIONS[condition][lang])
  const parkImpact = randPick(rng, PARK_IMPACT[condition][lang])

  return { tempMin, tempMax, condition, description, parkImpact }
}

// ─── Attractions ────────────────────────────────────────────────────────────

const MAINTENANCE_POOL: Record<Lang, { name: string; reason: string }[]> = {
  en: [
    { name: 'Python', reason: 'Annual safety inspection and technical overhaul' },
    { name: 'Baron 1898', reason: 'Preventive maintenance on the lift mechanism' },
    { name: 'Joris en de Draak', reason: 'Tyre replacement and track inspection' },
    { name: 'Bob', reason: 'Routine track and car maintenance' },
    { name: 'Vogel Rok', reason: 'Software update and electrical maintenance' },
    { name: 'Raveleijn', reason: 'Stage equipment and props maintenance' },
    { name: 'Kinderspoor', reason: 'Technical locomotive inspection' },
    { name: 'Stoomtrein', reason: 'Steam boiler maintenance' },
    { name: 'Diorama', reason: 'Restoration and updating of miniature scenes' },
  ],
  nl: [
    { name: 'Python', reason: 'Jaarlijkse veligheidsinspectie en technisch onderhoud' },
    { name: 'Baron 1898', reason: 'Preventief onderhoud aan liftmechanisme' },
    { name: 'Joris en de Draak', reason: 'Bandenvervanging en spoorinspectie' },
    { name: 'Bob', reason: 'Regelmatig onderhoud aan de baan en wagentjes' },
    { name: 'Vogel Rok', reason: 'Software-update en elektrisch onderhoud' },
    { name: 'Raveleijn', reason: 'Onderhoud aan podiumapparatuur en rekwisieten' },
    { name: 'Kinderspoor', reason: 'Technische inspectie locomotief' },
    { name: 'Stoomtrein', reason: 'Ketelonderhoud stoomlocomotief' },
    { name: 'Diorama', reason: 'Restauratie en bijwerken miniatuurscènes' },
  ],
}

function buildAttractionData(date: Date, rng: () => number, lang: Lang): AttractionData {
  const month = date.getMonth() + 1
  const currentClosures = getSeasonalClosures(month)

  const numMaint = randInt(rng, 0, 2)
  const pool = [...MAINTENANCE_POOL[lang]]
  const plannedMaintenance: { name: string; reason: string }[] = []

  for (let i = 0; i < numMaint; i++) {
    if (pool.length === 0) break
    const idx = Math.floor(rng() * pool.length)
    plannedMaintenance.push(pool[idx])
    pool.splice(idx, 1)
  }

  return { currentClosures, plannedMaintenance }
}

// ─── Travel ─────────────────────────────────────────────────────────────────

const TRAFFIC_DESCRIPTIONS: Record<TrafficLevel, Record<Lang, string[]>> = {
  Clear: {
    en: ['Smooth flow on the A58 and N261 to the park', 'Light traffic around Kaatsheuvel'],
    nl: ['Vlotte doorstroming op de A58 en N261 naar het park', 'Weinig verkeer in de omgeving van Kaatsheuvel'],
  },
  Light: {
    en: ['Light traffic — allow 5–10 extra minutes', 'Minor delay on the N261, normal flow on the A58'],
    nl: ['Licht verkeer, reken op 5–10 minuten extra reistijd', 'Kleine vertraging op de N261, normaal verkeer op de A58'],
  },
  Moderate: {
    en: ['Moderate traffic on the A58 toward Tilburg — allow 15–20 extra minutes', 'Congestion on approach roads, P1 car park may have longer waits'],
    nl: ['Matig verkeer op de A58 richting Tilburg — reken op 15–20 minuten extra', 'Drukte op de toegangswegen, P1 heeft mogelijk langere wachttijden'],
  },
  Heavy: {
    en: ['Significant delays on the A58 and Kaatsheuvel ring road — leave early or take the train', 'Heavy traffic around the park — P2 overflow parking recommended'],
    nl: ['Forse vertraging op de A58 en rondweg Kaatsheuvel — vertrek vroeg of neem de trein', 'Druk verkeer rondom het park — parkeerservice P2 aanbevolen'],
  },
}

const GATEWAY_STATUS: Record<Lang, { good: string[]; bad: string[] }> = {
  en: {
    good: ['Normal', 'On schedule', 'No disruptions'],
    bad: ['Delay expected', 'Limited capacity', 'Check travel advisory'],
  },
  nl: {
    good: ['Normaal', 'Op schema', 'Geen verstoringen'],
    bad: ['Vertraging verwacht', 'Beperkte capaciteit', 'Controleer reisadvies'],
  },
}

const TRAIN_NOTES: Record<Lang, Record<string, string>> = {
  en: {
    Normal: 'Running to schedule',
    Limited: 'Limited service — check NS journey planner',
    Disrupted: 'Disruption reported — replacement transport may be available',
  },
  nl: {
    Normal: 'Dienstregeling rijdt volgens schema',
    Limited: 'Beperkte dienst — controleer NS reisplanner',
    Disrupted: 'Verstoring gemeld — vervangend vervoer mogelijk beschikbaar',
  },
}

const TRAIN_ROUTES: Record<Lang, [string, string]> = {
  en: ["'s-Hertogenbosch → Tilburg", 'Tilburg → Kaatsheuvel (Bus 141)'],
  nl: ["'s-Hertogenbosch → Tilburg", 'Tilburg → Kaatsheuvel (Bus 141)'],
}

function buildTravelData(crowd: CrowdData, rng: () => number, lang: Lang): TravelData {
  const trafficOptions: TrafficLevel[] =
    crowd.level === 'Very High' ? ['Heavy', 'Moderate', 'Moderate'] :
    crowd.level === 'High' ? ['Moderate', 'Moderate', 'Light'] :
    crowd.level === 'Moderate' ? ['Light', 'Light', 'Clear'] :
    ['Clear', 'Clear', 'Light']

  const trafficLevel = randPick(rng, trafficOptions)
  const trafficDesc = randPick(rng, TRAFFIC_DESCRIPTIONS[trafficLevel][lang])
  const gStatus = GATEWAY_STATUS[lang]

  const gateways: Gateway[] = [
    {
      name: 'Amsterdam Schiphol',
      type: 'airport',
      status: rng() > 0.15 ? randPick(rng, gStatus.good) : randPick(rng, gStatus.bad),
      travelTime: `${randInt(rng, 85, 105)} min`,
      statusOk: true,
    },
    {
      name: 'Eindhoven Airport',
      type: 'airport',
      status: rng() > 0.1 ? randPick(rng, gStatus.good) : randPick(rng, gStatus.bad),
      travelTime: `${randInt(rng, 35, 50)} min`,
      statusOk: true,
    },
    {
      name: 'Rotterdam Haven',
      type: 'ferry',
      status: rng() > 0.1 ? randPick(rng, gStatus.good) : randPick(rng, gStatus.bad),
      travelTime: `${randInt(rng, 60, 75)} min`,
      statusOk: true,
    },
    {
      name: 'Hook of Holland',
      type: 'ferry',
      status: rng() > 0.1 ? randPick(rng, gStatus.good) : randPick(rng, gStatus.bad),
      travelTime: `${randInt(rng, 70, 90)} min`,
      statusOk: true,
    },
  ]

  gateways.forEach(g => { g.statusOk = !gStatus.bad.includes(g.status) })

  const routes = TRAIN_ROUTES[lang]
  const trains: TrainRoute[] = routes.map(route => {
    const status = rng() > 0.1 ? 'Normal' : (rng() > 0.5 ? 'Disrupted' : 'Limited')
    return { route, status, note: TRAIN_NOTES[lang][status] }
  })

  return {
    localTraffic: { level: trafficLevel, description: trafficDesc },
    gateways,
    trains,
  }
}

// ─── Magical Tips ────────────────────────────────────────────────────────────

const TIPS_HIGH_CROWD: Record<Lang, MagicalTip[]> = {
  en: [
    {
      icon: '⚡',
      title: 'Head to the big rides first',
      body: 'On busy days, be at the gate when the park opens — walk straight to Symbolica or Joris en de Draak before queues build up.',
    },
    {
      icon: '🎠',
      title: 'Choose high-capacity rides',
      body: 'Droomvlucht, Fata Morgana and Carnaval Festival process crowds quickly. These are your best bets on a packed day.',
    },
    {
      icon: '🌙',
      title: 'Evening hours are golden',
      body: 'Many families leave after 17:00. Queue times at popular attractions drop dramatically in the final hours of the day.',
    },
  ],
  nl: [
    {
      icon: '⚡',
      title: 'Begin bij de grote attracties',
      body: 'Op drukke dagen open jij het park — loop direct naar Symbolica of Joris en de Draak voordat de wachtrijen oplopen.',
    },
    {
      icon: '🎠',
      title: 'Kies voor hoge capaciteit',
      body: 'Droomvlucht, Fata Morgana en Carnaval Festival verwerken veel bezoekers. Dit zijn je beste opties als het druk is.',
    },
    {
      icon: '🌙',
      title: 'Avond is goud waard',
      body: 'Veel families vertrekken na 17:00. Wachtrijen bij populaire attracties slinken dramatisch in de laatste uren.',
    },
  ],
}

const TIPS_LOW_CROWD: Record<Lang, MagicalTip[]> = {
  en: [
    {
      icon: '✨',
      title: 'Quiet day — make the most of it',
      body: 'With few visitors you can tick off all the attractions in one day. Start leisurely with the Fairytale Forest and work towards the thrill rides.',
    },
    {
      icon: '📸',
      title: 'Perfect day for photos',
      body: 'Fewer people means uncluttered photos with fairy-tale characters and rides. Take time to capture memories.',
    },
  ],
  nl: [
    {
      icon: '✨',
      title: 'Rustige dag — geniet ten volste',
      body: 'Met weinig bezoekers kun je alle attracties op één dag doen. Begin rustig met de Sprookjesbos en werk naar de achtbanen toe.',
    },
    {
      icon: '📸',
      title: 'Perfecte fotodag',
      body: 'Weinig mensen betekent onbezette foto\'s bij sprookjesfiguren en attracties. Neem de tijd voor herinneringen.',
    },
  ],
}

const TIP_RAIN: Record<Lang, MagicalTip> = {
  en: {
    icon: '☂️',
    title: 'Rain = shorter queues',
    body: 'Grab a raincoat and reap the rewards: wet days bring dramatically shorter waits at outdoor rides. Baron 1898 in 5 minutes!',
  },
  nl: {
    icon: '☂️',
    title: 'Regen = kortere wachtrijen',
    body: 'Pak een regenjas en profiteer: natte dagen betekenen dramatisch kortere wachttijden bij outdoor attracties. Baron 1898 in 5 minuten!',
  },
}

const TIP_SNOW: Record<Lang, MagicalTip> = {
  en: {
    icon: '❄️',
    title: 'Winter magic',
    body: 'Snow makes the Fairytale Forest incredibly enchanting. Walk through early for the most magical scenery and quietest paths.',
  },
  nl: {
    icon: '❄️',
    title: 'Wintermagie',
    body: 'Sneeuw maakt het Sprookjesbos ongelooflijk betoverend. Loop er vroeg doorheen voor de mooiste plaatjes en rustige paden.',
  },
}

const TIPS_FOREST: Record<Lang, MagicalTip[]> = {
  en: [
    {
      icon: '🌲',
      title: 'Visit the Fairytale Forest early',
      body: 'The first 30 minutes after opening the Forest is quiet and magical. Walk from Tom Thumb to Red Riding Hood for the full atmosphere.',
    },
    {
      icon: '🦢',
      title: 'Gondoletta for a peaceful break',
      body: 'The Gondoletta is perfect for a mid-day rest. Wonderful views over the lake and pleasantly cool.',
    },
    {
      icon: '🎭',
      title: 'Don\'t miss Raveleijn',
      body: 'The knights\' show Raveleijn only has a few performances per day. Check times at the entrance — it fills up fast!',
    },
  ],
  nl: [
    {
      icon: '🌲',
      title: 'Bezoek het Sprookjesbos vroeg',
      body: 'De eerste 30 minuten na opening is het Sprookjesbos rustig en magisch. Loop van Klein Duimpje naar Roodkapje voor de sfeer.',
    },
    {
      icon: '🦢',
      title: 'Gondoletta voor de rust',
      body: 'De Gondoletta is perfect voor een rustmoment midden op de dag. Geweldig uitzicht over het meer en aangenaam koel.',
    },
    {
      icon: '🎭',
      title: 'Mis Raveleijn niet',
      body: 'De riddershow Raveleijn heeft slechts enkele voorstellingen per dag. Check de tijden bij de ingang — vol is vol!',
    },
  ],
}

function buildTips(
  crowd: CrowdData,
  weather: WeatherData,
  attractions: AttractionData,
  rng: () => number,
  lang: Lang,
): MagicalTip[] {
  const tips: MagicalTip[] = []

  // Tip 1: crowd-based
  if (crowd.level === 'Very High' || crowd.level === 'High') {
    tips.push(randPick(rng, TIPS_HIGH_CROWD[lang]))
  } else {
    tips.push(randPick(rng, TIPS_LOW_CROWD[lang]))
  }

  // Tip 2: weather-based
  if (weather.condition === 'Rainy' || weather.condition === 'Stormy') {
    tips.push(TIP_RAIN[lang])
  } else if (weather.condition === 'Snowy') {
    tips.push(TIP_SNOW[lang])
  } else if (weather.condition === 'Sunny' && weather.tempMax > 22) {
    tips.push(lang === 'en'
      ? { icon: '💦', title: 'Cool off at Piraña', body: `With ${weather.tempMax}°C a splash on the Piraña is wonderfully refreshing. Pack dry clothes in your bag.` }
      : { icon: '💦', title: 'Koel af bij de Piraña', body: `Met ${weather.tempMax}°C is een doorsplash bij de Piraña heerlijk verfrissend. Neem droge kleding mee in een rugzak.` }
    )
  } else {
    tips.push(lang === 'en'
      ? { icon: '🧥', title: 'Dress in layers', body: `Temperatures between ${weather.tempMin}° and ${weather.tempMax}°C — an extra layer in the morning and evening keeps you comfortable all day.` }
      : { icon: '🧥', title: 'Kleed je in lagen', body: `Temperaturen tussen ${weather.tempMin}° en ${weather.tempMax}°C — een extra laag in de ochtend en avond houdt je comfortabel de hele dag.` }
    )
  }

  // Tip 3: attraction-based
  const closedNames = [...attractions.currentClosures, ...attractions.plannedMaintenance.map(m => m.name)]
  const openThrills = ATTRACTIONS.filter(a => a.type === 'thrill' && !closedNames.includes(a.name))

  if (attractions.plannedMaintenance.length > 0 && openThrills.length > 0) {
    const alt = randPick(rng, openThrills)
    tips.push(lang === 'en'
      ? { icon: '🔄', title: `Alternative: ${alt.name}`, body: `Some rides are under maintenance today. ${alt.name} is an excellent alternative and is running as normal.` }
      : { icon: '🔄', title: `Alternatief: ${alt.name}`, body: `Sommige attracties zijn in onderhoud vandaag. ${alt.name} is een uitstekend alternatief en rijdt vandaag gewoon.` }
    )
  } else {
    tips.push(randPick(rng, TIPS_FOREST[lang]))
  }

  return tips
}

// ─── Main generator ──────────────────────────────────────────────────────────

export function generateForecast(date: Date, isToday: boolean, lang: Lang): DayForecast {
  const dateStr = toDateString(date)
  const seed = dateSeed(dateStr)
  const rng = createSeededRandom(seed)

  const crowd = buildCrowdData(date, rng, lang)
  const weather = buildWeatherData(date, rng, lang)
  const attractions = buildAttractionData(date, rng, lang)
  const travel = buildTravelData(crowd, rng, lang)
  const tips = buildTips(crowd, weather, attractions, rng, lang)

  return { date, isToday, crowd, weather, attractions, travel, tips }
}
