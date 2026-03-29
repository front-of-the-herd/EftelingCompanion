import type {
  DayForecast, CrowdData, CrowdLevel, WeatherData, WeatherCondition,
  AttractionData, TravelData, MagicalTip, Gateway, TrainRoute, TrafficLevel,
} from '../types/index.ts'
import { createSeededRandom, dateSeed, randInt, randPick } from '../utils/seedRandom.ts'
import { toDateString, isWeekend, isSunday } from '../utils/dateUtils.ts'
import { getActiveHolidays } from './dutchHolidays.ts'
import { getActiveEvents } from './eftelingEvents.ts'
import { ATTRACTIONS, getSeasonalClosures } from './attractions.ts'

// ─── Crowd ─────────────────────────────────────────────────────────────────

function buildCrowdData(date: Date, rng: () => number): CrowdData {
  const dateStr = toDateString(date)
  const holidays = getActiveHolidays(dateStr)
  const events = getActiveEvents(dateStr)
  const month = date.getMonth() + 1

  let score = 3 + randInt(rng, 0, 2) // base 3–5

  const reasons: string[] = []

  if (isSunday(date)) {
    score += 3
    reasons.push('Zondag — traditioneel drukste dag van de week')
  } else if (isWeekend(date)) {
    score += 2
    reasons.push('Zaterdag — populaire gezinsuitstapdag')
  }

  const schoolHols = holidays.filter(h => h.type === 'school')
  const pubHols = holidays.filter(h => h.type === 'public')

  if (schoolHols.length > 0) {
    score += 4
    reasons.push(`Schoolvakantie: ${schoolHols[0].name}`)
  }
  if (pubHols.length > 0) {
    score += 2
    reasons.push(`Feestdag: ${pubHols[0].name}`)
  }
  if (events.length > 0) {
    score += 2
    reasons.push(`Speciale periode: ${events[0].name}`)
  }

  // Low-season boost (deep winter/early spring with no holidays)
  if ([1, 2, 3, 11].includes(month) && schoolHols.length === 0 && pubHols.length === 0) {
    score -= 2
    reasons.push('Rustig laagseizoen — ideaal voor korte wachttijden')
  }

  // Summer high-season
  if ([7, 8].includes(month)) {
    score += 2
    if (!reasons.some(r => r.includes('vakantie'))) reasons.push('Zomervakantieseizoen — park op volle toeren')
  }

  score = Math.max(1, Math.min(10, score))

  const level: CrowdLevel =
    score <= 3 ? 'Low' :
    score <= 5 ? 'Moderate' :
    score <= 7 ? 'High' : 'Very High'

  if (reasons.length === 0) {
    reasons.push('Gewone doordeweekse dag — aangenaam druk')
  }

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

const CONDITION_ICONS: Record<WeatherCondition, string> = {
  'Sunny': '☀️',
  'Partly Cloudy': '⛅',
  'Cloudy': '☁️',
  'Rainy': '🌧️',
  'Stormy': '⛈️',
  'Snowy': '🌨️',
}

const CONDITION_DESCRIPTIONS: Record<WeatherCondition, string[]> = {
  'Sunny': ['Stralend zonnige dag — perfect parkweer!', 'Prachtige blauwe luchten boven Kaatsheuvel', 'Volop zon — zonnebrand niet vergeten!'],
  'Partly Cloudy': ['Afwisselend bewolkt met zonnige perioden', 'Aangename mix van zon en wolken', 'Zachte bewolking, aangenaam temperatuur'],
  'Cloudy': ['Overwegend bewolkt maar droog', 'Grijze lucht maar geen regen verwacht', 'Bewolkt met kans op opklaringen'],
  'Rainy': ['Regenachtige dag — neem een regenjas mee!', 'Buien verwacht — waterbestendig schoeisel aangeraden', 'Regenbuien gedurende de dag'],
  'Stormy': ['Onweer mogelijk — check parkberichten', 'Stormachtig weer — buiten attracties mogelijk dicht', 'Heftige buien en wind verwacht'],
  'Snowy': ['Sneeuw verwacht — sprookjesachtige wintersfeer!', 'Sneeuwkans — magische winterbeleving', 'Kouder met mogelijk sneeuwbuien'],
}

const PARK_IMPACT: Record<WeatherCondition, string[]> = {
  'Sunny': [
    'Perfecte dag voor buiten attracties. Wachtrijen bij populaire achtbanen zijn langer in de zon.',
    'Ideaal om de Sprookjesbos te verkennen. Gebruik zonnescherm bij lang wachten.',
  ],
  'Partly Cloudy': [
    'Comfortabele omstandigheden voor een volledige parkdag.',
    'Aangename temperatuur maakt lang wandelen prettig. Goed moment voor outdoor shows.',
  ],
  'Cloudy': [
    'Bewolking houdt de temperatuur aangenaam. Minder kans op rijen bij water attracties.',
    'Indoor attracties zoals Symbolica extra populair. Goede dag voor buiten verkenning.',
  ],
  'Rainy': [
    'Regen leidt tot kortere wachttijden bij outdoor attracties — verborgen voordeel!',
    'Prioriteer overdekte attracties: Symbolica, Fata Morgana, Carnaval Festival.',
  ],
  'Stormy': [
    'Buiten attracties kunnen tijdelijk sluiten bij bliksem. Houd parkapp in de gaten.',
    'Onweer kan voor vertraging zorgen. Plan flexibel en begin met indoor belevenissen.',
  ],
  'Snowy': [
    'Magische wintersfeer maar let op gladde paden. Sommige buiten attracties gesloten.',
    'Ideaal voor Winter Efteling sfeer — warm kleding noodzakelijk.',
  ],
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

function buildWeatherData(date: Date, rng: () => number): WeatherData {
  const month = date.getMonth() + 1
  const config = WEATHER_BY_MONTH[month] ?? WEATHER_BY_MONTH[6]

  const tempMin = randInt(rng, config.minRange[0], config.minRange[1])
  const tempMax = randInt(rng, config.maxRange[0], config.maxRange[1])
  const condition = pickWeighted(rng, config.conditions) as WeatherCondition

  const description = randPick(rng, CONDITION_DESCRIPTIONS[condition])
  const parkImpact = randPick(rng, PARK_IMPACT[condition])

  return { tempMin, tempMax, condition, description, parkImpact }
}

export { CONDITION_ICONS }

// ─── Attractions ────────────────────────────────────────────────────────────

const MAINTENANCE_POOL: { name: string; reason: string }[] = [
  { name: 'Python', reason: 'Jaarlijkse veligheidsinspectie en technisch onderhoud' },
  { name: 'Baron 1898', reason: 'Preventief onderhoud aan liftmechanisme' },
  { name: 'Joris en de Draak', reason: 'Bandenvervanging en spoorinspectie' },
  { name: 'Bob', reason: 'Regelmatig onderhoud aan de baan en wagentjes' },
  { name: 'Vogel Rok', reason: 'Software-update en elektrisch onderhoud' },
  { name: 'Raveleijn', reason: 'Onderhoud aan podiumapparatuur en rekwisieten' },
  { name: 'Kinderspoor', reason: 'Technische inspectie locomotief' },
  { name: 'Stoomtrein', reason: 'Ketelonderhoud stoomlocomotief' },
  { name: 'Diorama', reason: 'Restauratie en bijwerken miniatuurscènes' },
]

function buildAttractionData(date: Date, rng: () => number): AttractionData {
  const month = date.getMonth() + 1
  const currentClosures = getSeasonalClosures(month)

  // 0–2 planned maintenance items, seeded per date
  const numMaint = randInt(rng, 0, 2)
  const pool = [...MAINTENANCE_POOL]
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

const TRAFFIC_DESCRIPTIONS: Record<string, string[]> = {
  Clear: ['Vlotte doorstroming op de A58 en N261 naar het park', 'Weinig verkeer in de omgeving van Kaatsheuvel'],
  Light: ['Licht verkeer, reken op 5–10 minuten extra reistijd', 'Kleine vertraging op de N261, normaal verkeer op de A58'],
  Moderate: ['Matig verkeer op de A58 richting Tilburg — reken op 15–20 minuten extra', 'Drukte op de toegangswegen, P1 heeft mogelijk langere wachttijden'],
  Heavy: ['Forse vertraging op de A58 en rondweg Kaatsheuvel — vertrek vroeg of neem de trein', 'Druk verkeer rondom het park — parkeerservice P2 aanbevolen'],
}

const GATEWAY_STATUS_GOOD = ['Normaal', 'Op schema', 'Geen verstoringen']
const GATEWAY_STATUS_BAD = ['Vertraging verwacht', 'Beperkte capaciteit', 'Controleer reisadvies']

function buildTravelData(crowd: CrowdData, rng: () => number): TravelData {
  // Traffic correlates with crowd level
  const trafficOptions: TrafficLevel[] =
    crowd.level === 'Very High' ? ['Heavy', 'Moderate', 'Moderate'] :
    crowd.level === 'High' ? ['Moderate', 'Moderate', 'Light'] :
    crowd.level === 'Moderate' ? ['Light', 'Light', 'Clear'] :
    ['Clear', 'Clear', 'Light']

  const trafficLevel = randPick(rng, trafficOptions)
  const trafficDesc = randPick(rng, TRAFFIC_DESCRIPTIONS[trafficLevel])

  const gateways: Gateway[] = [
    {
      name: 'Amsterdam Schiphol',
      type: 'airport',
      status: rng() > 0.15 ? randPick(rng, GATEWAY_STATUS_GOOD) : randPick(rng, GATEWAY_STATUS_BAD),
      travelTime: `${randInt(rng, 85, 105)} min`,
      statusOk: true,
    },
    {
      name: 'Eindhoven Airport',
      type: 'airport',
      status: rng() > 0.1 ? randPick(rng, GATEWAY_STATUS_GOOD) : randPick(rng, GATEWAY_STATUS_BAD),
      travelTime: `${randInt(rng, 35, 50)} min`,
      statusOk: true,
    },
    {
      name: 'Rotterdam Haven',
      type: 'ferry',
      status: rng() > 0.1 ? randPick(rng, GATEWAY_STATUS_GOOD) : randPick(rng, GATEWAY_STATUS_BAD),
      travelTime: `${randInt(rng, 60, 75)} min`,
      statusOk: true,
    },
    {
      name: 'Hook of Holland',
      type: 'ferry',
      status: rng() > 0.1 ? randPick(rng, GATEWAY_STATUS_GOOD) : randPick(rng, GATEWAY_STATUS_BAD),
      travelTime: `${randInt(rng, 70, 90)} min`,
      statusOk: true,
    },
  ]

  // Fix statusOk after status is assigned
  gateways.forEach(g => {
    g.statusOk = !GATEWAY_STATUS_BAD.includes(g.status)
  })

  const trainStatuses: TrainRoute[] = [
    {
      route: "'s-Hertogenbosch → Tilburg",
      status: rng() > 0.12 ? 'Normal' : (rng() > 0.5 ? 'Disrupted' : 'Limited'),
      note: '',
    },
    {
      route: 'Tilburg → Kaatsheuvel (Bus 141)',
      status: rng() > 0.08 ? 'Normal' : (rng() > 0.5 ? 'Disrupted' : 'Limited'),
      note: '',
    },
  ]

  trainStatuses.forEach(t => {
    t.note = t.status === 'Normal'
      ? 'Dienstregeling rijdt volgens schema'
      : t.status === 'Limited'
        ? 'Beperkte dienst — controleer NS reisplanner'
        : 'Verstoring gemeld — vervangend vervoer mogelijk beschikbaar'
  })

  return {
    localTraffic: { level: trafficLevel, description: trafficDesc },
    gateways,
    trains: trainStatuses,
  }
}

// ─── Magical Tips ────────────────────────────────────────────────────────────

function buildTips(crowd: CrowdData, weather: WeatherData, attractions: AttractionData, rng: () => number): MagicalTip[] {
  const tips: MagicalTip[] = []

  // Tip 1: Based on crowd level
  if (crowd.level === 'Very High' || crowd.level === 'High') {
    const highCrowdTips: MagicalTip[] = [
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
    ]
    tips.push(randPick(rng, highCrowdTips))
  } else {
    const lowCrowdTips: MagicalTip[] = [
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
    ]
    tips.push(randPick(rng, lowCrowdTips))
  }

  // Tip 2: Based on weather
  if (weather.condition === 'Rainy' || weather.condition === 'Stormy') {
    tips.push({
      icon: '☂️',
      title: 'Regen = kortere wachtrijen',
      body: 'Pak een regenjas en profiteer: natte dagen betekenen dramatisch kortere wachttijden bij outdoor attracties. Baron 1898 in 5 minuten!',
    })
  } else if (weather.condition === 'Sunny' && weather.tempMax > 22) {
    tips.push({
      icon: '💦',
      title: 'Koel af bij de Piraña',
      body: `Met ${weather.tempMax}°C is een doorsplash bij de Piraña heerlijk verfrissend. Neem droge kleding mee in een rugzak.`,
    })
  } else if (weather.condition === 'Snowy') {
    tips.push({
      icon: '❄️',
      title: 'Wintermagie',
      body: 'Sneeuw maakt het Sprookjesbos ongelooflijk betoverend. Loop er vroeg doorheen voor de mooiste plaatjes en rustige paden.',
    })
  } else {
    tips.push({
      icon: '🧥',
      title: 'Kleed je in lagen',
      body: `Temperaturen tussen ${weather.tempMin}° en ${weather.tempMax}°C — een extra laag in de ochtend en avond houdt je comfortabel de hele dag.`,
    })
  }

  // Tip 3: Specific attraction or fairytale forest
  const hasMaintenace = attractions.plannedMaintenance.length > 0
  const closedNames = [...attractions.currentClosures, ...attractions.plannedMaintenance.map(m => m.name)]
  const openThrills = ATTRACTIONS.filter(a => a.type === 'thrill' && !closedNames.includes(a.name))

  if (hasMaintenace && openThrills.length > 0) {
    const alt = randPick(rng, openThrills)
    tips.push({
      icon: '🔄',
      title: `Alternatief: ${alt.name}`,
      body: `Sommige attracties zijn in onderhoud vandaag. ${alt.name} is een uitstekend alternatief en rijdt vandaag gewoon.`,
    })
  } else {
    const forestTips: MagicalTip[] = [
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
    ]
    tips.push(randPick(rng, forestTips))
  }

  return tips
}

// ─── Main generator ──────────────────────────────────────────────────────────

export function generateForecast(date: Date, isToday: boolean): DayForecast {
  const dateStr = toDateString(date)
  const seed = dateSeed(dateStr)
  const rng = createSeededRandom(seed)

  const crowd = buildCrowdData(date, rng)
  const weather = buildWeatherData(date, rng)
  const attractions = buildAttractionData(date, rng)
  const travel = buildTravelData(crowd, rng)
  const tips = buildTips(crowd, weather, attractions, rng)

  return { date, isToday, crowd, weather, attractions, travel, tips }
}
