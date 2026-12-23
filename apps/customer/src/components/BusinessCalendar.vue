<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRestaurantStore } from '../stores/restaurant';
import { toJSTDateString } from '../utils/date';
import {
  businessDayLabels,
  businessDayLegend as legend,
  businessDayMarkers as statuses,
  getBusinessDayStatus,
  weekdaysJa,
} from '../utils/business-calendar';

const props = withDefaults(defineProps<{ locale?: 'ja' | 'en' }>(), { locale: 'ja' });
const { info, isFetched, isError } = useRestaurantStore();

const translations = {
  ja: {
    title: '営業カレンダー',
    loading: '営業日を読み込んでいます。',
    error: '営業日を読み込めませんでした。',
    previous: '前の月',
    next: '次の月',
    weekdays: weekdaysJa,
    ...businessDayLabels,
  },
  en: {
    title: 'Business calendar',
    loading: 'Loading the business calendar…',
    error: 'The business calendar could not be loaded.',
    previous: 'Previous month',
    next: 'Next month',
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    open: 'Open',
    closed: 'Regular closure',
    holiday: 'Special closure',
    special: 'Special opening',
  },
};

const labels = computed(() => translations[props.locale]);
const today = toJSTDateString(new Date());
const [year, month] = today.split('-').map(Number);
const visibleMonth = ref(new Date(year, month - 1, 1));
const monthLabel = computed(() =>
  new Intl.DateTimeFormat(props.locale, { month: 'long', year: 'numeric' }).format(
    visibleMonth.value
  )
);
const dateFormatter = computed(
  () =>
    new Intl.DateTimeFormat(props.locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    })
);

const days = computed(() => {
  const year = visibleMonth.value.getFullYear();
  const month = visibleMonth.value.getMonth();
  const dayCount = new Date(year, month + 1, 0).getDate();
  const hours = info.value.hours;

  return Array.from({ length: dayCount }, (_, index) => {
    const date = new Date(year, month, index + 1);
    const dateKey = date.toLocaleDateString('sv-SE');
    const status = getBusinessDayStatus(date, dateKey, hours);
    return { dateKey, day: date.getDate(), label: dateFormatter.value.format(date), status };
  });
});

function changeMonth(offset: number) {
  const current = visibleMonth.value;
  visibleMonth.value = new Date(current.getFullYear(), current.getMonth() + offset, 1);
}
</script>

<template>
  <section
    :aria-label="labels.title"
    class="rounded-2xl border border-gray-200 bg-white p-3 text-left text-gray-900 shadow-sm sm:p-5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
  >
    <p v-if="isError || !isFetched" role="status" class="py-6 text-center text-sm">
      {{ isError ? labels.error : labels.loading }}
    </p>
    <template v-else>
      <div class="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          :aria-label="labels.previous"
          class="h-11 w-11 rounded-lg border border-gray-200 text-xl hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
          @click="changeMonth(-1)"
        >
          <span aria-hidden="true">‹</span>
        </button>
        <p class="text-base font-semibold" aria-live="polite">{{ monthLabel }}</p>
        <button
          type="button"
          :aria-label="labels.next"
          class="h-11 w-11 rounded-lg border border-gray-200 text-xl hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
          @click="changeMonth(1)"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <div class="grid grid-cols-7 gap-1 text-center">
        <span
          v-for="weekday in labels.weekdays"
          :key="weekday"
          aria-hidden="true"
          class="pb-1 text-xs font-medium text-gray-600 dark:text-gray-300"
        >
          {{ weekday }}
        </span>
        <span v-for="blank in visibleMonth.getDay()" :key="blank" aria-hidden="true"></span>
        <div
          v-for="day in days"
          :key="day.dateKey"
          :aria-current="day.dateKey === today ? 'date' : undefined"
          :class="
            day.dateKey === today
              ? 'bg-gray-200 font-bold dark:bg-gray-600'
              : 'bg-gray-50 dark:bg-gray-700'
          "
          class="flex flex-col items-center rounded-md py-1 text-sm"
        >
          <span aria-hidden="true">{{ day.day }}</span>
          <span aria-hidden="true" class="inline-flex gap-0.5 text-xs font-bold">
            <span v-for="marker in statuses[day.status]" :key="marker.symbol" :class="marker.color">
              {{ marker.symbol }}
            </span>
          </span>
          <span class="sr-only">{{ day.label }} · {{ labels[day.status] }}</span>
        </div>
      </div>

      <ul class="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-700 dark:text-gray-200">
        <li v-for="(marker, status) in legend" :key="status" class="flex items-center gap-1.5">
          <span aria-hidden="true" class="font-bold" :class="marker.color">
            {{ marker.symbol }}
          </span>
          {{ labels[status] }}
        </li>
      </ul>
    </template>
  </section>
</template>
