'use client';

import { useMemo } from 'react';
import { DAY_NAMES } from '@/utils/dateUtils';
import { getHolidaysForMonth } from '@/utils/holidays';
import DayCell from './DayCell';
import styles from './CalendarGrid.module.css';

export default function CalendarGrid({
  grid,
  year,
  month,
  startDate,
  endDate,
  effectiveEnd,
  phase,
  onDateClick,
  onDateHover,
  hasNoteForDate,
}) {
  const holidays = useMemo(() => getHolidaysForMonth(year, month), [year, month]);

  return (
    <div className={styles.gridContainer}>
      {/* Day headers */}
      <div className={styles.dayHeaders}>
        {DAY_NAMES.map((day, i) => (
          <div
            key={day}
            className={`${styles.dayHeader} ${i >= 5 ? styles.weekend : ''}`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className={styles.daysGrid}>
        {grid.map((cell, index) => (
          <DayCell
            key={`${cell.date.getTime()}-${index}`}
            cell={cell}
            startDate={startDate}
            endDate={endDate}
            effectiveEnd={effectiveEnd}
            phase={phase}
            holidays={holidays}
            hasNote={hasNoteForDate(cell.date)}
            onClick={() => cell.inCurrentMonth && onDateClick(cell.date)}
            onHover={() => cell.inCurrentMonth && onDateHover(cell.date)}
          />
        ))}
      </div>
    </div>
  );
}
