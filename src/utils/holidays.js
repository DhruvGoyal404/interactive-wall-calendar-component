/**
 * Indian Public Holidays 2025–2027
 */

const holidays = [
  // 2025
  { date: '2025-01-26', name: 'Republic Day', type: 'national' },
  { date: '2025-03-14', name: 'Holi', type: 'national' },
  { date: '2025-03-31', name: 'Eid ul-Fitr', type: 'national' },
  { date: '2025-04-06', name: 'Ram Navami', type: 'national' },
  { date: '2025-04-10', name: 'Mahavir Jayanti', type: 'national' },
  { date: '2025-04-14', name: 'Dr. Ambedkar Jayanti', type: 'national' },
  { date: '2025-04-18', name: 'Good Friday', type: 'national' },
  { date: '2025-05-01', name: 'May Day', type: 'national' },
  { date: '2025-05-12', name: 'Buddha Purnima', type: 'national' },
  { date: '2025-06-07', name: 'Eid ul-Adha', type: 'national' },
  { date: '2025-07-06', name: 'Muharram', type: 'national' },
  { date: '2025-08-15', name: 'Independence Day', type: 'national' },
  { date: '2025-08-16', name: 'Janmashtami', type: 'national' },
  { date: '2025-09-05', name: 'Milad-un-Nabi', type: 'national' },
  { date: '2025-10-02', name: 'Gandhi Jayanti', type: 'national' },
  { date: '2025-10-02', name: 'Dussehra', type: 'national' },
  { date: '2025-10-20', name: 'Diwali', type: 'national' },
  { date: '2025-10-21', name: 'Diwali (Day 2)', type: 'national' },
  { date: '2025-11-05', name: 'Guru Nanak Jayanti', type: 'national' },
  { date: '2025-12-25', name: 'Christmas', type: 'national' },

  // 2026
  { date: '2026-01-26', name: 'Republic Day', type: 'national' },
  { date: '2026-03-04', name: 'Holi', type: 'national' },
  { date: '2026-03-20', name: 'Eid ul-Fitr', type: 'national' },
  { date: '2026-03-26', name: 'Ram Navami', type: 'national' },
  { date: '2026-03-31', name: 'Mahavir Jayanti', type: 'national' },
  { date: '2026-04-03', name: 'Good Friday', type: 'national' },
  { date: '2026-04-14', name: 'Dr. Ambedkar Jayanti', type: 'national' },
  { date: '2026-05-01', name: 'May Day', type: 'national' },
  { date: '2026-05-31', name: 'Buddha Purnima', type: 'national' },
  { date: '2026-05-27', name: 'Eid ul-Adha', type: 'national' },
  { date: '2026-06-26', name: 'Muharram', type: 'national' },
  { date: '2026-08-15', name: 'Independence Day', type: 'national' },
  { date: '2026-08-25', name: 'Milad-un-Nabi', type: 'national' },
  { date: '2026-09-04', name: 'Janmashtami', type: 'national' },
  { date: '2026-10-02', name: 'Gandhi Jayanti', type: 'national' },
  { date: '2026-10-19', name: 'Dussehra', type: 'national' },
  { date: '2026-11-08', name: 'Diwali', type: 'national' },
  { date: '2026-11-24', name: 'Guru Nanak Jayanti', type: 'national' },
  { date: '2026-12-25', name: 'Christmas', type: 'national' },

  // 2027
  { date: '2027-01-26', name: 'Republic Day', type: 'national' },
  { date: '2027-03-22', name: 'Holi', type: 'national' },
  { date: '2027-03-10', name: 'Eid ul-Fitr', type: 'national' },
  { date: '2027-04-15', name: 'Ram Navami', type: 'national' },
  { date: '2027-04-14', name: 'Dr. Ambedkar Jayanti', type: 'national' },
  { date: '2027-03-26', name: 'Good Friday', type: 'national' },
  { date: '2027-05-01', name: 'May Day', type: 'national' },
  { date: '2027-05-20', name: 'Buddha Purnima', type: 'national' },
  { date: '2027-05-17', name: 'Eid ul-Adha', type: 'national' },
  { date: '2027-08-15', name: 'Independence Day', type: 'national' },
  { date: '2027-08-25', name: 'Janmashtami', type: 'national' },
  { date: '2027-10-02', name: 'Gandhi Jayanti', type: 'national' },
  { date: '2027-10-08', name: 'Dussehra', type: 'national' },
  { date: '2027-10-28', name: 'Diwali', type: 'national' },
  { date: '2027-11-14', name: 'Guru Nanak Jayanti', type: 'national' },
  { date: '2027-12-25', name: 'Christmas', type: 'national' },
];

/**
 * Get holidays for a specific month
 * @param {number} year
 * @param {number} month (0-indexed)
 * @returns {Map<string, object>} Map of 'YYYY-MM-DD' → holiday
 */
export function getHolidaysForMonth(year, month) {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}`;
  const map = new Map();
  holidays
    .filter((h) => h.date.startsWith(prefix))
    .forEach((h) => map.set(h.date, h));
  return map;
}

/**
 * Get holiday for a specific date
 * @param {string} dateKey 'YYYY-MM-DD'
 * @returns {object|null}
 */
export function getHoliday(dateKey) {
  return holidays.find((h) => h.date === dateKey) || null;
}

export default holidays;
