
const translations = {
  en: {
    title: "Forex Academy Afghanistan",
    welcome: "Learn Forex Trading Step by Step",
    courses: "Trading Courses",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    risk: "Risk Management",
    description: "Learn to protect your capital before learning to make profits.",
    back: "Back to Academy",
    backCourse: "Back to Courses",
    lesson: "Lesson",
    start: "Start Lesson",
    coming: "Lessons for this level are being prepared.",
    objective: "Learning Objectives",
    explanation: "Explanation",
    example: "Practical Example",
    vocabulary: "Key Vocabulary",
    quiz: "Knowledge Check",
    check: "Check Answer",
    correct: "Correct! Well done.",
    incorrect: "Not quite. Review the lesson and try again.",
    next: "Next Lesson",
    previous: "Previous Lesson",
    lessons: "Beginner Lessons",
    lesson1Title: "What Is Forex Trading?",
    lesson2Title: "Currency Pairs and How They Work",
    l1Objective: "Understand what Forex is, why currencies are traded, and how currency pairs work.",
    l1Explanation: "Forex stands for Foreign Exchange. It is the global marketplace where currencies are exchanged. Traders buy one currency while selling another. Currency prices change because of economic conditions, interest rates, political events, and market demand.",
    l1Example: "Imagine EUR/USD is quoted at 1.1000. This means one euro is worth 1.10 US dollars. If the euro becomes stronger against the dollar, the EUR/USD exchange rate may rise. If it becomes weaker, the rate may fall.",
    l1Vocabulary: "Forex: Foreign exchange market. | Currency pair: Two currencies quoted against each other. | Exchange rate: The price of one currency expressed in another currency.",
    l1Question: "What does Forex trading involve?",
    l1Option1: "Buying and selling currencies",
    l1Option2: "Buying houses",
    l1Option3: "Trading company shares only",
    l1Answer: "Forex means foreign exchange. It involves buying one currency and selling another.",
    l2Objective: "Identify the base currency and quote currency and understand how to read a currency pair.",
    l2Explanation: "Forex currencies are traded in pairs. A currency pair contains two currencies separated by a slash. The first currency is called the base currency. The second is called the quote currency. The exchange rate tells you how much of the quote currency is needed to buy one unit of the base currency.",
    l2Example: "Suppose EUR/USD is 1.0850. EUR is the base currency and USD is the quote currency. This means one euro costs 1.0850 US dollars. If the rate rises to 1.0950, one euro costs more dollars than before.",
    l2Vocabulary: "Base currency: The first currency in a pair. | Quote currency: The second currency in a pair. | Currency pair: Two currencies traded against each other.",
    l2Question: "In GBP/USD, which currency is the base currency?",
    l2Option1: "GBP",
    l2Option2: "USD",
    l2Option3: "Both currencies",
    l2Answer: "GBP is the base currency because it appears first in the pair. USD is the quote currency.",
  },

  fa: {
    title: "آکادمی فارکس افغانستان",
    welcome: "معامله‌گری فارکس را گام‌به‌گام بیاموزید",
    courses: "دوره‌های معاملاتی",
    beginner: "مبتدی",
    intermediate: "متوسط",
    advanced: "پیشرفته",
    risk: "مدیریت ریسک",
    description: "قبل از یادگیری سودآوری، محافظت از سرمایه خود را بیاموزید.",
    back: "بازگشت به آکادمی",
    backCourse: "بازگشت به دوره‌ها",
    lesson: "درس",
    start: "شروع درس",
    coming: "درس‌های این سطح در حال آماده‌سازی است.",
    objective: "اهداف یادگیری",
    explanation: "توضیحات",
    example: "مثال عملی",
    vocabulary: "واژگان کلیدی",
    quiz: "آزمون دانسته‌ها",
    check: "بررسی پاسخ",
    correct: "آفرین! پاسخ شما درست است.",
    incorrect: "پاسخ درست نیست. درس را دوباره مرور کنید.",
    next: "درس بعدی",
    previous: "درس قبلی",
    lessons: "درس‌های سطح مبتدی",
    lesson1Title: "فارکس چیست؟",
    lesson2Title: "جفت‌ارزها و چگونگی کارکرد آن‌ها",
    l1Objective: "با مفهوم فارکس، دلیل معامله ارزها و چگونگی کارکرد جفت‌ارزها آشنا شوید.",
    l1Explanation: "فارکس مخفف تبادل ارز خارجی است. این بازار جهانی جایی است که ارزهای مختلف با یکدیگر مبادله می‌شوند. معامله‌گران یک ارز را می‌خرند و هم‌زمان ارز دیگری را می‌فروشند. قیمت ارزها تحت تأثیر شرایط اقتصادی، نرخ بهره، رویدادهای سیاسی و تقاضای بازار تغییر می‌کند.",
    l1Example: "فرض کنید نرخ EUR/USD برابر با 1.1000 باشد. یعنی یک یورو برابر با 1.10 دالر امریکایی است. اگر یورو در برابر دالر قوی‌تر شود، ممکن است نرخ این جفت‌ارز افزایش یابد.",
    l1Vocabulary: "فارکس: بازار تبادل ارز خارجی. | جفت‌ارز: دو ارزی که در برابر یکدیگر قیمت‌گذاری می‌شوند. | نرخ تبادله: ارزش یک ارز در برابر ارز دیگر.",
    l1Question: "معامله فارکس شامل چه چیزی است؟",
    l1Option1: "خرید و فروش ارزها",
    l1Option2: "خرید خانه",
    l1Option3: "فقط معامله سهام شرکت‌ها",
    l1Answer: "فارکس به معنای تبادل ارز خارجی است. در آن یک ارز خریداری و ارز دیگری فروخته می‌شود.",
    l2Objective: "ارز پایه و ارز مظنه را تشخیص دهید و روش خواندن یک جفت‌ارز را یاد بگیرید.",
    l2Explanation: "در فارکس ارزها به شکل جفت معامله می‌شوند. یک جفت‌ارز از دو ارز تشکیل شده که با علامت اسلش از هم جدا می‌شوند. ارز اول را ارز پایه و ارز دوم را ارز مظنه می‌نامند. نرخ تبادله نشان می‌دهد برای خرید یک واحد ارز پایه، چه مقدار از ارز دوم لازم است.",
    l2Example: "فرض کنید نرخ EUR/USD برابر با 1.0850 باشد. EUR ارز پایه و USD ارز مظنه است. یعنی برای خرید یک یورو به 1.0850 دالر امریکایی نیاز دارید. اگر نرخ به 1.0950 برسد، خرید یک یورو نسبت به قبل دالر بیشتری می‌خواهد.",
    l2Vocabulary: "ارز پایه: اولین ارز در یک جفت‌ارز. | ارز مظنه: دومین ارز در یک جفت‌ارز. | جفت‌ارز: دو ارزی که در برابر یکدیگر معامله می‌شوند.",
    l2Question: "در جفت‌ارز GBP/USD کدام ارز، ارز پایه است؟",
    l2Option1: "GBP",
    l2Option2: "USD",
    l2Option3: "هر دو ارز",
    l2Answer: "GBP ارز پایه است، زیرا در جایگاه اول قرار دارد. USD ارز مظنه است.",
  },

  ps: {
    title: "د افغانستان فارکس اکاډمي",
    welcome: "د فارکس سوداګري ګام په ګام زده کړئ",
    courses: "د سوداګرۍ کورسونه",
    beginner: "پیل کوونکی",
    intermediate: "منځنۍ کچه",
    advanced: "پرمختللی",
    risk: "د خطر مدیریت",
    description: "د ګټې له زده کړې مخکې د خپلې پانګې ساتنه زده کړئ.",
    back: "اکاډمۍ ته بېرته",
    backCourse: "کورسونو ته بېرته",
    lesson: "درس",
    start: "درس پیل کړئ",
    coming: "د دې کچې درسونه د چمتو کېدو په حال کې دي.",
    objective: "د زده کړې موخې",
    explanation: "تشریح",
    example: "عملي بېلګه",
    vocabulary: "مهمې کلمې",
    quiz: "د پوهې ازموینه",
    check: "ځواب وګورئ",
    correct: "آفرین! ستاسو ځواب سم دی.",
    incorrect: "ځواب سم نه دی. درس بیا ولولئ.",
    next: "بل درس",
    previous: "مخکینی درس",
    lessons: "د پیل کچې درسونه",
    lesson1Title: "فارکس څه شی دی؟",
    lesson2Title: "د اسعارو جوړې او د هغوی کار",
    l1Objective: "د فارکس پېژندنه، د اسعارو د سوداګرۍ لاملونه او د اسعارو د جوړو جوړښت درک کړئ.",
    l1Explanation: "فارکس د بهرنیو اسعارو د تبادلې لنډ نوم دی. دا نړیوال بازار دی چې پکې بېلابېل اسعار تبادله کېږي. سوداګر یو اسعار اخلي او بل اسعار پلوري. د اسعارو بیې د اقتصادي شرایطو، سود نرخونو، سیاسي پېښو او د بازار د غوښتنې له امله بدلېږي.",
    l1Example: "فرض کړئ چې د EUR/USD نرخ 1.1000 وي. دا معنا لري چې یو یورو د 1.10 امریکایي ډالرو ارزښت لري. که یورو د ډالر په پرتله پیاوړی شي، د دې جوړې نرخ لوړېدای شي.",
    l1Vocabulary: "فارکس: د بهرنیو اسعارو بازار. | د اسعارو جوړه: دوه اسعار چې د یو بل په مقابل کې قیمت لري. | د تبادلې نرخ: د یوه اسعارو ارزښت د بل اسعارو په مقابل کې.",
    l1Question: "د فارکس سوداګري څه شی ده؟",
    l1Option1: "د اسعارو پېر او پلور",
    l1Option2: "د کورونو پېرودل",
    l1Option3: "یوازې د شرکتونو د ونډو سوداګري",
    l1Answer: "فارکس د بهرنیو اسعارو د تبادلې بازار دی. په دې بازار کې یو اسعار اخیستل کېږي او بل پلورل کېږي.",
    l2Objective: "اصلي اسعار او د نرخ اسعار وپېژنئ او زده کړئ چې د اسعارو جوړه څنګه ولوستل شي.",
    l2Explanation: "په فارکس کې اسعار د جوړو په بڼه معامله کېږي. د اسعارو جوړه له دوو اسعارو جوړه وي چې د سلاش نښه یې سره بېلوي. لومړی اسعار اصلي اسعار بلل کېږي او دویم اسعار د نرخ اسعار دي. د تبادلې نرخ ښيي چې د اصلي اسعارو د یوې واحدې د اخیستلو لپاره د دویم اسعارو څومره مقدار ته اړتیا ده.",
    l2Example: "فرض کړئ چې د EUR/USD نرخ 1.0850 وي. EUR اصلي اسعار دي او USD د نرخ اسعار دي. دا معنا لري چې د یو یورو د اخیستلو لپاره 1.0850 امریکایي ډالر پکار دي. که نرخ 1.0950 ته لوړ شي، نو د یو یورو اخیستل ډېر ډالر غواړي.",
    l2Vocabulary: "اصلي اسعار: د جوړې لومړی اسعار. | د نرخ اسعار: د جوړې دویم اسعار. | د اسعارو جوړه: دوه اسعار چې د یو بل په مقابل کې معامله کېږي.",
    l2Question: "په GBP/USD کې کوم اسعار اصلي اسعار دي؟",
    l2Option1: "GBP",
    l2Option2: "USD",
    l2Option3: "دواړه اسعار",
    l2Answer: "GBP اصلي اسعار دي، ځکه چې د جوړې په لومړي ځای کې راځي. USD د نرخ اسعار دي.",
  }
};

