import type { DayForecast } from '../types/index.ts'
import { useLang } from '../i18n/LanguageContext.tsx'
import { CrowdForecast } from './CrowdForecast.tsx'
import { WeatherCard } from './WeatherCard.tsx'
import { AttractionStatus } from './AttractionStatus.tsx'
import { TravelHub } from './TravelHub.tsx'
import { MagicalTips } from './MagicalTips.tsx'

interface DayDashboardProps {
  forecast: DayForecast
}

function formatDateFull(date: Date, daysLong: readonly string[], monthsShort: readonly string[]): string {
  return `${daysLong[date.getDay()]} ${date.getDate()} ${monthsShort[date.getMonth()]} ${date.getFullYear()}`
}

export function DayDashboard({ forecast }: DayDashboardProps) {
  const { t } = useLang()

  return (
    <main className="dashboard">
      <div className="dashboard-date-heading">
        <h2 className="dashboard-date-label">
          {forecast.isToday ? t.todayPrefix : ''}
          {formatDateFull(forecast.date, t.daysLong, t.monthsShort)}
        </h2>
        {forecast.isToday && (
          <p className="dashboard-date-sub">{t.infoUpdatedNote}</p>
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
