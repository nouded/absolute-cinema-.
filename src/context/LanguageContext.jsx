import { createContext, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n/i18n';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const { i18n: i18nInstance } = useTranslation();
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('i18nextLng') || 'en';
  });

  const changeLanguage = (lng) => {
    i18nInstance.changeLanguage(lng);
    setLang(lng);
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
  };

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}