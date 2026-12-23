<template>
  <div class="min-h-screen bg-gray-50 pb-20">
    <header class="sticky top-0 bg-white shadow-sm z-50">
      <div class="container mx-auto px-4 py-4 flex items-center justify-between">
        <div class="flex items-center">
          <button
            type="button"
            aria-label="戻る"
            class="text-gray-600 hover:text-gray-900 mr-4"
            @click="$router.back()"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <h1 class="text-lg font-bold">営業カレンダー</h1>
        </div>
      </div>
    </header>

    <div class="mx-auto max-w-xl px-4 py-6">
      <BusinessCalendar />
    </div>
  </div>
</template>

<script setup lang="ts">
import BusinessCalendar from '../components/BusinessCalendar.vue';
</script>
