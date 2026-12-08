import { onMounted, ref, watchEffect } from 'vue';
import { toJSTDateString } from './calendar';

export function useJSTToday(enabled: () => boolean) {
  const today = ref(toJSTDateString(new Date()));

  onMounted(() => {
    watchEffect((onCleanup) => {
      if (!enabled()) return;

      today.value = toJSTDateString(new Date());
      const timer = window.setInterval(() => {
        today.value = toJSTDateString(new Date());
      }, 1000);
      onCleanup(() => window.clearInterval(timer));
    });
  });

  return today;
}
