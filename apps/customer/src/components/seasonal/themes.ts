import type { Component } from 'vue';
import ChristmasSnow from './ChristmasSnow.vue';
import SantaHat from './SantaHat.vue';

export const seasonalThemes = new Map<string, { badge: Component; overlay: Component }>([
  ['christmas', { badge: SantaHat, overlay: ChristmasSnow }],
]);
