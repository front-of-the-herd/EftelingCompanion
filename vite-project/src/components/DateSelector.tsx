import { useEffect, useRef } from 'react'
import type { DayForecast } from '../types/index.ts'
import { toDateString, dayShort, formatDateLabel } from '../utils/dateUtils.ts'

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

export function DateSelector({ days, selectedDate, onSelectDate }: DateSelectorProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const activeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    activeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }, [selectedDate])

  return (
    <nav className="date-selector-wrap" aria-label="Selecteer een datum">
      <div className="date-selector-scroll" ref={scrollRef}>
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
              aria-label={formatDateLabel(day.date, day.isToday)}
            >
              {day.isToday ? (
                <span className="date-btn__day date-btn__day--today">Vandaag</span>
              ) : (
                <span className="date-btn__day">{dayShort(day.date)}</span>
              )}
              <span className="date-btn__num">{day.date.getDate()}</span>
              <span
                className="date-btn__dot"
                style={{ backgroundColor: CROWD_DOT_COLORS[day.crowd.level] }}
                aria-label={`Drukte: ${day.crowd.level}`}
              />
            </button>
          )
        })}
      </div>
      <div className="date-legend">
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
