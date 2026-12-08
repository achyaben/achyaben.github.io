<script setup lang="ts">
import { computed } from 'vue';
import { useJSTToday } from '../../composables/useJSTToday';
import { useRestaurantStore } from '../../stores/restaurant';
import { getSeasonalPickupDates } from '../../utils/seasonal-menu';
import { seasonalThemes } from './themes';

defineProps<{ overlayTarget?: string }>();

const { info, orderingEnabled } = useRestaurantStore();
const today = useJSTToday();
const theme = computed(() => {
  const { hours, seasonal_menu } = info.value;
  if (!orderingEnabled.value || !getSeasonalPickupDates(today.value, hours, seasonal_menu).length) {
    return;
  }

  return seasonalThemes.get(seasonal_menu.theme);
});
</script>

<template>
  <component v-if="theme" :is="theme.badge" style="--santa-hat-left: -0.15rem" />
  <Teleport v-if="theme && overlayTarget" :to="overlayTarget">
    <component :is="theme.overlay" active />
  </Teleport>
</template>
