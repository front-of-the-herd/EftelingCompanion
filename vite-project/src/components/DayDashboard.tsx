import type { DayForecast } from '../types/index.ts'
import { formatDateFull } from '../utils/dateUtils.ts'
import { CrowdForecast } from './CrowdForecast.tsx'
import { WeatherCard } from './WeatherCard.tsx'
import { AttractionStatus } from './AttractionStatus.tsx'
import { TravelHub } from './TravelHub.tsx'
import { MagicalTips } from './MagicalTips.tsx'

interface DayDashboardProps {
  forecast: DayForecast
}

export function DayDashboard({ forecast }: DayDashboardProps) {
  return (
    <main className="dashboard">
      <div className="dashboard-date-heading">
        <h2 className="dashboard-date-label">
          {forecast.isToday ? '✦ Vandaag — ' : ''}
          {formatDateFull(forecast.date)}
        </h2>
        {forecast.isToday && (
          <p className="dashboard-date-sub">Informatie wordt gedurende de dag bijgewerkt</p>
        )}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-col-a">
          <CrowdForecast crowd={forecast.crowd} />
          <WeatherCard weather={forecast.weather} />
        </div>
        <div className="dashboard-col-b">
          <AttractionStatus attractions={forecast.attractions} />
          <TravelHub travel={forecast.travel} />
        </div>
      </div>

      <MagicalTips tips={forecast.tips} />
    </main>
  )
}
