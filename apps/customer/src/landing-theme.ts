import { createApp, h, ref } from 'vue';
import { useRestaurantStore } from './stores/restaurant';

const badgeHost = document.getElementById('landing-seasonal-badge');
const calendarHost = document.getElementById('landing-business-calendar');

if (badgeHost || calendarHost) {
  void useRestaurantStore().fetchInfo();
}

if (badgeHost) {
  void import('./components/seasonal/SeasonalDecorations.vue').then(
    ({ default: SeasonalDecorations }) => {
      createApp(SeasonalDecorations, { overlayTarget: '#landing-seasonal-overlay' }).mount(
        badgeHost
      );
    }
  );
}

if (calendarHost) {
  void import('./components/BusinessCalendar.vue').then(({ default: BusinessCalendar }) => {
    const page = document.documentElement;
    const locale = ref<'ja' | 'en'>('ja');
    const updateLocale = () => {
      locale.value = page.lang === 'en' ? 'en' : 'ja';
    };
    updateLocale();
    new MutationObserver(updateLocale).observe(page, { attributeFilter: ['lang'] });
    createApp({ render: () => h(BusinessCalendar, { locale: locale.value }) }).mount(calendarHost);
  });
}
