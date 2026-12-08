import { onMounted, ref, watchEffect } from 'vue';
import { useRestaurantStore } from '../stores/restaurant';
import { toJSTDateString } from '../utils/date';

export function useJSTToday() {
  const { info } = useRestaurantStore();
  const today = ref(toJSTDateString(new Date()));

  onMounted(() => {
    watchEffect((onCleanup) => {
      if (!info.value.seasonal_menu.enabled) return;

      today.value = toJSTDateString(new Date());
      const timer = window.setInterval(() => {
        today.value = toJSTDateString(new Date());
      }, 1000);
      onCleanup(() => window.clearInterval(timer));
    });
  });

  return today;
}