let currentLanguage = "en";
let currentCourse = "";
let currentScreen = "home";
let currentLesson = 1;

function words() {
  return translations[currentLanguage] || translations.en;
}

function changeLanguage(language) {
  currentLanguage = translations[language] ? language : "en";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir =
    currentLanguage === "en" ? "ltr" : "rtl";

  const t = words();

  document.getElementById("app-title").textContent = t.title;
  document.getElementById("welcome").textContent = t.welcome;
  document.getElementById("courses-title").textContent = t.courses;
  document.getElementById("beginner").textContent = t.beginner;
  document.getElementById("intermediate").textContent = t.intermediate;
  document.getElementById("advanced").textContent = t.advanced;
  document.getElementById("risk-title").textContent = t.risk;
  document.getElementById("risk-description").textContent = t.description;

  if (currentScreen === "course") openCourse(currentCourse);
  if (currentScreen === "lesson") openLesson(currentLesson);
}

function showScreen(screen) {
  document.getElementById("home").style.display =
    screen === "home" ? "block" : "none";
  document.getElementById("course").style.display =
    screen === "course" ? "block" : "none";
  document.getElementById("lesson").style.display =
    screen === "lesson" ? "block" : "none";

  currentScreen = screen;
}

function openCourse(level) {
  currentCourse = level;
  const t = words();

  let content = `<section><h2>${t[level]}</h2>`;

  if (level === "beginner") {
    content += `
      <h3>${t.lessons}</h3>
      <p>${t.lesson} 1: ${t.lesson1Title}</p>
      <button onclick="openLesson(1)">${t.start}</button>
      <p>${t.lesson} 2: ${t.lesson2Title}</p>
      <button onclick="openLesson(2)">${t.start}</button>
    `;
  } else {
    content += `<p>${t.coming}</p>`;
  }

  content += `</section><button onclick="goHome()">${t.back}</button>`;

  document.getElementById("course").innerHTML = content;
  showScreen("course");
}

