const TZ = 'Asia/Tokyo';

export const DEFAULT_BUSINESS_DAYS = [0, 2, 3, 4, 5, 6];

const DAY_MAP: Record<string, number> = {
  Sunday: 0,
  Sun: 0,
  sunday: 0,
  Monday: 1,
  Mon: 1,
  monday: 1,
  Tuesday: 2,
  Tue: 2,
  tuesday: 2,
  Wednesday: 3,
  Wed: 3,
  wednesday: 3,
  Thursday: 4,
  Thu: 4,
  thursday: 4,
  Friday: 5,
  Fri: 5,
  friday: 5,
  Saturday: 6,
  Sat: 6,
  saturday: 6,
};

export function normalizeBusinessDays(days: unknown): readonly number[] {
  if (!Array.isArray(days) || days.length === 0) return DEFAULT_BUSINESS_DAYS;
  if (typeof days[0] !== 'string') return days;

  return days.map((d: string) => DAY_MAP[d] ?? -1).filter((d: number) => d !== -1);
}

/**
 * Returns YYYY-MM-DD in JST from any Date object.
 * Use this instead of toISOString().slice(0,10) which gives UTC date.
 */
export function toJSTDateString(date: Date): string {
  return date.toLocaleDateString('sv-SE', { timeZone: TZ });
}

export interface DateValidationHours {
  businessDays: readonly number[];
  holidays?: readonly string[];
  specialDays?: readonly string[];
}

/**
 * Returns true if the given date is a valid order date:
 * not a holiday, and is a business day (or a special open day).
 * Returns false when hours is undefined.
 */
export function isDateValid(d: Date, hours?: DateValidationHours): boolean {
  if (!hours) return false;
  const dayOfWeek = d.getDay();
  const dateStr = d.toLocaleDateString('sv-SE'); // YYYY-MM-DD in local time
  if (hours.holidays && hours.holidays.includes(dateStr)) return false;
  if (hours.specialDays && hours.specialDays.includes(dateStr)) return true;
  if (!hours.businessDays.includes(dayOfWeek)) return false;
  return true;
}
