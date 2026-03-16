import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en';
import ar from './locales/ar';
import hi from './locales/hi';

export const LANGUAGES = {
  en: { label: 'English', flag: '🇬🇧', isRTL: false },
  ar: { label: 'العربية', flag: '🇸🇦', isRTL: true  },
  hi: { label: 'हिंदी',   flag: '🇮🇳', isRTL: false },
} as const;

export type LanguageCode = keyof typeof LANGUAGES;

i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v3',
    resources: {
      en: { translation: en },
      ar: { translation: ar },
      hi: { translation: hi },
    },
    lng:          'en',
    fallbackLng:  'en',
    interpolation: { escapeValue: false },
  });

export default i18n;
