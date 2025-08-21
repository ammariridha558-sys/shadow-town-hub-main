import { useState, useEffect } from 'react';

type Language = 'ar' | 'en';

export function useLanguage() {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    // Get from localStorage or default to Arabic
    const saved = localStorage.getItem('shadow-town-lang') as Language;
    if (saved && ['ar', 'en'].includes(saved)) {
      setLanguage(saved);
    }
    
    // Set document direction
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    const newLang = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
    localStorage.setItem('shadow-town-lang', newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  return {
    language,
    toggleLanguage,
    isRTL: language === 'ar',
    isLTR: language === 'en'
  };
}