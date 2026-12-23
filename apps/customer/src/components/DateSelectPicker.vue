<script setup lang="ts">
import { computed, watch } from 'vue';
import { toJSTDateString, type DateValidationHours } from '../utils/date';
import { businessDayLabels, getBusinessDayStatus, weekdaysJa } from '../utils/business-calendar';

const props = defineProps<{
  modelValue: string;
  minDate: string;
  maxDate: string;
  hours?: DateValidationHours;
  firstOrderableDate?: string;
  seasonalDates?: readonly string[];
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', val: string): void;
}>();

const today = new Date();
const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
const todayStr = toJSTDateString(today);
const tomorrowStr = toJSTDateString(tomorrow);
const seasonalDateFormatter = new Intl.DateTimeFormat('ja-JP', {
  timeZone: 'Asia/Tokyo',
  month: 'long',
  day: 'numeric',
  weekday: 'short',
});

const allDates = computed(() => {
  if (props.seasonalDates) {
    return props.seasonalDates.map((value) => ({
      value,
      label: seasonalDateFormatter.format(new Date(`${value}T00:00:00+09:00`)),
      disabled: false,
      disabledColor: '',
    }));
  }
  if (!props.minDate || !props.maxDate) return [];

  const cursor = new Date(`${props.minDate}T00:00:00`);
  const end = new Date(`${props.maxDate}T00:00:00`);
  const result = [];
  while (cursor <= end) {
    const month = cursor.getMonth() + 1;
    const day = cursor.getDate();
    const weekday = weekdaysJa[cursor.getDay()];
    const value = cursor.toLocaleDateString('sv-SE');
    const status = props.hours ? getBusinessDayStatus(cursor, value, props.hours) : undefined;
    const closed = status === 'closed' || status === 'holiday';
    const pastDeadline =
      (status === 'open' || status === 'special') &&
      !!props.firstOrderableDate &&
      value < props.firstOrderableDate;
    const disabled = !status || closed || pastDeadline;
    const reason = closed ? businessDayLabels[status] : pastDeadline ? '本日の受付終了' : '';
    const disabledColor = status === 'holiday' ? '#ef4444' : closed ? '#9ca3af' : '#f97316';
    let label = `${month}月${day}日(${weekday})`;
    if (value === todayStr) label = `今日 ${label}`;
    else if (value === tomorrowStr) label = `明日 ${label}`;
    if (reason) label += ` ー ${reason}`;

    result.push({ value, label, disabled, disabledColor: reason ? disabledColor : '' });
    cursor.setDate(cursor.getDate() + 1);
  }
  return result;
});

const availableDates = computed(() => allDates.value.filter((date) => !date.disabled));

watch(
  [availableDates, () => props.modelValue],
  ([dates, selected]) => {
    if (!props.seasonalDates && !selected && dates.length) {
      emit('update:modelValue', dates[0].value);
    }
  },
  { immediate: true }
);
</script>

<template>
  <select
    id="cart-fulfillment-date"
    :value="modelValue"
    :disabled="!!seasonalDates && !allDates.length"
    class="w-full rounded-lg border-gray-300 focus:border-primary focus:ring-primary"
    @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
  >
    <option v-if="seasonalDates" value="" disabled>受け取り日を選択</option>
    <option
      v-for="date in allDates"
      :key="date.value"
      :value="date.value"
      :disabled="date.disabled"
      :style="date.disabledColor ? { color: date.disabledColor } : {}"
    >
      {{ date.label }}
    </option>
  </select>
</template>
