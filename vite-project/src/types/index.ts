export type CrowdLevel = 'Low' | 'Moderate' | 'High' | 'Very High'
export type WeatherCondition = 'Sunny' | 'Partly Cloudy' | 'Cloudy' | 'Rainy' | 'Stormy' | 'Snowy'
export type TrafficLevel = 'Clear' | 'Light' | 'Moderate' | 'Heavy'
export type TrainStatus = 'Normal' | 'Disrupted' | 'Limited'
export type GatewayType = 'airport' | 'ferry'

export interface CrowdData {
  level: CrowdLevel
  score: number // 1–10
  reasons: string[]
}

export interface WeatherData {
  tempMin: number
  tempMax: number
  condition: WeatherCondition
  description: string
  parkImpact: string
}

export interface MaintenanceItem {
  name: string
  reason: string
}

export interface AttractionData {
  currentClosures: string[]
  plannedMaintenance: MaintenanceItem[]
}

export interface TrafficData {
  level: TrafficLevel
  description: string
}

export interface Gateway {
  name: string
  type: GatewayType
  status: string
  travelTime: string
  statusOk: boolean
}

export interface TrainRoute {
  route: string
  status: TrainStatus
  note: string
}

export interface TravelData {
  localTraffic: TrafficData
  gateways: Gateway[]
  trains: TrainRoute[]
}

export interface MagicalTip {
  icon: string
  title: string
  body: string
}

export interface DayForecast {
  date: Date
  isToday: boolean
  crowd: CrowdData
  weather: WeatherData
  attractions: AttractionData
  travel: TravelData
  tips: MagicalTip[]
}
