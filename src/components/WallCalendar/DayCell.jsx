'use client';

import { useMemo } from 'react';
import { isToday, isSameDay, isInRange, dateToKey } from '@/utils/dateUtils';
import styles from './DayCell.module.css';

export default function DayCell({
  cell,
  startDate,
  endDate,
  effectiveEnd,
  phase,
  holidays,
  hasNote,
  onClick,
  onHover,
}) {
  const { date, inCurrentMonth, dayNumber } = cell;
  const dateKey = dateToKey(date);

  const today = isToday(date);
  const isStart = isSameDay(date, startDate);
  const isEnd = isSameDay(date, endDate) || (phase === 'selectingEnd' && isSameDay(date, effectiveEnd));
  const inRange = useMemo(() => {
    const rangeEnd = endDate || effectiveEnd;
    if (!startDate || !rangeEnd) return false;
    return isInRange(date, startDate, rangeEnd);
  }, [date, startDate, endDate, effectiveEnd]);

  const holiday = holidays.get(dateKey);
  const isWeekend = date.getDay() === 0 || date.getDay() === 6;

  // Build class list
  const cellClasses = [
    styles.cell,
    !inCurrentMonth && styles.otherMonth,
    inCurrentMonth && styles.currentMonth,
    today && styles.today,
    isStart && styles.start,
    isEnd && styles.end,
    inRange && styles.inRange,
    isStart && isEnd && styles.singleDay,
    holiday && inCurrentMonth && styles.holiday,
    hasNote && inCurrentMonth && styles.hasNote,
    isWeekend && inCurrentMonth && styles.weekend,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={cellClasses}
      onClick={onClick}
      onMouseEnter={onHover}
      disabled={!inCurrentMonth}
      aria-label={`${dayNumber} ${holiday ? `- ${holiday.name}` : ''}`}
      title={holiday ? holiday.name : undefined}
      id={inCurrentMonth ? `day-${dateKey}` : undefined}
    >
      <span className={styles.dayNumber}>{dayNumber}</span>

      {/* Indicators */}
      <div className={styles.indicators}>
        {holiday && inCurrentMonth && <span className={styles.holidayDot} />}
        {hasNote && inCurrentMonth && <span className={styles.noteDot} />}
      </div>

      {/* Holiday tooltip */}
      {holiday && inCurrentMonth && (
        <div className={styles.tooltip}>{holiday.name}</div>
      )}
    </button>
  );
}
