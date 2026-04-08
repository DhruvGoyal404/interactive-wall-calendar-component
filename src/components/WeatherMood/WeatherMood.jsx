'use client';

import { useMemo } from 'react';
import { WEATHER_PARTICLES } from '@/utils/seasonThemes';
import styles from './WeatherMood.module.css';

export default function WeatherMood({ season }) {
  const config = WEATHER_PARTICLES[season];

  const particles = useMemo(() => {
    return Array.from({ length: config.count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${6 + Math.random() * 6}s`,
      size: `${0.6 + Math.random() * 0.8}rem`,
    }));
  }, [config.count]);

  return (
    <div className={styles.weatherContainer} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className={styles.particle}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.size,
          }}
        >
          {config.emoji}
        </span>
      ))}
    </div>
  );
}
