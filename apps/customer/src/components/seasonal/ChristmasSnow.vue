<template>
  <button
    v-if="active"
    type="button"
    class="absolute right-4 top-0 z-20 min-h-6 rounded px-2 text-xs text-slate-600 hover:text-slate-900 motion-reduce:hidden"
    @click="snowEnabled = !snowEnabled"
  >
    {{ snowEnabled ? '雪を止める' : '雪を降らせる' }}
  </button>
  <div
    v-if="active && snowEnabled"
    aria-hidden="true"
    class="seasonal-snow pointer-events-none absolute inset-x-4 top-0 z-10 overflow-hidden"
  >
    <span class="snow-dot left-[3%] top-[24%]" style="animation-delay: -4.8s"></span>
    <span class="left-[7%] top-[46%]" style="animation-delay: -7.2s">❅</span>
    <span class="left-[12%] top-[8%]" style="animation-delay: -0.6s">❄&#xfe0e;</span>
    <span class="snow-dot left-[19%] top-[20%]" style="animation-delay: -6s"></span>
    <span class="left-[23%] top-[48%]" style="animation-delay: -2.8s">❄&#xfe0e;</span>
    <span class="left-[27%] top-[28%]" style="animation-delay: -3.2s">❅</span>
    <span class="snow-dot left-[32%] top-[6%]" style="animation-delay: -8.4s"></span>
    <span class="left-[37%] top-[39%]" style="animation-delay: -5.6s">❅</span>
    <span class="left-[43%] top-[4%]" style="animation-delay: -6.5s">❄&#xfe0e;</span>
    <span class="snow-dot left-[50%] top-[32%]" style="animation-delay: -2.2s"></span>
    <span class="snow-dot left-[54%] top-[12%]" style="animation-delay: -7.4s"></span>
    <span class="left-[58%] top-[45%]" style="animation-delay: -1.4s">❅</span>
    <span class="left-[64%] top-[26%]" style="animation-delay: -4.1s">❄&#xfe0e;</span>
    <span class="snow-dot left-[70%] top-[47%]" style="animation-delay: -3.9s"></span>
    <span class="left-[74%] top-[18%]" style="animation-delay: -8.6s">❄&#xfe0e;</span>
    <span class="snow-dot left-[81%] top-[30%]" style="animation-delay: -7.8s"></span>
    <span class="left-[88%] top-[35%]" style="animation-delay: -5.1s">❅</span>
    <span class="snow-dot left-[95%] top-[8%]" style="animation-delay: -3.4s"></span>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{ active: boolean }>();

const snowEnabled = ref(true);
</script>

<style scoped>
.seasonal-snow {
  height: min(70vh, 32rem);
}

.seasonal-snow span {
  position: absolute;
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
  filter: drop-shadow(0 1px 1px #0003);
  opacity: 0;
  animation: seasonal-snowfall 10s linear infinite;
}

.seasonal-snow span:nth-child(even) {
  font-size: 1rem;
}

.snow-dot {
  width: 0.3rem;
  height: 0.3rem;
  border-radius: 50%;
  background: #fff;
}

@keyframes seasonal-snowfall {
  0% {
    transform: translate(-8px, -12px) rotate(-15deg);
  }
  8%,
  92% {
    opacity: 1;
  }
  100% {
    transform: translate(14px, 14rem) rotate(20deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .seasonal-snow {
    display: none;
  }
}
</style>
