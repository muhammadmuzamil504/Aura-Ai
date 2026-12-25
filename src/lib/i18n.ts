import type { Language } from '@/src/types';

export interface TranslationStrings {
  brand: string;
  navHome: string;
  navAbout: string;
  navCourses: string;
  navTeachers: string;
  navPricing: string;
  navContact: string;
  login: string;
  register: string;
  bookTrial: string;
  exploreCourses: string;
  dashboard: string;
  signOut: string;
  heroHeading: string;
  heroSubtitle: string;
  heroTrustNote: string;
  whyChooseTitle: string;
  featuredCoursesTitle: string;
  howItWorksTitle: string;
  teachersTitle: string;
  pricingTitle: string;
  testimonialsTitle: string;
  faqTitle: string;
  ctaHeading: string;
  ctaSubtitle: string;
  simulationNotice: string;
  footerCopyright: string;
  english: string;
  urdu: string;
}

export const translations: Record<Language, TranslationStrings> = {
  en: {
    brand: 'Al-Noor',
    navHome: 'Home',
    navAbout: 'About',
    navCourses: 'Courses',
    navTeachers: 'Teachers',
    navPricing: 'Pricing',
    navContact: 'Contact',
    login: 'Login',
    register: 'Register',
    bookTrial: 'Book Free Trial',
    exploreCourses: 'Explore Courses',
    dashboard: 'Dashboard',
    signOut: 'Sign Out',
    heroHeading: 'Learn Quran Online with Expert Teachers',
    heroSubtitle:
      'Structured one-on-one live Quran classes for children, teenagers, and adults in Pakistan and around the world. Learn Noorani Qaida, Tajweed, Hifz, Translation, and Tafseer from qualified male and female tutors.',
    heroTrustNote: 'Flexible schedules in PKT, GMT, GST, and EST · 3-day free trial assessment · Male and female teachers',
    whyChooseTitle: 'Thoughtful education built for consistency and clarity',
    featuredCoursesTitle: 'Featured Quran & Islamic Studies courses',
    howItWorksTitle: 'Begin your Quran journey in three calm steps',
    teachersTitle: 'Meet our qualified Quran teachers',
    pricingTitle: 'Simple monthly plans in PKR and USD',
    testimonialsTitle: 'Trusted by families across Pakistan and abroad',
    faqTitle: 'Frequently asked questions',
    ctaHeading: 'Schedule your complimentary evaluation class',
    ctaSubtitle:
      'Meet your assigned teacher in a relaxed 30-minute session, review your learning goals, and receive a personalized study plan.',
    simulationNotice: 'Frontend demonstration: bookings, authentication, and dashboard records are stored locally in your browser.',
    footerCopyright: '© 2026 Al-Noor Quran Academy. All rights reserved.',
    english: 'EN',
    urdu: 'اردو',
  },
  ur: {
    brand: 'النور',
    navHome: 'ہوم',
    navAbout: 'تعارف',
    navCourses: 'کورسز',
    navTeachers: 'اساتذہ',
    navPricing: 'فیس پلان',
    navContact: 'رابطہ',
    login: 'لاگ ان',
    register: 'رجسٹریشن',
    bookTrial: 'مفت ٹرائل بک کریں',
    exploreCourses: 'کورسز دیکھیں',
    dashboard: 'ڈیش بورڈ',
    signOut: 'لاگ آؤٹ',
    heroHeading: 'ماہر اساتذہ سے آن لائن قرآن سیکھیں',
    heroSubtitle:
      'پاکستان اور دنیا بھر کے بچوں، نوجوانوں اور بڑوں کے لیے انفرادی آن لائن قرآن کلاسز۔ نورانی قاعدہ، تجوید، حفظ، ترجمہ اور تفسیر ماہر مرد و خواتین اساتذہ سے سیکھیں۔',
    heroTrustNote: 'پاکستانی اور عالمی اوقات کے مطابق لچکدار شیڈول · تین دن کا مفت ٹرائل · مرد و خواتین اساتذہ',
    whyChooseTitle: 'مستقل مزاجی اور وضاحت کے ساتھ معیاری تعلیم',
    featuredCoursesTitle: 'نمایاں قرآن و اسلامی تعلیمات کے کورسز',
    howItWorksTitle: 'تین آسان مراحل میں قرآن سیکھنے کا آغاز کریں',
    teachersTitle: 'ہمارے مستند قرآن اساتذہ سے ملیں',
    pricingTitle: 'پاکستانی روپے اور ڈالر میں سادہ ماہانہ پیکجز',
    testimonialsTitle: 'پاکستان اور بیرونِ ملک خاندانوں کا اعتماد',
    faqTitle: 'عام پوچھے گئے سوالات',
    ctaHeading: 'اپنی مفت تعارفی کلاس کا وقت مقرر کریں',
    ctaSubtitle:
      'تیس منٹ کی پرسکون کلاس میں اپنے استاد سے ملیں، تعلیمی مقاصد طے کریں اور ذاتی تعلیمی منصوبہ حاصل کریں۔',
    simulationNotice: 'فرنٹ اینڈ ڈیمو: بکنگ، لاگ ان اور ڈیش بورڈ کا ڈیٹا آپ کے براؤزر میں مقامی طور پر محفوظ ہوتا ہے۔',
    footerCopyright: '© 2026 النور قرآن اکیڈمی۔ جملہ حقوق محفوظ ہیں۔',
    english: 'EN',
    urdu: 'اردو',
  },
};
