import { isDateValid, type DateValidationHours } from './date';

export const weekdaysJa = ['日', '月', '火', '水', '木', '金', '土'];

export const businessDayLabels = {
  open: '営業日',
  closed: '定休日',
  holiday: '特別にお休み',
  special: '特別に営業',
};

const openMarker = { symbol: '●', color: 'text-emerald-700 dark:text-emerald-400' };
const closedMarker = { symbol: '×', color: 'text-red-700 dark:text-red-400' };
const holidayMarker = { ...closedMarker, symbol: '××' };
const specialMarker = { symbol: '★', color: 'text-blue-700 dark:text-blue-400' };

export const businessDayMarkers = {
  open: [openMarker],
  closed: [closedMarker],
  holiday: [holidayMarker],
  special: [openMarker, specialMarker],
};

export const businessDayLegend = {
  open: openMarker,
  closed: closedMarker,
  holiday: holidayMarker,
  special: specialMarker,
};

export function getBusinessDayStatus(
  date: Date,
  dateKey: string,
  hours: DateValidationHours
): keyof typeof businessDayLabels {
  if (!isDateValid(date, hours)) {
    return hours.businessDays.includes(date.getDay()) ? 'holiday' : 'closed';
  }
  return hours.specialDays?.includes(dateKey) ? 'special' : 'open';
}
