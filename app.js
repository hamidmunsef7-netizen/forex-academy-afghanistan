
const translations = {
  en: {
    title: "Forex Academy Afghanistan",
    welcome: "Learn Forex Trading Step by Step",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    risk: "Risk Management",
    description: "Learn to protect your capital before learning to make profits."
  },
  fa: {
    title: "آکادمی فارکس افغانستان",
    welcome: "معامله‌گری فارکس را گام‌به‌گام بیاموزید",
    beginner: "مبتدی",
    intermediate: "متوسط",
    advanced: "پیشرفته",
    risk: "مدیریت ریسک",
    description: "قبل از یادگیری سود، محافظت از سرمایه را بیاموزید."
  },
  ps: {
    title: "د افغانستان فارکس اکاډمي",
    welcome: "د فارکس سوداګري ګام په ګام زده کړئ",
    beginner: "پیل کوونکی",
    intermediate: "منځنۍ کچه",
    advanced: "پرمختللی",
    risk: "د خطر مدیریت",
    description: "د ګټې له زده کړې مخکې د خپلې پانګې ساتنه زده کړئ."
  }
};

function changeLanguage(language) {
  const words = translations[language] || translations.en;

  document.getElementById("app-title").textContent = words.title;
  document.getElementById("welcome").textContent = words.welcome;
  document.getElementById("beginner").textContent = words.beginner;
  document.getElementById("intermediate").textContent = words.intermediate;
  document.getElementById("advanced").textContent = words.advanced;
  document.getElementById("risk-title").textContent = words.risk;
  document.getElementById("risk-description").textContent = words.description;

  document.documentElement.lang = language;
  document.documentElement.dir =
    language === "fa" || language === "ps" ? "rtl" : "ltr";
}
