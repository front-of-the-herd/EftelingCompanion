import { useState, useMemo } from 'react'
import { generate14Days, toDateString } from './utils/dateUtils.ts'
import { generateForecast } from './data/mockData.ts'
import { useLang } from './i18n/LanguageContext.tsx'
import { Header } from './components/Header.tsx'
import { DateSelector } from './components/DateSelector.tsx'
import { DayDashboard } from './components/DayDashboard.tsx'
import type { DayForecast } from './types/index.ts'

export function App() {
  const { lang, t } = useLang()
  const dates = useMemo(() => generate14Days(), [])
  const todayStr = useMemo(() => toDateString(dates[0]), [dates])
  const [selectedDate, setSelectedDate] = useState<string>(todayStr)

  // Re-generate all forecasts when language changes so all text updates instantly
  const forecasts = useMemo<DayForecast[]>(
    () => dates.map((date) => generateForecast(date, toDateString(date) === todayStr, lang)),
    [dates, todayStr, lang],
  )

  const activeForecast = useMemo(
    () => forecasts.find((f) => toDateString(f.date) === selectedDate) ?? forecasts[0],
    [forecasts, selectedDate],
  )

  return (
    <div className="app-root">
      <Header showLive={selectedDate === todayStr} />
      <DateSelector
        days={forecasts}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />
      <div className="dashboard-fade-wrap" key={`${selectedDate}-${lang}`}>
        <DayDashboard forecast={activeForecast} />
      </div>
      <footer className="app-footer">
        <p>{t.footer}</p>
      </footer>
    </div>
  )
}
