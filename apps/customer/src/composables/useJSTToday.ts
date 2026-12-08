import { useJSTToday as useRestaurantClock } from '../../../../libs/restaurant/useJSTToday';
import { useRestaurantStore } from '../stores/restaurant';

export function useJSTToday() {
  const { info } = useRestaurantStore();
  return useRestaurantClock(() => info.value.seasonal_menu.enabled);
}
