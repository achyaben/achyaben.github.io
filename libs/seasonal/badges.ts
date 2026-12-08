import type { Component } from 'vue';
import SantaHat from './SantaHat.vue';

export const CHRISTMAS_THEME = 'christmas';

export const seasonalBadges = new Map<string, Component>([[CHRISTMAS_THEME, SantaHat]]);
