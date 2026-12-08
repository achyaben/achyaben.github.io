import { getSeasonalPickupDates, type SeasonalMenu } from '../../../../libs/seasonal/menu';
import { toJSTDateString, type DateValidationHours } from './date';

export { getSeasonalPickupDates };

export const SEASONAL_PICKUP_NOTICE =
  '季節限定商品は店頭受取のみ、受取日の前日までにご予約ください。';
export const SEASONAL_MENU_UNAVAILABLE =
  '季節限定商品の受付期間外です。カートから商品を削除してください。';
export const INVALID_SEASONAL_PICKUP = '季節限定商品の受取日時をご確認ください。';

export function isSeasonalCategory(category: string | undefined, menu: SeasonalMenu): boolean {
  return menu.category !== '' && category === menu.category;
}

export function isSeasonalCategoryOrderable(
  category: string,
  today: string,
  hours: DateValidationHours,
  menu: SeasonalMenu
): boolean {
  return (
    !isSeasonalCategory(category, menu) || getSeasonalPickupDates(today, hours, menu).length > 0
  );
}

export function isSeasonalPickupValid(
  orderType: string | undefined,
  pickup: Date,
  hours: DateValidationHours,
  now: Date,
  menu: SeasonalMenu
): boolean {
  if (orderType !== 'pickup' || !Number.isFinite(pickup.getTime())) return false;
  return getSeasonalPickupDates(toJSTDateString(now), hours, menu).includes(
    toJSTDateString(pickup)
  );
}
