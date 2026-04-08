/**
 * Season-based theme configuration and hero image mapping
 */

export const SEASON_THEMES = {
  winter: {
    accent: '#4facfe',
    accentLight: '#00f2fe',
    accentDark: '#2d6cb4',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    bgTint: 'rgba(79, 172, 254, 0.05)',
    rangeColor: 'rgba(79, 172, 254, 0.15)',
    rangeBorder: 'rgba(79, 172, 254, 0.3)',
  },
  spring: {
    accent: '#f093fb',
    accentLight: '#f5576c',
    accentDark: '#c850c0',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    bgTint: 'rgba(240, 147, 251, 0.05)',
    rangeColor: 'rgba(240, 147, 251, 0.15)',
    rangeBorder: 'rgba(240, 147, 251, 0.3)',
  },
  summer: {
    accent: '#fa709a',
    accentLight: '#fee140',
    accentDark: '#e85d75',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    bgTint: 'rgba(250, 112, 154, 0.05)',
    rangeColor: 'rgba(250, 112, 154, 0.15)',
    rangeBorder: 'rgba(250, 112, 154, 0.3)',
  },
  autumn: {
    accent: '#f7971e',
    accentLight: '#ffd200',
    accentDark: '#d4740e',
    gradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
    bgTint: 'rgba(247, 151, 30, 0.05)',
    rangeColor: 'rgba(247, 151, 30, 0.15)',
    rangeBorder: 'rgba(247, 151, 30, 0.3)',
  },
};

export const MONTH_IMAGES = {
  0: '/images/january.png',
  1: '/images/february.png',
  2: '/images/march.png',
  3: '/images/april.png',
  4: '/images/may.png',
  5: '/images/june.png',
  6: '/images/july.png',
  7: '/images/august.png',
  8: '/images/september.png',
  9: '/images/october.png',
  10: '/images/november.png',
  11: '/images/december.png',
};

export const WEATHER_PARTICLES = {
  winter: { emoji: '❄️', count: 15, speed: 'slow' },
  spring: { emoji: '🌸', count: 12, speed: 'medium' },
  summer: { emoji: '☀️', count: 8, speed: 'fast' },
  autumn: { emoji: '🍂', count: 14, speed: 'medium' },
};