function openLesson(number) {
  currentLesson = number;
  const t = words();

  const lessonData = number === 1
    ? {
        title: t.lesson1Title,
        objective: t.l1Objective,
        explanation: t.l1Explanation,
        example: t.l1Example,
        vocabulary: t.l1Vocabulary,
        question: t.l1Question,
        options: [t.l1Option1, t.l1Option2, t.l1Option3],
        answer: t.l1Answer
      }
    : {
        title: t.lesson2Title,
        objective: t.l2Objective,
        explanation: t.l2Explanation,
        example: t.l2Example,
        vocabulary: t.l2Vocabulary,
        question: t.l2Question,
        options: [t.l2Option1, t.l2Option2, t.l2Option3],
        answer: t.l2Answer
      };

  document.getElementById("lesson").innerHTML = `
    <section>
      <h2>${t.lesson} ${number}: ${lessonData.title}</h2>
      <h3>${t.objective}</h3>
      <p>${lessonData.objective}</p>
      <h3>${t.explanation}</h3>
      <p>${lessonData.explanation}</p>
      <h3>${t.example}</h3>
      <p>${lessonData.example}</p>
      <h3>${t.vocabulary}</h3>
      <p>${lessonData.vocabulary.replaceAll("|", "<br>")}</p>
    </section>

    <section>
      <h2>${t.quiz}</h2>
      <p>${lessonData.question}</p>

      ${lessonData.options.map((option, index) => `
        <label class="quiz-option">
          <input type="radio" name="answer" value="${index === 0 ? "correct" : "wrong"}">
          ${option}
        </label>
      `).join("")}

      <button onclick="checkAnswer()">${t.check}</button>
      <p id="quiz-result"></p>
      <p>${lessonData.answer}</p>
    </section>

    ${number === 1
      ? `<button onclick="openLesson(2)">${t.next}</button>`
      : `<button onclick="openLesson(1)">${t.previous}</button>`
    }

    <button onclick="openCourse(currentCourse)">${t.backCourse}</button>
    <button onclick="goHome()">${t.back}</button>
  `;

  showScreen("lesson");
}

function checkAnswer() {
  const selected = document.querySelector('input[name="answer"]:checked');
  const result = document.getElementById("quiz-result");

  if (!selected) {
    result.textContent = words().incorrect;
    return;
  }

  result.textContent =
    selected.value === "correct"
      ? words().correct
      : words().incorrect;
}

function goHome() {
  currentCourse = "";
  showScreen("home");
}
