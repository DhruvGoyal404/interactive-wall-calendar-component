'use client';

import styles from './ThemeToggle.module.css';

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      className={styles.toggle}
      onClick={onToggle}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      id="btn-theme-toggle"
    >
      <div className={`${styles.track} ${theme === 'dark' ? styles.dark : ''}`}>
        <div className={styles.thumb}>
          <span className={styles.icon}>
            {theme === 'light' ? '☀️' : '🌙'}
          </span>
        </div>
        <div className={styles.stars}>
          <span className={styles.star} style={{ top: '4px', left: '6px' }}>✦</span>
          <span className={styles.star} style={{ top: '14px', left: '14px' }}>✦</span>
          <span className={styles.star} style={{ top: '6px', left: '22px' }}>✦</span>
        </div>
      </div>
    </button>
  );
}
