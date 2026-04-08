'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { getMonthKey, dateToKey } from '@/utils/dateUtils';

const STORAGE_KEY = 'wall-calendar-notes';

function loadNotes() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveNotes(data) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage full or unavailable
  }
}

export function useNotes(year, month) {
  const [allNotes, setAllNotes] = useState({});
  const debounceRef = useRef(null);
  const monthKey = getMonthKey(year, month);

  // Load from localStorage on mount
  useEffect(() => {
    setAllNotes(loadNotes());
  }, []);

  // Debounced save
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      saveNotes(allNotes);
    }, 500);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [allNotes]);

  const monthNotes = allNotes[monthKey] || { general: '', dates: {}, ranges: [] };

  const setGeneralNote = useCallback(
    (text) => {
      setAllNotes((prev) => ({
        ...prev,
        [monthKey]: {
          ...prev[monthKey],
          general: text,
          dates: prev[monthKey]?.dates || {},
          ranges: prev[monthKey]?.ranges || [],
        },
      }));
    },
    [monthKey]
  );

  const setDateNote = useCallback(
    (date, text) => {
      const key = dateToKey(date);
      setAllNotes((prev) => {
        const existing = prev[monthKey] || { general: '', dates: {}, ranges: [] };
        return {
          ...prev,
          [monthKey]: {
            ...existing,
            dates: {
              ...existing.dates,
              [key]: text,
            },
          },
        };
      });
    },
    [monthKey]
  );

  const addRangeNote = useCallback(
    (startDate, endDate, text) => {
      const startKey = dateToKey(startDate);
      const endKey = dateToKey(endDate);
      setAllNotes((prev) => {
        const existing = prev[monthKey] || { general: '', dates: {}, ranges: [] };
        return {
          ...prev,
          [monthKey]: {
            ...existing,
            ranges: [
              ...existing.ranges,
              { start: startKey, end: endKey, note: text, id: Date.now() },
            ],
          },
        };
      });
    },
    [monthKey]
  );

  const deleteRangeNote = useCallback(
    (noteId) => {
      setAllNotes((prev) => {
        const existing = prev[monthKey] || { general: '', dates: {}, ranges: [] };
        return {
          ...prev,
          [monthKey]: {
            ...existing,
            ranges: existing.ranges.filter((r) => r.id !== noteId),
          },
        };
      });
    },
    [monthKey]
  );

  const getDateNote = useCallback(
    (date) => {
      const key = dateToKey(date);
      return monthNotes.dates?.[key] || '';
    },
    [monthNotes]
  );

  const hasNoteForDate = useCallback(
    (date) => {
      const key = dateToKey(date);
      return !!(monthNotes.dates?.[key]);
    },
    [monthNotes]
  );

  return {
    generalNote: monthNotes.general || '',
    dateNotes: monthNotes.dates || {},
    rangeNotes: monthNotes.ranges || [],
    setGeneralNote,
    setDateNote,
    getDateNote,
    hasNoteForDate,
    addRangeNote,
    deleteRangeNote,
  };
}
