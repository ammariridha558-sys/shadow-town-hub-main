import { useLanguage } from './useLanguage';

interface Translations {
  [key: string]: {
    ar: string;
    en: string;
  };
}

const translations: Translations = {
  // Header
  'header.home': { ar: 'الرئيسية', en: 'Home' },
  'header.rules': { ar: 'القوانين', en: 'Rules' },
  'header.store': { ar: 'المتجر', en: 'Store' },
  'header.applications': { ar: 'التقديمات', en: 'Applications' },
  'header.news': { ar: 'الأخبار', en: 'News' },
  'header.support': { ar: 'الدعم', en: 'Support' },
  'header.copyIP': { ar: 'نسخ IP', en: 'Copy IP' },
  'header.joinDiscord': { ar: 'دخول الديسكورد', en: 'Join Discord' },
  
  // Hero Section
  'hero.title': { ar: 'مرحباً بك في Shadow Town', en: 'Welcome to Shadow Town' },
  'hero.subtitle': { ar: 'أفضل تجربة FiveM في الشرق الأوسط', en: 'The Best FiveM Experience in the Middle East' },
  'hero.playersOnline': { ar: 'لاعب متصل', en: 'Players Online' },
  'hero.serverStatus': { ar: 'حالة السيرفر', en: 'Server Status' },
  'hero.online': { ar: 'متصل', en: 'Online' },
  'hero.offline': { ar: 'غير متصل', en: 'Offline' },
  
  // Quick Actions
  'quickActions.rules': { ar: 'القوانين', en: 'Rules' },
  'quickActions.store': { ar: 'المتجر', en: 'Store' },
  'quickActions.apply': { ar: 'التقديمات', en: 'Apply' },
  'quickActions.news': { ar: 'الأخبار', en: 'News' },
  
  // Why Choose Us
  'whyUs.title': { ar: 'لماذا تختار Shadow Town؟', en: 'Why Choose Shadow Town?' },
  'whyUs.feature1.title': { ar: 'تجربة واقعية', en: 'Realistic Experience' },
  'whyUs.feature1.desc': { ar: 'محاكاة كاملة للحياة الواقعية مع نظام اقتصادي متطور', en: 'Complete real-life simulation with advanced economic system' },
  'whyUs.feature2.title': { ar: 'مجتمع نشط', en: 'Active Community' },
  'whyUs.feature2.desc': { ar: 'مجتمع عربي نشط ومتفاعل على مدار الساعة', en: 'Active Arabic community engaged 24/7' },
  'whyUs.feature3.title': { ar: 'دعم مستمر', en: 'Continuous Support' },
  'whyUs.feature3.desc': { ar: 'فريق دعم متاح دائماً لمساعدتك في أي وقت', en: 'Support team always available to help you anytime' },
  
  // Gallery
  'gallery.title': { ar: 'صور من داخل السيرفر', en: 'Server Screenshots' },
  
  // Footer
  'footer.quickLinks': { ar: 'روابط سريعة', en: 'Quick Links' },
  'footer.community': { ar: 'المجتمع', en: 'Community' },
  'footer.support': { ar: 'الدعم', en: 'Support' },
  'footer.copyright': { ar: 'جميع الحقوق محفوظة لـ Shadow Town', en: 'All rights reserved to Shadow Town' },
  
  // Common
  'common.loading': { ar: 'جاري التحميل...', en: 'Loading...' },
  'common.error': { ar: 'حدث خطأ', en: 'An error occurred' },
  'common.success': { ar: 'تم بنجاح', en: 'Success' },
  'common.cancel': { ar: 'إلغاء', en: 'Cancel' },
  'common.save': { ar: 'حفظ', en: 'Save' },
  'common.edit': { ar: 'تعديل', en: 'Edit' },
  'common.delete': { ar: 'حذف', en: 'Delete' },
  'common.search': { ar: 'بحث...', en: 'Search...' },
};

export function useTranslation() {
  const { language } = useLanguage();

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) {
      console.warn(`Translation key "${key}" not found`);
      return key;
    }
    return translation[language] || translation.en || key;
  };

  return { t };
}