import type { WeatherData } from '../types/index.ts'
import { CONDITION_ICONS } from '../data/mockData.ts'

interface WeatherCardProps {
  weather: WeatherData
}

export function WeatherCard({ weather }: WeatherCardProps) {
  const icon = CONDITION_ICONS[weather.condition]

  return (
    <div className="card">
      <div className="card-header">
        <span className="card-icon">🌤️</span>
        <h2 className="card-title">Weer in Kaatsheuvel</h2>
      </div>

      <div className="weather-main">
        <div className="weather-icon-wrap" aria-hidden="true">{icon}</div>
        <div className="weather-temps">
          <span className="weather-temp-max">{weather.tempMax}°</span>
          <span className="weather-temp-sep">/</span>
          <span className="weather-temp-min">{weather.tempMin}°C</span>
        </div>
        <span className="weather-condition-label">{weather.condition}</span>
      </div>

      <p className="weather-description">{weather.description}</p>

      <div className="weather-impact">
        <p className="weather-impact__label">Parkinvloed</p>
        <p className="weather-impact__text">{weather.parkImpact}</p>
      </div>
    </div>
  )
}
