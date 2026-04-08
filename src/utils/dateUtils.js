/**
 * Date utility functions for the Wall Calendar component
 */

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const MONTH_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

export const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

/** Returns 0=Mon, 1=Tue, ..., 6=Sun (ISO weekday) */
export function getFirstDayOfMonth(year, month) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1; // Convert Sun=0 to Mon-based
}

export function isToday(date) {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

export function isSameDay(a, b) {
  if (!a || !b) return false;
  return (
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear()
  );
}

export function isInRange(date, start, end) {
  if (!start || !end || !date) return false;
  const d = date.getTime();
  const s = start.getTime();
  const e = end.getTime();
  return d > Math.min(s, e) && d < Math.max(s, e);
}

export function isBeforeDate(a, b) {
  if (!a || !b) return false;
  return a.getTime() < b.getTime();
}

export function formatDate(date, format = 'YYYY-MM-DD') {
  if (!date) return '';
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return format
    .replace('YYYY', y)
    .replace('MMM', MONTH_SHORT[date.getMonth()])
    .replace('MM', m)
    .replace('DD', d)
    .replace('D', date.getDate());
}

export function dateToKey(date) {
  if (!date) return '';
  return formatDate(date, 'YYYY-MM-DD');
}

export function getSeason(month) {
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'autumn';
  return 'winter';
}

export function getMonthKey(year, month) {
  return `${year}-${String(month + 1).padStart(2, '0')}`;
}

/**
 * Generate the 42-cell grid data (6 rows x 7 columns) for a given month.
 * Each cell: { date: Date, inCurrentMonth: boolean, dayNumber: number }
 */
export function generateMonthGrid(year, month) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const cells = [];

  // Previous month's trailing days
  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

  for (let i = firstDay - 1; i >= 0; i--) {
    const dayNum = daysInPrevMonth - i;
    cells.push({
      date: new Date(prevYear, prevMonth, dayNum),
      inCurrentMonth: false,
      dayNumber: dayNum,
    });
  }

  // Current month's days
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      date: new Date(year, month, d),
      inCurrentMonth: true,
      dayNumber: d,
    });
  }

  // Next month's leading days
  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({
      date: new Date(nextYear, nextMonth, d),
      inCurrentMonth: false,
      dayNumber: d,
    });
  }

  return cells;
}
