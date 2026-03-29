import { useEffect, useRef } from 'react'
import type { DayForecast } from '../types/index.ts'
import { toDateString } from '../utils/dateUtils.ts'
import { useLang } from '../i18n/LanguageContext.tsx'

interface DateSelectorProps {
  days: DayForecast[]
  selectedDate: string
  onSelectDate: (dateStr: string) => void
}

const CROWD_DOT_COLORS: Record<string, string> = {
  'Low': '#4ade80',
  'Moderate': '#facc15',
  'High': '#fb923c',
  'Very High': '#ef4444',
}

function formatDateLabel(date: Date, isToday: boolean, t: ReturnType<typeof useLang>['t']): string {
  if (isToday) return t.today
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const dateStr = toDateString(date)
  const tomorrowStr = toDateString(tomorrow)
  if (dateStr === tomorrowStr) return t.tomorrow
  return `${t.daysShort[date.getDay()]} ${date.getDate()}`
}

export function DateSelector({ days, selectedDate, onSelectDate }: DateSelectorProps) {
  const { t } = useLang()
  const activeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [selectedDate])

  return (
    <nav className="date-selector-wrap" aria-label="Select a date">
      <div className="date-selector-scroll">
        {days.map((day) => {
          const dateStr = toDateString(day.date)
          const isActive = dateStr === selectedDate
          return (
            <button
              key={dateStr}
              ref={isActive ? activeRef : null}
              className={`date-btn ${isActive ? 'date-btn--active' : ''}`}
              onClick={() => onSelectDate(dateStr)}
              aria-pressed={isActive}
              aria-label={formatDateLabel(day.date, day.isToday, t)}
            >
              {day.isToday ? (
                <span className="date-btn__day date-btn__day--today">{t.today}</span>
              ) : (
                <span className="date-btn__day">{t.daysShort[day.date.getDay()]}</span>
              )}
              <span className="date-btn__num">{day.date.getDate()}</span>
              <span
                className="date-btn__dot"
                style={{ backgroundColor: CROWD_DOT_COLORS[day.crowd.level] }}
                aria-label={day.crowd.level}
              />
            </button>
          )
        })}
      </div>

      <div className="date-legend">
        <span className="date-legend__label">{t.crowdLegendLabel}</span>
        {Object.entries(CROWD_DOT_COLORS).map(([level, color]) => (
          <span key={level} className="date-legend__item">
            <span className="date-legend__dot" style={{ backgroundColor: color }} />
            {level}
          </span>
        ))}
      </div>
    </nav>
  )
}
