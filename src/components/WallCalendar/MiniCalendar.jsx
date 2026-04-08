'use client';

import { useMemo } from 'react';
import { getDaysInMonth, getFirstDayOfMonth, MONTH_SHORT } from '@/utils/dateUtils';
import styles from './MiniCalendar.module.css';

export default function MiniCalendar({ year, month }) {
  // Compute prev and next month data
  const calendars = useMemo(() => {
    const result = [];

    // Previous month
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    result.push(buildMiniGrid(prevYear, prevMonth));

    // Next month
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;
    result.push(buildMiniGrid(nextYear, nextMonth));

    return result;
  }, [year, month]);

  return (
    <div className={styles.miniCalendarRow}>
      {calendars.map((cal, idx) => (
        <div key={idx} className={styles.miniCal}>
          <div className={styles.miniTitle}>
            {MONTH_SHORT[cal.month]} {cal.year}
          </div>
          <div className={styles.miniHeaders}>
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span key={i} className={`${styles.miniHeader} ${i >= 5 ? styles.miniWeekend : ''}`}>{d}</span>
            ))}
          </div>
          <div className={styles.miniGrid}>
            {cal.cells.map((cell, i) => (
              <span
                key={i}
                className={`${styles.miniDay} ${!cell.inMonth ? styles.miniOther : ''} ${cell.isToday ? styles.miniToday : ''}`}
              >
                {cell.day || ''}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function buildMiniGrid(year, month) {
  const days = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const cells = [];
  const today = new Date();

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    cells.push({ day: null, inMonth: false, isToday: false });
  }

  // Day cells
  for (let d = 1; d <= days; d++) {
    const isToday =
      d === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear();
    cells.push({ day: d, inMonth: true, isToday });
  }

  // Pad to 35 or 42
  const totalRows = cells.length > 35 ? 42 : 35;
  while (cells.length < totalRows) {
    cells.push({ day: null, inMonth: false, isToday: false });
  }

  return { year, month, cells };
}
