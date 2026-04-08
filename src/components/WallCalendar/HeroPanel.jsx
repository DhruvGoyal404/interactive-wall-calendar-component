'use client';

import { useRef, useState } from 'react';
import { MONTH_IMAGES } from '@/utils/seasonThemes';
import styles from './HeroPanel.module.css';

export default function HeroPanel({
  year,
  month,
  monthName,
  season,
  isFlipping,
  flipDirection,
  onPrev,
  onNext,
}) {
  const imageUrl = MONTH_IMAGES[month];

  return (
    <div className={styles.heroPanelWrapper}>
      <div
        className={`${styles.heroPanel} ${isFlipping ? styles.flipping : ''} ${
          flipDirection === 'prev' ? styles.flipPrev : ''
        }`}
      >
        {/* Hero image */}
        <div className={styles.heroImage}>
          <img
            src={imageUrl}
            alt={`${monthName} landscape`}
            className={styles.image}
            draggable={false}
          />

          {/* Geometric accent overlay — like the blue chevron in the reference */}
          <div className={styles.accentOverlay}>
            <svg
              viewBox="0 0 400 120"
              preserveAspectRatio="none"
              className={styles.chevronSvg}
            >
              <path
                d="M0,120 L0,60 Q50,40 120,50 Q200,65 280,30 Q340,10 400,40 L400,120 Z"
                fill="var(--accent)"
                opacity="0.85"
              />
              <path
                d="M0,120 L0,80 Q80,60 160,70 Q240,82 320,50 Q370,35 400,55 L400,120 Z"
                fill="var(--accent-dark)"
                opacity="0.65"
              />
            </svg>
          </div>

          {/* Month/Year title overlay */}
          <div className={styles.titleOverlay}>
            <span className={styles.yearLabel}>{year}</span>
            <h1 className={styles.monthLabel}>{monthName.toUpperCase()}</h1>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        className={`${styles.navBtn} ${styles.navPrev}`}
        onClick={onPrev}
        aria-label="Previous month"
        id="btn-prev-month"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        className={`${styles.navBtn} ${styles.navNext}`}
        onClick={onNext}
        aria-label="Next month"
        id="btn-next-month"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}
