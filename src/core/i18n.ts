import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "dashboard": "Dashboard",
      "add_run": "Add Run",
      "history": "History",
      "analytics": "Analytics",
      "goals": "Goals",
      "settings": "Settings",
      "welcome": "Welcome back",
      "recent_runs": "Recent Runs",
      "no_runs": "No runs recorded yet. Start running!",
      "distance": "Distance",
      "duration": "Duration",
      "pace": "Pace",
      "speed": "Speed",
      "date": "Date",
      "save": "Save",
      "cancel": "Cancel",
      "dark_mode": "Dark Mode",
      "language": "Language",
      "weekly_target": "Weekly Target",
      "streak": "Streak",
      "longest_streak": "Longest Streak",
      "days": "Days",
      "km": "km",
      "run_type": "Run Type",
      "easy": "Easy",
      "tempo": "Tempo",
      "intervals": "Intervals",
      "long_run": "Long Run",
      "race": "Race",
      "recovery": "Recovery",
      "walk_jog": "Walk/Jog",
      "rpe": "Perceived Effort (1-10)",
      "energy_level": "Energy Level",
      "mood": "Mood",
      "sleep_hours": "Sleep Hours",
      "weather": "Weather",
      "route": "Route Name",
      "notes": "Notes",
      "planned_completed": "Completed as Planned?",
      "fatigue_warning": "Warning: Load increased fast. Consider a recovery day.",
      "good_progress": "Great job! You are building consistency.",
      "readiness_hint": "Readiness Hint"
    }
  },
  ar: {
    translation: {
      "dashboard": "لوحة القيادة",
      "add_run": "إضافة ركضة",
      "history": "السجل",
      "analytics": "التحليلات",
      "goals": "الأهداف",
      "settings": "الإعدادات",
      "welcome": "أهلاً بعودتك",
      "recent_runs": "الركضات الأخيرة",
      "no_runs": "لم يتم تسجيل أي ركضة بعد. ابدأ الركض!",
      "distance": "المسافة",
      "duration": "المدة",
      "pace": "السرعة (Pace)",
      "speed": "السرعة (كم/س)",
      "date": "التاريخ",
      "save": "حفظ",
      "cancel": "إلغاء",
      "dark_mode": "الوضع الداكن",
      "language": "اللغة",
      "weekly_target": "الهدف الأسبوعي",
      "streak": "السلسلة",
      "longest_streak": "أطول سلسلة",
      "days": "أيام",
      "km": "كم",
      "run_type": "نوع الركضة",
      "easy": "سهل",
      "tempo": "إيقاع (Tempo)",
      "intervals": "فترات (Intervals)",
      "long_run": "ركضة طويلة",
      "race": "سباق",
      "recovery": "استشفاء",
      "walk_jog": "مشي/هرولة",
      "rpe": "الجهد المبذول (١-١٠)",
      "energy_level": "مستوى الطاقة",
      "mood": "المزاج",
      "sleep_hours": "ساعات النوم",
      "weather": "الطقس",
      "route": "اسم المسار",
      "notes": "ملاحظات",
      "planned_completed": "مكتمل كما خُطط له؟",
      "fatigue_warning": "تحذير: زاد الحمل بسرعة. فكر في يوم استشفاء.",
      "good_progress": "عمل رائع! أنت تبني الاستمرارية.",
      "readiness_hint": "مؤشر الاستعداد"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('app_language') || 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
