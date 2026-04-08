'use client';

import { useState, useEffect } from 'react';
import { useCalendar } from '@/hooks/useCalendar';
import { useDateRange } from '@/hooks/useDateRange';
import { useNotes } from '@/hooks/useNotes';
import { useTheme } from '@/hooks/useTheme';
import { SEASON_THEMES } from '@/utils/seasonThemes';
import SpiralBinding from './SpiralBinding';
import HeroPanel from './HeroPanel';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import ThemeToggle from './ThemeToggle';
import WeatherMood from '../WeatherMood/WeatherMood';
import styles from './WallCalendar.module.css';

export default function WallCalendar() {
  const calendar = useCalendar();
  const dateRange = useDateRange();
  const notes = useNotes(calendar.year, calendar.month);
  const { theme, toggleTheme } = useTheme();
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('next');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Apply season theme CSS variables
  useEffect(() => {
    const seasonTheme = SEASON_THEMES[calendar.season];
    if (seasonTheme) {
      const root = document.documentElement;
      root.style.setProperty('--accent', seasonTheme.accent);
      root.style.setProperty('--accent-light', seasonTheme.accentLight);
      root.style.setProperty('--accent-dark', seasonTheme.accentDark);
      root.style.setProperty('--accent-gradient', seasonTheme.gradient);
      root.style.setProperty('--range-bg', seasonTheme.rangeColor);
      root.style.setProperty('--range-border', seasonTheme.rangeBorder);
    }
  }, [calendar.season]);

  const handleMonthChange = (direction) => {
    setFlipDirection(direction);
    setIsFlipping(true);
    dateRange.clearRange();
    setTimeout(() => {
      if (direction === 'next') {
        calendar.goNextMonth();
      } else {
        calendar.goPrevMonth();
      }
      setTimeout(() => setIsFlipping(false), 400);
    }, 300);
  };

  if (!mounted) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner} />
      </div>
    );
  }

  return (
    <div className={styles.calendarPage} data-season={calendar.season}>
      {/* Top bar with Today button & Theme toggle */}
      <div className={styles.topBar}>
        <button
          className={styles.todayBtn}
          onClick={() => {
            dateRange.clearRange();
            calendar.goToToday();
          }}
          id="btn-today"
        >
          Today
        </button>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>

      <div className={styles.calendarWrapper}>
        {/* The calendar "card" */}
        <div className={styles.calendarCard}>
          <SpiralBinding />

          <div className={styles.calendarBody}>
            {/* Left panel: Hero + Grid */}
            <div className={styles.leftPanel}>
              <HeroPanel
                year={calendar.year}
                month={calendar.month}
                monthName={calendar.monthName}
                season={calendar.season}
                isFlipping={isFlipping}
                flipDirection={flipDirection}
                onPrev={() => handleMonthChange('prev')}
                onNext={() => handleMonthChange('next')}
              />

              <CalendarGrid
                grid={calendar.grid}
                year={calendar.year}
                month={calendar.month}
                startDate={dateRange.startDate}
                endDate={dateRange.endDate}
                effectiveEnd={dateRange.effectiveEnd}
                phase={dateRange.phase}
                onDateClick={dateRange.handleDateClick}
                onDateHover={dateRange.handleDateHover}
                hasNoteForDate={notes.hasNoteForDate}
              />
            </div>

            {/* Right panel: Notes */}
            <NotesPanel
              year={calendar.year}
              month={calendar.month}
              monthName={calendar.monthName}
              startDate={dateRange.startDate}
              endDate={dateRange.endDate}
              phase={dateRange.phase}
              generalNote={notes.generalNote}
              rangeNotes={notes.rangeNotes}
              onGeneralNoteChange={notes.setGeneralNote}
              onAddRangeNote={notes.addRangeNote}
              onDeleteRangeNote={notes.deleteRangeNote}
              onClearRange={dateRange.clearRange}
            />
          </div>
        </div>

        {/* Weather particles */}
        <WeatherMood season={calendar.season} />
      </div>
    </div>
  );
}
