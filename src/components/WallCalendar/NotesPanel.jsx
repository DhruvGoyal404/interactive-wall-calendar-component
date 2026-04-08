'use client';

import { useState, useMemo } from 'react';
import { formatDate, MONTH_SHORT } from '@/utils/dateUtils';
import MiniCalendar from './MiniCalendar';
import styles from './NotesPanel.module.css';

export default function NotesPanel({
  year,
  month,
  monthName,
  startDate,
  endDate,
  phase,
  generalNote,
  rangeNotes,
  onGeneralNoteChange,
  onAddRangeNote,
  onDeleteRangeNote,
  onClearRange,
}) {
  const [rangeNoteText, setRangeNoteText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const hasRange = startDate && endDate && phase === 'complete';
  const rangeLabel = useMemo(() => {
    if (!startDate) return '';
    const start = formatDate(startDate, 'D MMM');
    if (!endDate) return `From ${start}...`;
    const end = formatDate(endDate, 'D MMM');
    return `${start} → ${end}`;
  }, [startDate, endDate]);

  const handleAddRangeNote = () => {
    if (!rangeNoteText.trim() || !startDate || !endDate) return;
    onAddRangeNote(startDate, endDate, rangeNoteText.trim());
    setRangeNoteText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddRangeNote();
    }
  };

  return (
    <div className={styles.notesPanel}>
      {/* Mobile toggle */}
      <button
        className={styles.mobileToggle}
        onClick={() => setIsExpanded(!isExpanded)}
        id="btn-toggle-notes"
      >
        <span className={styles.toggleIcon}>{isExpanded ? '▼' : '▶'}</span>
        <span>Notes & Details</span>
        {rangeNotes.length > 0 && (
          <span className={styles.badge}>{rangeNotes.length}</span>
        )}
      </button>

      <div className={`${styles.notesPanelInner} ${isExpanded ? styles.expanded : ''}`}>
        {/* Month label */}
        <div className={styles.notesHeader}>
          <h2 className={styles.notesTitle}>{monthName} {year}</h2>
        </div>

        {/* Mini Calendar */}
        <div className={styles.miniCalSection}>
          <MiniCalendar year={year} month={month} />
        </div>

        {/* General notes */}
        <div className={styles.section}>
          <label className={styles.sectionLabel} htmlFor="general-notes">
            <span className={styles.sectionIcon}>📝</span>
            Monthly Notes
          </label>
          <div className={styles.textareaWrapper}>
            <textarea
              id="general-notes"
              className={styles.textarea}
              value={generalNote}
              onChange={(e) => onGeneralNoteChange(e.target.value)}
              placeholder="Write your notes for this month..."
              rows={4}
            />
            {/* Lined paper effect */}
            <div className={styles.paperLines} aria-hidden="true">
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className={styles.paperLine} />
              ))}
            </div>
          </div>
        </div>

        {/* Range selection info */}
        <div className={styles.section}>
          <label className={styles.sectionLabel}>
            <span className={styles.sectionIcon}>📅</span>
            Selected Range
          </label>

          {hasRange ? (
            <div className={styles.rangeInfo}>
              <div className={styles.rangeBadge}>
                {rangeLabel}
                <button
                  className={styles.clearBtn}
                  onClick={onClearRange}
                  aria-label="Clear selection"
                  id="btn-clear-range"
                >
                  ✕
                </button>
              </div>

              {/* Add note for this range */}
              <div className={styles.rangeNoteInput}>
                <input
                  type="text"
                  value={rangeNoteText}
                  onChange={(e) => setRangeNoteText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Add a note for this range..."
                  className={styles.input}
                  id="input-range-note"
                />
                <button
                  className={styles.addBtn}
                  onClick={handleAddRangeNote}
                  disabled={!rangeNoteText.trim()}
                  id="btn-add-range-note"
                >
                  +
                </button>
              </div>
            </div>
          ) : (
            <p className={styles.hint}>
              {phase === 'selectingEnd'
                ? '👆 Click another date to complete the range'
                : '👆 Click a date to start selecting a range'}
            </p>
          )}
        </div>

        {/* Saved range notes */}
        {rangeNotes.length > 0 && (
          <div className={styles.section}>
            <label className={styles.sectionLabel}>
              <span className={styles.sectionIcon}>📌</span>
              Pinned Notes
            </label>
            <div className={styles.savedNotes}>
              {rangeNotes.map((rn) => (
                <div key={rn.id} className={styles.savedNote}>
                  <div className={styles.savedNoteRange}>
                    {rn.start} → {rn.end}
                  </div>
                  <div className={styles.savedNoteText}>{rn.note}</div>
                  <button
                    className={styles.deleteNoteBtn}
                    onClick={() => onDeleteRangeNote(rn.id)}
                    aria-label="Delete note"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
