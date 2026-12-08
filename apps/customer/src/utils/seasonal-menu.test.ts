import { describe, expect, it } from 'vitest';
import { normalizeBusinessDays } from '../../../../libs/restaurant/calendar';
import { parseSeasonalMenu, type SeasonalMenu } from '../../../../libs/seasonal/menu';
import { getSeasonalPickupDates, isSeasonalCategory, isSeasonalPickupValid } from './seasonal-menu';

const menu: SeasonalMenu = {
  enabled: true,
  category: 'クリスマス',
  theme: 'christmas',
  preordersOpen: '2026-12-08',
  pickupDates: ['2026-12-18', '2026-12-19', '2026-12-20', '2026-12-22', '2026-12-25'],
};

const hours = {
  businessDays: [5, 6],
  holidays: ['2026-12-19'],
  specialDays: ['2026-12-19', '2026-12-22'],
};

describe('seasonal pickup', () => {
  it('uses a category and dates from settings for another season', () => {
    const summer = parseSeasonalMenu({
      enabled: true,
      category: '夏メニュー',
      theme: 'summer',
      preordersOpen: '2027-07-01',
      pickupDates: ['2027-07-24', '2027-07-23', '2027-07-23'],
    });

    expect(isSeasonalCategory('夏メニュー', summer)).toBe(true);
    expect(summer.theme).toBe('summer');
    expect(isSeasonalCategory('夏メニュー ', summer)).toBe(false);
    expect(getSeasonalPickupDates('2027-07-22', hours, summer)).toEqual([
      '2027-07-23',
      '2027-07-24',
    ]);
  });

  it('keeps seasonal ordering off when settings are missing or contain an invalid date', () => {
    const missing = parseSeasonalMenu(undefined);
    const invalid = parseSeasonalMenu({
      ...menu,
      category: '夏メニュー',
      pickupDates: ['2027-02-30'],
    });

    expect(missing.enabled).toBe(false);
    expect(invalid.enabled).toBe(false);
    expect(isSeasonalCategory('夏メニュー', invalid)).toBe(true);
  });

  it('matches the configured category only', () => {
    expect(isSeasonalCategory('クリスマス', menu)).toBe(true);
    expect(isSeasonalCategory('お弁当', menu)).toBe(false);
  });

  it.each([
    { format: 'weekday numbers', businessDays: [5, 6] },
    { format: 'weekday names from settings', businessDays: ['Friday', 'Sat'] },
  ])('honors closures and special openings with $format', ({ businessDays }) => {
    const calendar = { ...hours, businessDays: normalizeBusinessDays(businessDays) };
    expect(getSeasonalPickupDates('2026-12-08', calendar, menu)).toEqual([
      '2026-12-18',
      '2026-12-22',
      '2026-12-25',
    ]);
    expect(getSeasonalPickupDates('2026-12-07', calendar, menu)).toEqual([]);
    expect(getSeasonalPickupDates('2026-12-08', calendar, { ...menu, enabled: false })).toEqual([]);
    expect(getSeasonalPickupDates('2026-12-25', calendar, menu)).toEqual([]);
  });

  it('accepts the previous day right up to midnight in Japan', () => {
    const pickup = new Date('2026-12-18T10:45:00+09:00');

    expect(
      isSeasonalPickupValid('pickup', pickup, hours, new Date('2026-12-17T14:59:59Z'), menu)
    ).toBe(true);
    expect(
      isSeasonalPickupValid('pickup', pickup, hours, new Date('2026-12-17T15:00:00Z'), menu)
    ).toBe(false);
  });

  it('rejects delivery, holidays, and dates outside the season', () => {
    const now = new Date('2026-12-17T14:00:00Z');

    expect(
      isSeasonalPickupValid('delivery', new Date('2026-12-18T10:15:00+09:00'), hours, now, menu)
    ).toBe(false);
    expect(
      isSeasonalPickupValid('pickup', new Date('2026-12-26T10:15:00+09:00'), hours, now, menu)
    ).toBe(false);
    expect(
      isSeasonalPickupValid('pickup', new Date('2026-12-19T12:15:00+09:00'), hours, now, menu)
    ).toBe(false);
  });
});
