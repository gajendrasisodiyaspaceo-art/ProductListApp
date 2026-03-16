import { useCallback, useEffect } from 'react';
import { Alert, I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNRestart from 'react-native-restart';
import i18n, { LANGUAGES, LanguageCode } from '../i18n';

const STORAGE_KEY = '@app_language';

/**
 * Loads saved language from AsyncStorage and applies it on startup.
 * Call this once in App.tsx before rendering.
 */
export const loadSavedLanguage = async (): Promise<void> => {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY);
    if (saved && saved in LANGUAGES) {
      await i18n.changeLanguage(saved);
      const isRTL = LANGUAGES[saved as LanguageCode].isRTL;
      if (I18nManager.isRTL !== isRTL) {
        I18nManager.forceRTL(isRTL);
      }
    }
  } catch (_) {
    // Silently fall back to default
  }
};

/**
 * Hook for switching language with RTL support.
 */
const useAppLanguage = () => {
  const currentLang = i18n.language as LanguageCode;

  const changeLanguage = useCallback(async (lang: LanguageCode) => {
    if (lang === currentLang) return;

    const willChangeDirection =
      LANGUAGES[lang].isRTL !== LANGUAGES[currentLang]?.isRTL;

    // Save to storage first
    await AsyncStorage.setItem(STORAGE_KEY, lang);

    if (willChangeDirection) {
      // RTL change needs a restart
      Alert.alert(
        i18n.t('language.restart'),
        i18n.t('language.restartMsg'),
        [
          {
            text: i18n.t('language.cancel'),
            style: 'cancel',
            onPress: async () => {
              // Revert storage if user cancels
              await AsyncStorage.setItem(STORAGE_KEY, currentLang);
            },
          },
          {
            text: i18n.t('language.restartBtn'),
            style: 'destructive',
            onPress: () => {
              I18nManager.forceRTL(LANGUAGES[lang].isRTL);
              RNRestart.restart();
            },
          },
        ],
      );
    } else {
      // Same direction — just switch language, no restart needed
      await i18n.changeLanguage(lang);
    }
  }, [currentLang]);

  return { currentLang, changeLanguage };
};

export default useAppLanguage;
