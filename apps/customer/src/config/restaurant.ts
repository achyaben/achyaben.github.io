import { DEFAULT_BUSINESS_DAYS } from '../../../../libs/restaurant/calendar';
import { DEFAULT_SEASONAL_MENU } from '../../../../libs/seasonal/menu';

export const RESTAURANT_INFO = {
  name: '炭火焼鳥＆インドカレーあちゃー',
  address: {
    postal: '〒134-0085',
    prefecture: '東京都',
    city: '江戸川区',
    line1: '南葛西5-13-10',
    googleMapUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4242.804609032754!2d139.8739693!3d35.64590059999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60187da42defed25%3A0x22c78ff2f47537b2!2z54Kt54Gr54S86bOlJuOCpOODs-ODieOCq-ODrOODvOOBguOBoeOCg-ODvA!5e1!3m2!1sen!2sjp!4v1770808200764!5m2!1sen!2sjp',
  },
  app_name: 'あちゃー',
  phone: '03-6808-8274',
  email: 'tanka.yakitori.achya[at]gmail.com',
  calendar_link:
    'https://calendar.google.com/calendar/embed?src=tanka.yakitori.achya%40gmail.com&ctz=Asia%2FTokyo',
  recovery_form:
    'https://docs.google.com/forms/d/e/1FAIpQLSduEsg7JOvwWQcrDDr2kgqVqA32Vb2oHGxUvb-dK7bsv0HQ2A/viewform',
  sns: {
    instagram: '',
    x: '',
    facebook: '',
    line: '@928fpuvz',
    tiktok: '',
    youtube: '',
    google: 'https://share.google/GjYOLj01hlTGCVhGh',
  },
  hours: {
    open: 10,
    close: 20,
    orderDeadline: 20,
    minAdvanceTime: 30,
    maxAdvanceDays: 14,
    businessDays: DEFAULT_BUSINESS_DAYS,
    holidays: [],
    specialDays: [],
  },
  delivery_hours: {
    start: '',
    end: '',
  },
  delivery_disabled_dates: [],
  seasonal_menu: DEFAULT_SEASONAL_MENU,
  banners: [],
};
