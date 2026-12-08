import type { Component } from 'vue';
import { CHRISTMAS_THEME } from '../../../../../libs/seasonal/badges';
import SantaHat from '../../../../../libs/seasonal/SantaHat.vue';
import ChristmasSnow from './ChristmasSnow.vue';

export const seasonalThemes = new Map<string, { badge: Component; overlay: Component }>([
  [CHRISTMAS_THEME, { badge: SantaHat, overlay: ChristmasSnow }],
]);
