import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';

import th from './th.json';
import en from './en.json';

const LANGUAGE_KEY = '@kohtfit_language';

const resources = {
  th: { translation: th },
  en: { translation: en },
};

// Get device language or default to Thai
const getDefaultLanguage = () => {
  const deviceLang = Localization.getLocales()[0]?.languageCode;
  return deviceLang === 'th' ? 'th' : 'en';
};

// Initialize i18n
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getDefaultLanguage(),
    fallbackLng: 'th',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

// Load saved language preference
export const loadSavedLanguage = async () => {
  try {
    const savedLang = await AsyncStorage.getItem(LANGUAGE_KEY);
    if (savedLang && (savedLang === 'th' || savedLang === 'en')) {
      i18n.changeLanguage(savedLang);
    }
  } catch (error) {
    console.error('Error loading language:', error);
  }
};

// Save language preference
export const setLanguage = async (lang: 'th' | 'en') => {
  try {
    await AsyncStorage.setItem(LANGUAGE_KEY, lang);
    i18n.changeLanguage(lang);
  } catch (error) {
    console.error('Error saving language:', error);
  }
};

export default i18n;
