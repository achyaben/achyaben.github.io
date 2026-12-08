import { createApp } from 'vue';
import { useRestaurantStore } from './stores/restaurant';

const badgeHost = document.getElementById('landing-seasonal-badge');
if (badgeHost) {
  void useRestaurantStore().fetchInfo();
  void import('./components/seasonal/SeasonalDecorations.vue').then(
    ({ default: SeasonalDecorations }) => {
      createApp(SeasonalDecorations, { overlayTarget: '#landing-seasonal-overlay' }).mount(
        badgeHost
      );
    }
  );
}
