import { isDateValid, type DateValidationHours } from '../restaurant/calendar';

export interface SeasonalMenu {
  enabled: boolean;
  category: string;
  preordersOpen: string;
  pickupDates: readonly string[];
  theme: string;
}

export const DEFAULT_SEASONAL_MENU: SeasonalMenu = {
  enabled: false,
  category: '',
  preordersOpen: '',
  pickupDates: [],
  theme: '',
};

function isCalendarDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function parseSeasonalMenu(value: unknown): SeasonalMenu {
  if (typeof value !== 'object' || value === null) return DEFAULT_SEASONAL_MENU;

  const { enabled, category, preordersOpen, pickupDates, theme } = value as Record<string, unknown>;
  if (typeof category !== 'string' || !category.trim()) return DEFAULT_SEASONAL_MENU;
  if (
    !isCalendarDate(preordersOpen) ||
    !Array.isArray(pickupDates) ||
    !pickupDates.every(isCalendarDate)
  ) {
    return { ...DEFAULT_SEASONAL_MENU, category };
  }

  return {
    enabled: enabled === true,
    category,
    preordersOpen,
    pickupDates: [...new Set(pickupDates)].sort(),
    theme: typeof theme === 'string' ? theme : '',
  };
}

export function getSeasonalPickupDates(
  today: string,
  hours: DateValidationHours,
  menu: SeasonalMenu
): string[] {
  if (!menu.enabled || today < menu.preordersOpen) return [];

  return menu.pickupDates.filter(
    (date) => date > today && isDateValid(new Date(`${date}T12:00:00`), hours)
  );
}
