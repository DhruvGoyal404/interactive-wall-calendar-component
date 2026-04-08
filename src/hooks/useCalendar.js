'use client';

import { useState, useCallback, useMemo } from 'react';
import { generateMonthGrid, MONTH_NAMES, getSeason } from '@/utils/dateUtils';

export function useCalendar() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const goNextMonth = useCallback(() => {
    setMonth((prev) => {
      if (prev === 11) {
        setYear((y) => y + 1);
        return 0;
      }
      return prev + 1;
    });
  }, []);

  const goPrevMonth = useCallback(() => {
    setMonth((prev) => {
      if (prev === 0) {
        setYear((y) => y - 1);
        return 11;
      }
      return prev - 1;
    });
  }, []);

  const goToToday = useCallback(() => {
    const now = new Date();
    setYear(now.getFullYear());
    setMonth(now.getMonth());
  }, []);

  const grid = useMemo(() => generateMonthGrid(year, month), [year, month]);

  const monthName = MONTH_NAMES[month];
  const season = getSeason(month);

  return {
    year,
    month,
    monthName,
    season,
    grid,
    goNextMonth,
    goPrevMonth,
    goToToday,
  };
}
