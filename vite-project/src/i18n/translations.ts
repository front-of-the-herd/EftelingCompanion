export type Lang = 'en' | 'nl'

export const translations = {
  en: {
    // Header
    appTitle: 'Efteling Magical Companion',
    appSubtitle: 'Your Magic Mirror into the Future',
    liveUpdates: 'Live updates',

    // Date selector
    today: 'Today',
    tomorrow: 'Tomorrow',
    crowdLegendLabel: 'Crowd:',
    daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    daysLong: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],

    // Crowd
    crowdCardTitle: 'Crowd Forecast',
    crowdReasonsLabel: 'Reasons for this forecast:',
    crowdLevelLabels: {
      Low: 'Quiet',
      Moderate: 'Average',
      High: 'Busy',
      'Very High': 'Very busy',
    },
    crowdEmojis: {
      Low: '😌',
      Moderate: '🙂',
      High: '😅',
      'Very High': '😰',
    },

    // Weather
    weatherCardTitle: 'Weather in Kaatsheuvel',
    parkImpactLabel: 'Park impact',
    conditionLabels: {
      Sunny: 'Sunny',
      'Partly Cloudy': 'Partly Cloudy',
      Cloudy: 'Cloudy',
      Rainy: 'Rainy',
      Stormy: 'Stormy',
      Snowy: 'Snowy',
    },

    // Attractions
    attractionCardTitle: 'Attraction Status',
    allClearText: 'All major attractions are running today',
    seasonalClosuresTitle: 'Seasonal Closures',
    plannedMaintenanceTitle: 'Planned Maintenance',
    closedBadge: 'Closed',
    maintenanceBadge: 'Maintenance',

    // Travel
    travelCardTitle: 'Travel & Logistics',
    localTrafficTitle: 'Local Traffic',
    gatewaysTitle: 'International Gateways',
    trainsTitle: 'Train Services',
    toPark: 'to park',
    trafficLevelLabels: {
      Clear: 'Clear',
      Light: 'Light',
      Moderate: 'Moderate',
      Heavy: 'Heavy',
    },
    trainStatusLabels: {
      Normal: 'Normal',
      Limited: 'Limited',
      Disrupted: 'Disrupted',
    },

    // Tips
    tipsCardTitle: 'Magical Tips for This Day',

    // Dashboard
    todayPrefix: '✦ Today — ',
    infoUpdatedNote: 'Information is updated throughout the day',

    // Footer
    footer: '✦ Efteling Magical Companion — a magical guide for your perfect park day ✦',
  },

  nl: {
    // Header
    appTitle: 'Efteling Magical Companion',
    appSubtitle: 'Jouw magische spiegel in de toekomst',
    liveUpdates: 'Live updates',

    // Date selector
    today: 'Vandaag',
    tomorrow: 'Morgen',
    crowdLegendLabel: 'Drukte:',
    daysShort: ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'],
    daysLong: ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'],
    monthsShort: ['Jan', 'Feb', 'Mrt', 'Apr', 'Mei', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec'],

    // Crowd
    crowdCardTitle: 'Drukte Voorspelling',
    crowdReasonsLabel: 'Redenen voor deze voorspelling:',
    crowdLevelLabels: {
      Low: 'Rustig',
      Moderate: 'Gemiddeld',
      High: 'Druk',
      'Very High': 'Zeer druk',
    },
    crowdEmojis: {
      Low: '😌',
      Moderate: '🙂',
      High: '😅',
      'Very High': '😰',
    },

    // Weather
    weatherCardTitle: 'Weer in Kaatsheuvel',
    parkImpactLabel: 'Parkinvloed',
    conditionLabels: {
      Sunny: 'Zonnig',
      'Partly Cloudy': 'Half bewolkt',
      Cloudy: 'Bewolkt',
      Rainy: 'Regenachtig',
      Stormy: 'Stormachtig',
      Snowy: 'Sneeuw',
    },

    // Attractions
    attractionCardTitle: 'Attractie Status',
    allClearText: 'Alle grote attracties rijden vandaag',
    seasonalClosuresTitle: 'Seizoenssluitingen',
    plannedMaintenanceTitle: 'Gepland Onderhoud',
    closedBadge: 'Gesloten',
    maintenanceBadge: 'Onderhoud',

    // Travel
    travelCardTitle: 'Reizen & Logistiek',
    localTrafficTitle: 'Lokaal Verkeer',
    gatewaysTitle: 'Internationale Verbindingen',
    trainsTitle: 'Treinverbindingen',
    toPark: 'naar park',
    trafficLevelLabels: {
      Clear: 'Vrij',
      Light: 'Licht',
      Moderate: 'Matig',
      Heavy: 'Druk',
    },
    trainStatusLabels: {
      Normal: 'Normaal',
      Limited: 'Beperkt',
      Disrupted: 'Verstoord',
    },

    // Tips
    tipsCardTitle: 'Magische Tips voor Deze Dag',

    // Dashboard
    todayPrefix: '✦ Vandaag — ',
    infoUpdatedNote: 'Informatie wordt gedurende de dag bijgewerkt',

    // Footer
    footer: '✦ Efteling Magical Companion — een magische gids voor jouw perfecte parkdag ✦',
  },
}

export type Translations = typeof translations.en
