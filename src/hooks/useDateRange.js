'use client';

import { useState, useCallback } from 'react';
import { isSameDay } from '@/utils/dateUtils';

/**
 * Date range selection state machine:
 * idle → selectingEnd → complete → idle (reset)
 *
 * Click 1: Set start date, move to selectingEnd
 * Click 2: Set end date (swap if needed), move to complete
 * Click 3: Reset and set new start
 */
export function useDateRange() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoveredDate, setHoveredDate] = useState(null);
  const [phase, setPhase] = useState('idle'); // idle | selectingEnd | complete

  const handleDateClick = useCallback(
    (date) => {
      if (phase === 'idle' || phase === 'complete') {
        // Start fresh
        setStartDate(date);
        setEndDate(null);
        setPhase('selectingEnd');
      } else if (phase === 'selectingEnd') {
        if (isSameDay(date, startDate)) {
          // Clicked same date → single day selection
          setEndDate(date);
          setPhase('complete');
        } else if (date < startDate) {
          // Clicked before start → swap
          setEndDate(startDate);
          setStartDate(date);
          setPhase('complete');
        } else {
          setEndDate(date);
          setPhase('complete');
        }
      }
    },
    [phase, startDate]
  );

  const handleDateHover = useCallback(
    (date) => {
      if (phase === 'selectingEnd') {
        setHoveredDate(date);
      }
    },
    [phase]
  );

  const clearRange = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setHoveredDate(null);
    setPhase('idle');
  }, []);

  // Effective end for hover preview
  const effectiveEnd = phase === 'selectingEnd' ? hoveredDate : endDate;

  return {
    startDate,
    endDate,
    hoveredDate,
    effectiveEnd,
    phase,
    handleDateClick,
    handleDateHover,
    clearRange,
  };
}
