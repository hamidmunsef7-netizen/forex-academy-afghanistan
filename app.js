const ui = {
  en: {
    title:"Forex Academy Afghanistan", welcome:"Learn Forex Trading Step by Step",
    courses:"Trading Courses", beginner:"Beginner", intermediate:"Intermediate",
    advanced:"Advanced", risk:"Risk Management",
    description:"Protect your capital before seeking profits.",
    back:"Back to Academy", backCourse:"Back to Courses",
    lesson:"Lesson", start:"Start Lesson", coming:"Lessons for this level are being prepared.",
    objective:"Learning Objectives", explanation:"Explanation",
    example:"Practical Example", vocabulary:"Key Vocabulary",
    quiz:"Knowledge Check", check:"Check Answer",
    correct:"Correct! Well done.", incorrect:"Not quite. Review the lesson and try again.",
    next:"Next Lesson", previous:"Previous Lesson",
    lessons:"Beginner Lessons", progress:"Course Progress",
    complete:"Course Completed!", select:"Select an answer first.",
    finish:"You have completed the Beginner course!",
    intermediateLessons:"Intermediate Lessons", advancedLessons:"Advanced Lessons",
    riskLessons:"Risk Management Lessons", riskLessonsButton:"Risk Management Lessons",
    strategiesButton:"Popular Strategies", strategiesTitle:"Popular Trading Strategies",
    strategyRiskNote:"Risk Note"
  },
  fa: {
    title:"آکادمی فارکس افغانستان", welcome:"معامله‌گری فارکس را گام‌به‌گام بیاموزید",
    courses:"دوره‌های معاملاتی", beginner:"مبتدی", intermediate:"متوسط",
    advanced:"پیشرفته", risk:"مدیریت ریسک",
    description:"قبل از جستجوی سود، از سرمایه خود محافظت کنید.",
    back:"بازگشت به آکادمی", backCourse:"بازگشت به دوره‌ها",
    lesson:"درس", start:"شروع درس", coming:"درس‌های این سطح در حال آماده‌سازی است.",
    objective:"اهداف یادگیری", explanation:"توضیحات",
    example:"مثال عملی", vocabulary:"واژگان کلیدی",
    quiz:"آزمون دانسته‌ها", check:"بررسی پاسخ",
    correct:"آفرین! پاسخ درست است.", incorrect:"پاسخ درست نیست. درس را مرور کنید.",
    next:"درس بعدی", previous:"درس قبلی",
    lessons:"درس‌های سطح مبتدی", progress:"پیشرفت دوره",
    complete:"دوره تکمیل شد!", select:"ابتدا یک پاسخ انتخاب کنید.",
    finish:"دوره مبتدی را با موفقیت تکمیل کردید!",
    intermediateLessons:"درس‌های سطح متوسط", advancedLessons:"درس‌های سطح پیشرفته",
    riskLessons:"درس‌های مدیریت ریسک", riskLessonsButton:"درس‌های مدیریت ریسک",
    strategiesButton:"استراتژی‌های محبوب", strategiesTitle:"استراتژی‌های معاملاتی محبوب",
    strategyRiskNote:"یادداشت ریسک"
  },
  ps: {
    title:"د افغانستان فارکس اکاډمي", welcome:"د فارکس سوداګري ګام په ګام زده کړئ",
    courses:"د سوداګرۍ کورسونه", beginner:"پیل کوونکی", intermediate:"منځنۍ کچه",
    advanced:"پرمختللی", risk:"د خطر مدیریت",
    description:"د ګټې له لټولو مخکې خپله پانګه وساتئ.",
    back:"اکاډمۍ ته بېرته", backCourse:"کورسونو ته بېرته",
    lesson:"درس", start:"درس پیل کړئ", coming:"د دې کچې درسونه د چمتو کېدو په حال کې دي.",
    objective:"د زده کړې موخې", explanation:"تشریح",
    example:"عملي بېلګه", vocabulary:"مهمې کلمې",
    quiz:"د پوهې ازموینه", check:"ځواب وګورئ",
    correct:"آفرین! ځواب مو سم دی.", incorrect:"ځواب سم نه دی. درس بیا ولولئ.",
    next:"بل درس", previous:"مخکینی درس",
    lessons:"د پیل کچې درسونه", progress:"د کورس پرمختګ",
    complete:"کورس بشپړ شو!", select:"لومړی یو ځواب وټاکئ.",
    finish:"تاسو د پیل کچې کورس بشپړ کړ!",
    intermediateLessons:"د منځنۍ کچې درسونه", advancedLessons:"د پرمختللي کچې درسونه",
    riskLessons:"د خطر مدیریت درسونه", riskLessonsButton:"د خطر مدیریت درسونه",
    strategiesButton:"مشهورې ستراتیژۍ", strategiesTitle:"مشهورې سوداګریزې ستراتیژۍ",
    strategyRiskNote:"د خطر یادښت"
  }
};

// Each lesson contains English, Dari and Pashto versions.
// Fields: title, objective, explanation, example, vocabulary,
// question, three options, correct answer index.

const rawLessons = [
[
["What Is Forex Trading?","Understand the foreign exchange market.","Forex means Foreign Exchange. It is a global market where currencies are exchanged. Traders buy one currency while selling another. Prices change because of economic conditions, interest rates, politics and supply and demand.","If EUR/USD is 1.1000, one euro is worth 1.10 US dollars. A rising rate means the euro is gaining value against the dollar.","Forex: Foreign exchange market. Currency: Money used in a country. Exchange rate: Price of one currency in another.","What does Forex trading involve?",["Buying and selling currencies","Buying houses","Trading company shares only"],0],
["فارکس چیست؟","با بازار تبادله ارز آشنا شوید.","فارکس مخفف تبادله ارز خارجی است. این بازار جهانی جایی است که ارزها مبادله می‌شوند. معامله‌گران یک ارز را می‌خرند و ارز دیگری را می‌فروشند. قیمت‌ها تحت تأثیر اقتصاد، نرخ بهره، سیاست و عرضه و تقاضا تغییر می‌کنند.","اگر EUR/USD برابر 1.1000 باشد، یک یورو برابر 1.10 دالر امریکایی است. افزایش نرخ نشان می‌دهد که یورو در برابر دالر قوی‌تر شده است.","فارکس: بازار تبادله ارز. ارز: پول یک کشور. نرخ تبادله: قیمت یک ارز در برابر ارز دیگر.","معامله فارکس شامل چه چیزی است؟",["خرید و فروش ارزها","خرید خانه","فقط معامله سهام شرکت‌ها"],0],
["فارکس څه شی دی؟","د بهرنیو اسعارو له نړیوال بازار سره بلد شئ.","فارکس د بهرنیو اسعارو د تبادلې لنډ نوم دی. دا نړیوال بازار دی چې پکې اسعار تبادله کېږي. سوداګر یو اسعار اخلي او بل پلوري. بیې د اقتصاد، سود کچې، سیاست، عرضې او تقاضا له امله بدلېږي.","که EUR/USD نرخ 1.1000 وي، یو یورو د 1.10 امریکایي ډالرو ارزښت لري. د نرخ لوړېدل ښيي چې یورو د ډالر په وړاندې پیاوړی شوی دی.","فارکس: د بهرنیو اسعارو بازار. اسعار: د یوه هېواد پیسې. د تبادلې نرخ: د یوه اسعارو بیه د بل په مقابل کې.","د فارکس سوداګري څه ده؟",["د اسعارو پېر او پلور","د کورونو پېرودل","یوازې د شرکتونو د ونډو سوداګري"],0]
],
[
["Currency Pairs and How They Work","Identify the base and quote currencies.","Currencies are traded in pairs. The first currency is the base currency; the second is the quote currency. The exchange rate tells you how much quote currency is needed to buy one unit of base currency.","EUR/USD at 1.0850 means one euro costs 1.0850 US dollars.","Currency pair: Two currencies. Base: First currency. Quote: Second currency.","In GBP/USD, which is the base currency?",["GBP","USD","Both"],0],
["جفت‌ارزها و چگونگی کارکرد آن‌ها","ارز پایه و ارز مظنه را تشخیص دهید.","در فارکس ارزها به شکل جفت معامله می‌شوند. ارز اول، ارز پایه و ارز دوم، ارز مظنه است. نرخ تبادله نشان می‌دهد برای خرید یک واحد ارز پایه، چه مقدار ارز دوم لازم است.","EUR/USD برابر 1.0850 یعنی خرید یک یورو به 1.0850 دالر نیاز دارد.","جفت‌ارز: دو ارز. ارز پایه: ارز اول. ارز مظنه: ارز دوم.","در GBP/USD کدام ارز، ارز پایه است؟",["GBP","USD","هر دو"],0],
["د اسعارو جوړې او د هغوی کار","اصلي اسعار او د نرخ اسعار وپېژنئ.","په فارکس کې اسعار د جوړو په بڼه معامله کېږي. لومړی اسعار اصلي اسعار او دویم د نرخ اسعار دي. د تبادلې نرخ ښيي چې د یوه اصلي اسعار د اخیستلو لپاره څومره دویم اسعار پکار دي.","EUR/USD په 1.0850 معنا دا ده چې یو یورو په 1.0850 امریکایي ډالرو اخیستل کېږي.","د اسعارو جوړه: دوه اسعار. اصلي اسعار: لومړی اسعار. د نرخ اسعار: دویم اسعار.","په GBP/USD کې کوم اسعار اصلي دي؟",["GBP","USD","دواړه"],0]
],
[
["Major, Minor and Exotic Pairs","Recognize the main categories of currency pairs.","Major pairs include the US dollar and another major currency. Minor pairs contain major currencies but not the US dollar. Exotic pairs combine a major currency with a currency from a smaller or emerging economy.","EUR/USD is a major pair. EUR/GBP is a minor pair. USD/TRY is an exotic pair.","Major: Widely traded pair. Minor: Pair without USD. Exotic: Pair involving a less-traded currency.","Which is a major pair?",["EUR/USD","EUR/TRY","USD/AFN"],0],
["جفت‌ارزهای اصلی، فرعی و غیرمعمول","دسته‌های مهم جفت‌ارزها را بشناسید.","جفت‌ارزهای اصلی شامل دالر امریکا و یک ارز مهم دیگر هستند. جفت‌ارزهای فرعی ارزهای مهم را بدون دالر شامل می‌شوند. جفت‌ارزهای غیرمعمول یک ارز مهم را با ارز اقتصادهای کوچک‌تر یا نوظهور ترکیب می‌کنند.","EUR/USD اصلی است. EUR/GBP فرعی است. USD/TRY غیرمعمول است.","اصلی: جفت‌ارز پرمعامله. فرعی: جفت بدون دالر. غیرمعمول: شامل ارز کم‌معامله.","کدام جفت‌ارز اصلی است؟",["EUR/USD","EUR/TRY","USD/AFN"],0],
["اصلي، فرعي او ځانګړې جوړې","د اسعارو د جوړو مهم ډولونه وپېژنئ.","اصلي جوړې د امریکایي ډالر او بل مهم اسعارو څخه جوړې وي. فرعي جوړې مهم اسعار لري خو ډالر نه لري. ځانګړې جوړې مهم اسعار د کوچنیو یا مخ پر ودې اقتصادونو له اسعارو سره یوځای کوي.","EUR/USD اصلي جوړه ده. EUR/GBP فرعي ده. USD/TRY ځانګړې جوړه ده.","اصلي: ډېره سوداګري کېدونکې جوړه. فرعي: له ډالر پرته جوړه. ځانګړې: د لږ سوداګري کېدونکي اسعارو جوړه.","کومه جوړه اصلي ده؟",["EUR/USD","EUR/TRY","USD/AFN"],0]
],
[
["Base and Quote Currency","Understand the meaning of each side of a pair.","The base currency is the first currency in a pair. The quote currency is the second. When you buy a pair, you buy the base and sell the quote. When you sell a pair, you sell the base and buy the quote.","Buying GBP/USD means buying pounds and selling US dollars.","Base currency: First. Quote currency: Second. Buy: Purchase the base currency.","When you buy EUR/USD, what do you buy?",["EUR","USD","Both"],0],
["ارز پایه و ارز مظنه","معنای هر بخش جفت‌ارز را درک کنید.","ارز پایه اولین ارز و ارز مظنه دومین ارز در یک جفت است. هنگام خرید جفت‌ارز، ارز پایه را می‌خرید و ارز مظنه را می‌فروشید. هنگام فروش، برعکس عمل می‌کنید.","خرید GBP/USD یعنی خرید پوند و فروش دالر امریکایی.","ارز پایه: ارز اول. ارز مظنه: ارز دوم. خرید: خرید ارز پایه.","هنگام خرید EUR/USD کدام ارز را می‌خرید؟",["EUR","USD","هر دو"],0],
["اصلي او د نرخ اسعار","د اسعارو د جوړې د دواړو برخو معنا درک کړئ.","اصلي اسعار د جوړې لومړی او د نرخ اسعار دویم اسعار دي. د جوړې په پېرلو کې اصلي اسعار اخلئ او د نرخ اسعار پلورئ. د پلور پر مهال برعکس کېږي.","د GBP/USD پېرل د پونډ اخیستل او د امریکایي ډالر پلورل دي.","اصلي اسعار: لومړی. د نرخ اسعار: دویم. پېرل: د اصلي اسعار اخیستل.","د EUR/USD په پېرلو کې کوم اسعار اخلئ؟",["EUR","USD","دواړه"],0]
],
[
["Pips and Pipettes","Learn how Forex price movements are measured.","A pip is a standard unit of price movement. For most pairs, one pip is the fourth decimal place. For many JPY pairs, it is the second decimal place. A pipette is one tenth of a pip.","EUR/USD moving from 1.1000 to 1.1010 is a 10-pip increase.","Pip: Standard price unit. Pipette: One tenth of a pip. JPY pair: Pair involving Japanese yen.","How many pips is a move from 1.1000 to 1.1010?",["10","1","100"],0],
["پیپ و پیپت","یاد بگیرید تغییر قیمت در فارکس چگونه اندازه‌گیری می‌شود.","پیپ واحد استاندارد تغییر قیمت است. در بیشتر جفت‌ارزها رقم چهارم اعشاری یک پیپ است. در بسیاری از جفت‌ارزهای ین، رقم دوم اعشاری یک پیپ است. پیپت یک‌دهم پیپ است.","حرکت EUR/USD از 1.1000 به 1.1010 برابر با 10 پیپ افزایش است.","پیپ: واحد تغییر قیمت. پیپت: یک‌دهم پیپ. جفت ین: جفت شامل ین جاپان.","حرکت از 1.1000 به 1.1010 چند پیپ است؟",["10","1","100"],0],
["پېپ او پېپټ","زده کړئ چې په فارکس کې د بیې بدلون څنګه اندازه کېږي.","پېپ د بیې د بدلون معیاري واحد دی. په ډېرو جوړو کې څلورم اعشاري ځای یو پېپ دی. د ین په ډېرو جوړو کې دویم اعشاري ځای یو پېپ دی. پېپټ د پېپ لسمه برخه ده.","د EUR/USD له 1.1000 څخه 1.1010 ته بدلون 10 پېپ زیاتوالی دی.","پېپ: د بیې معیاري واحد. پېپټ: د پېپ لسمه برخه. د ین جوړه: د جاپان ین لرونکې جوړه.","له 1.1000 څخه 1.1010 ته بدلون څو پېپه دی؟",["10","1","100"],0]
],
[
["Bid, Ask and Spread","Understand the two prices shown by a broker.","Bid is the price at which the broker buys the base currency from you. Ask is the price at which you buy it. The spread is the difference between ask and bid.","If EUR/USD bid is 1.1000 and ask is 1.1002, the spread is 2 pips.","Bid: Selling price. Ask: Buying price. Spread: Difference between them.","What is the spread?",["Difference between ask and bid","Your account balance","The lot size"],0],
["قیمت خرید، فروش و اسپرد","دو قیمتی را که بروکر نمایش می‌دهد بشناسید.","Bid قیمتی است که بروکر ارز پایه را از شما می‌خرد. Ask قیمتی است که شما آن را می‌خرید. اسپرد تفاوت میان این دو قیمت است.","اگر Bid برابر 1.1000 و Ask برابر 1.1002 باشد، اسپرد 2 پیپ است.","Bid: قیمت فروش شما. Ask: قیمت خرید شما. اسپرد: تفاوت این دو.","اسپرد چیست؟",["تفاوت قیمت خرید و فروش","موجودی حساب","حجم لات"],0],
["Bid، Ask او Spread","هغه دوه بیې وپېژنئ چې بروکر یې ښيي.","Bid هغه بیه ده چې بروکر ستاسو څخه اصلي اسعار اخلي. Ask هغه بیه ده چې تاسو یې اخلئ. Spread د دغو دوو بیو توپیر دی.","که Bid 1.1000 او Ask 1.1002 وي، سپرېډ 2 پېپه دی.","Bid: د پلور بیه. Ask: د پېرلو بیه. Spread: د دواړو بیو توپیر.","سپرېډ څه شی دی؟",["د پېر او پلور د بیو توپیر","د حساب بیلانس","د لاټ اندازه"],0]
],
[
["Lots and Trade Volume","Understand how trade size is measured.","A lot measures the size of a Forex trade. A standard lot is usually 100,000 units of the base currency. A mini lot is 10,000 and a micro lot is 1,000. Smaller trade sizes can reduce exposure but do not remove risk.","A 0.01 lot trade is commonly called a micro lot.","Lot: Trade size. Standard lot: 100,000 units. Micro lot: 1,000 units.","How many units are in a standard lot?",["100,000","1,000","10,000"],0],
["لات و حجم معامله","یاد بگیرید اندازه معامله چگونه سنجیده می‌شود.","لات اندازه یک معامله فارکس را نشان می‌دهد. لات استاندارد معمولاً 100,000 واحد ارز پایه است. مینی لات 10,000 و میکرو لات 1,000 واحد است. حجم کوچک‌تر می‌تواند ریسک در معرض بازار را کاهش دهد اما خطر را از بین نمی‌برد.","معامله 0.01 لات معمولاً میکرو لات نامیده می‌شود.","لات: اندازه معامله. لات استاندارد: 100,000 واحد. میکرو لات: 1,000 واحد.","لات استاندارد چند واحد است؟",["100,000","1,000","10,000"],0],
["لاټ او د معاملې حجم","زده کړئ چې د معاملې اندازه څنګه حسابېږي.","لاټ د فارکس د معاملې اندازه ښيي. معیاري لاټ عموماً د اصلي اسعارو 100,000 واحدونه دي. میني لاټ 10,000 او مایکرو لاټ 1,000 واحدونه دي. کوچنۍ اندازه خطر کمولای شي خو خطر له منځه نه وړي.","د 0.01 لاټ معامله عموماً مایکرو لاټ بلل کېږي.","لاټ: د معاملې اندازه. معیاري لاټ: 100,000 واحدونه. مایکرو لاټ: 1,000 واحدونه.","معیاري لاټ څو واحدونه لري؟",["100,000","1,000","10,000"],0]
],
[
["Leverage and Margin","Understand leverage and the funds required to open trades.","Leverage allows a trader to control a larger position with a smaller deposit. Margin is the money required to open and maintain a leveraged position. Leverage increases both potential gains and potential losses.","With 1:100 leverage, $100 may control a $10,000 position. A small market move can create a large loss.","Leverage: Borrowed exposure. Margin: Required funds. Margin call: Warning of insufficient equity.","Does leverage increase risk?",["Yes, it can increase losses","No, it removes risk","It guarantees profit"],0],
["اهرم و مارجین","اهرم و سرمایه لازم برای باز کردن معامله را درک کنید.","اهرم به معامله‌گر اجازه می‌دهد با سپرده کمتر، موقعیت بزرگ‌تری را کنترل کند. مارجین پول لازم برای باز کردن و نگهداری معامله اهرمی است. اهرم هم سود احتمالی و هم زیان احتمالی را افزایش می‌دهد.","با اهرم 1:100، مبلغ 100 دالر می‌تواند موقعیتی به ارزش 10,000 دالر را کنترل کند. حرکت کوچک بازار ممکن است زیان بزرگی ایجاد کند.","اهرم: افزایش قدرت معاملاتی. مارجین: سرمایه مورد نیاز. اخطار مارجین: هشدار کمبود سرمایه.","آیا اهرم ریسک را افزایش می‌دهد؟",["بلی، ممکن است زیان را افزایش دهد","خیر، ریسک را حذف می‌کند","سود را تضمین می‌کند"],0],
["لېوریج او مارجن","لېوریج او د معاملې لپاره اړینې پیسې درک کړئ.","لېوریج سوداګر ته اجازه ورکوي چې په لږو پیسو لویه معامله کنټرول کړي. مارجن هغه پیسې دي چې د لېوریج لرونکې معاملې د پرانیستلو او ساتلو لپاره اړینې دي. لېوریج احتمالي ګټه او زیان دواړه زیاتوي.","د 1:100 لېوریج سره 100 ډالر د 10,000 ډالرو معامله کنټرولولای شي. د بازار کوچنی بدلون لوی زیان جوړولای شي.","لېوریج: د معاملې د ځواک زیاتوالی. مارجن: اړینې پیسې. مارجن کال: د پانګې د کمښت خبرداری.","ایا لېوریج خطر زیاتوي؟",["هو، زیان زیاتولای شي","نه، خطر له منځه وړي","ګټه تضمینوي"],0]
],
[
["What Is a Forex Broker?","Learn the role of a broker.","A Forex broker provides a platform and access to currency markets. Brokers differ in regulation, fees, spreads, execution, available products and withdrawal policies. Always research a broker before depositing money.","Before opening an account, check the regulator, legal company name, fees and withdrawal conditions.","Broker: Trading provider. Regulation: Official oversight. Execution: Processing an order.","What should you check before depositing?",["Regulation and withdrawal conditions","Only the logo","Social media followers"],0],
["بروکر فارکس چیست؟","نقش بروکر را بیاموزید.","بروکر فارکس پلتفرم و دسترسی به بازار ارز را فراهم می‌کند. بروکرها از نظر نظارت قانونی، هزینه‌ها، اسپرد، اجرای سفارش و شرایط برداشت تفاوت دارند. پیش از واریز پول درباره بروکر تحقیق کنید.","پیش از باز کردن حساب، نهاد نظارتی، نام قانونی شرکت، هزینه‌ها و شرایط برداشت را بررسی کنید.","بروکر: ارائه‌دهنده خدمات معامله. نظارت: کنترل رسمی. اجرا: پردازش سفارش.","پیش از واریز پول چه چیزی را باید بررسی کنید؟",["نظارت قانونی و شرایط برداشت","فقط لوگو","تعداد دنبال‌کنندگان شبکه اجتماعی"],0],
["فارکس بروکر څه شی دی؟","د بروکر دنده زده کړئ.","فارکس بروکر د اسعارو بازار ته د لاسرسي لپاره پلېټفارم برابروي. بروکران د قانوني څارنې، لګښتونو، سپرېډ، د امر اجرا او د پیسو ایستلو په شرایطو کې توپیر لري. د پیسو له جمع کولو مخکې یې وڅېړئ.","د حساب له پرانیستلو مخکې قانوني اداره، د شرکت نوم، لګښتونه او د پیسو ایستلو شرایط وګورئ.","بروکر: د معاملې خدمت ورکوونکی. څارنه: رسمي کنټرول. اجرا: د امر پروسس.","د پیسو له جمع کولو مخکې څه باید وګورئ؟",["قانوني څارنه او د پیسو ایستلو شرایط","یوازې لوګو","د ټولنیزو رسنیو پلویان"],0]
],
[
["Market Orders","Learn how immediate orders work.","A market order asks the broker to execute a trade at the best available price. The final execution price may differ from the price you saw because prices move quickly. This difference is called slippage.","You click Buy while EUR/USD is 1.1000, but the order executes at 1.1001. This is positive or negative slippage depending on direction.","Market order: Immediate execution request. Slippage: Difference in expected and executed price.","What does a market order request?",["Execution at the best available price","Execution next month","A guaranteed price"],0],
["سفارش بازار","یاد بگیرید سفارش فوری چگونه کار می‌کند.","سفارش بازار از بروکر می‌خواهد معامله را با بهترین قیمت موجود اجرا کند. قیمت نهایی ممکن است به دلیل تغییر سریع بازار با قیمت مشاهده‌شده فرق داشته باشد. این تفاوت اسلیپیج نام دارد.","شما در قیمت 1.1000 روی خرید کلیک می‌کنید، اما سفارش در 1.1001 اجرا می‌شود. این تفاوت اسلیپیج است.","سفارش بازار: درخواست اجرای فوری. اسلیپیج: تفاوت قیمت مورد انتظار و اجراشده.","سفارش بازار چه درخواستی دارد؟",["اجرا با بهترین قیمت موجود","اجرا در ماه آینده","قیمت تضمین‌شده"],0],
["د بازار امرونه","زده کړئ چې فوري امرونه څنګه کار کوي.","د بازار امر له بروکر څخه غواړي چې معامله په تر ټولو ښه موجوده بیه اجرا کړي. وروستۍ بیه د بازار د چټک بدلون له امله له لیدل شوې بیې سره توپیر لرلای شي. دې توپیر ته سلېپیج ویل کېږي.","تاسو په 1.1000 کې د پېرلو تڼۍ کېکاږئ، خو امر په 1.1001 کې اجرا کېږي. دا سلېپیج دی.","د بازار امر: د فوري اجرا غوښتنه. سلېپیج: د تمه شوې او اجرا شوې بیې توپیر.","د بازار امر څه غواړي؟",["په تر ټولو ښه موجوده بیه اجرا","راتلونکې میاشت اجرا","تضمین شوې بیه"],0]
],
[
["Buy and Sell Positions","Understand long and short trades.","Buying a pair means expecting the base currency to rise against the quote currency. Selling a pair means expecting the base currency to fall. Either direction can lose money if the market moves against you.","If you expect EUR to strengthen against USD, you may consider buying EUR/USD. If you expect it to weaken, you may consider selling.","Long: Buy position. Short: Sell position. Direction: Expected market movement.","If you expect EUR/USD to rise, which action matches that view?",["Buy","Sell","Do nothing always"],0],
["معاملات خرید و فروش","مفهوم معاملات لانگ و شورت را درک کنید.","خرید یک جفت‌ارز یعنی انتظار دارید ارز پایه در برابر ارز مظنه قوی شود. فروش آن یعنی انتظار دارید ارز پایه ضعیف شود. در هر دو حالت اگر بازار خلاف انتظار حرکت کند، ممکن است زیان کنید.","اگر انتظار دارید یورو در برابر دالر قوی شود، ممکن است خرید EUR/USD را بررسی کنید. اگر انتظار کاهش دارید، فروش را بررسی کنید.","لانگ: موقعیت خرید. شورت: موقعیت فروش. جهت: حرکت مورد انتظار بازار.","اگر انتظار افزایش EUR/USD را دارید چه می‌کنید؟",["خرید","فروش","همیشه هیچ کاری نکنید"],0],
["د پېر او پلور معاملې","د لانګ او شارټ معاملې درک کړئ.","د جوړې پېرل معنا دا ده چې تمه لرئ اصلي اسعار د دویم اسعارو په وړاندې پیاوړي شي. پلورل معنا دا ده چې تمه لرئ اصلي اسعار کمزوري شي. که بازار ستاسو خلاف حرکت وکړي، زیان کولای شئ.","که تمه لرئ یورو د ډالر په وړاندې پیاوړی شي، د EUR/USD پېرل ارزولای شئ. که د کمېدو تمه لرئ، پلور ارزولای شئ.","لانګ: د پېرلو معامله. شارټ: د پلور معامله. لوری: د بازار تمه شوی حرکت.","که د EUR/USD د لوړېدو تمه لرئ څه کوئ؟",["پېرل","پلورل","تل هېڅ مه کوئ"],0]
],
[
["Stop Loss","Learn how to limit a trade's potential loss.","A stop-loss order is designed to close a trade when price reaches a specified level. It helps control risk but does not guarantee the exact exit price, especially during gaps or fast markets.","You buy EUR/USD at 1.1000 and set a stop loss at 1.0950. If triggered, the trade is intended to close near that level.","Stop loss: Risk-control order. Exit: Closing a trade. Gap: Sudden price movement.","What is the main purpose of a stop loss?",["To help limit potential losses","To guarantee profit","To increase leverage"],0],
["حد ضرر","یاد بگیرید چگونه زیان احتمالی معامله را محدود کنید.","سفارش حد ضرر برای بستن معامله هنگامی طراحی شده است که قیمت به سطح مشخصی برسد. این ابزار به مدیریت ریسک کمک می‌کند، اما به‌ویژه هنگام شکاف قیمتی یا حرکت سریع بازار، قیمت دقیق خروج را تضمین نمی‌کند.","شما EUR/USD را در 1.1000 می‌خرید و حد ضرر را روی 1.0950 قرار می‌دهید. در صورت فعال شدن، معامله قرار است نزدیک آن سطح بسته شود.","حد ضرر: سفارش کنترل ریسک. خروج: بستن معامله. شکاف قیمتی: تغییر ناگهانی قیمت.","هدف اصلی حد ضرر چیست؟",["محدود کردن زیان احتمالی","تضمین سود","افزایش اهرم"],0],
["Stop Loss (د زیان د مخنیوي امر)","زده کړئ چې د معاملې احتمالي زیان څنګه محدود کړئ.","د Stop Loss امر د دې لپاره کارول کېږي چې معامله هغه وخت وتړي کله چې بیه ټاکلې کچې ته ورسېږي. دا د خطر په کنټرول کې مرسته کوي، خو په چټک بازار یا د بیې د تشې پر مهال د وتلو دقیقه بیه نه تضمینوي.","تاسو EUR/USD په 1.1000 اخلئ او Stop Loss په 1.0950 کې ږدئ. که فعال شي، معامله به نږدې په همدې کچه وتړل شي.","Stop Loss: د خطر کنټرول امر. وتل: د معاملې تړل. د بیې تشه: د بیې ناڅاپي بدلون.","د Stop Loss اصلي موخه څه ده؟",["د احتمالي زیان محدودول","د ګټې تضمینول","د لېوریج زیاتول"],0]
],
[
["Take Profit","Understand how to set a planned profit target.","A take-profit order is designed to close a trade when the price reaches a chosen profit level. It helps traders follow a plan instead of making emotional decisions. Execution is not always guaranteed at the exact price.","You buy EUR/USD at 1.1000 and set take profit at 1.1100. If the market reaches that level, the order is intended to close the trade.","Take profit: Planned exit for profit. Target: Desired price level. Trading plan: Rules for a trade.","What does a take-profit order do?",["Closes a trade at a planned profit level","Guarantees that every trade wins","Prevents all losses"],0],
["حد سود","درک کنید چگونه هدف سود تعیین کنید.","سفارش حد سود برای بستن معامله هنگامی طراحی شده است که قیمت به سطح سود مورد نظر برسد. این ابزار به معامله‌گر کمک می‌کند طبق برنامه عمل کند و از تصمیم‌های احساسی دور بماند. اجرای سفارش همیشه در قیمت دقیق تضمین نمی‌شود.","شما EUR/USD را در 1.1000 می‌خرید و حد سود را در 1.1100 قرار می‌دهید. اگر بازار به آن سطح برسد، سفارش برای بستن معامله در نظر گرفته شده است.","حد سود: خروج برنامه‌ریزی‌شده با سود. هدف: سطح قیمت مورد نظر. برنامه معاملاتی: قوانین معامله.","سفارش حد سود چه کاری انجام می‌دهد؟",["معامله را در سطح سود برنامه‌ریزی‌شده می‌بندد","تضمین می‌کند همه معاملات برنده باشند","تمام زیان‌ها را جلوگیری می‌کند"],0],
["Take Profit (د ګټې اخیستلو امر)","زده کړئ چې د ګټې هدف څنګه وټاکئ.","د Take Profit امر د دې لپاره دی چې معامله هغه وخت وتړي چې بیه ټاکلې ګټورې کچې ته ورسېږي. دا له سوداګر سره مرسته کوي چې د پلان له مخې کار وکړي، نه د احساساتو له مخې. د امر اجرا په دقیقه بیه تل نه تضمینېږي.","تاسو EUR/USD په 1.1000 اخلئ او Take Profit په 1.1100 کې ږدئ. که بازار دې کچې ته ورسېږي، امر د معاملې د تړلو لپاره فعالېږي.","Take Profit: د ګټې لپاره پلان شوی وتل. هدف: ټاکل شوې بیه. د معاملې پلان: د معاملې اصول.","د Take Profit امر څه کوي؟",["معامله په ټاکلې ګټوره کچه تړي","هره معامله ګټونکې تضمینوي","ټول زیانونه مخنیوی کوي"],0]
],
[
["Candlestick Charts","Learn the basic information shown by candlesticks.","A candlestick shows price movement during a selected period. Its body shows the opening and closing prices. Its upper and lower wicks show the highest and lowest prices reached during that period. Candlesticks can help traders study market behaviour, but they do not predict the future with certainty.","A green candle often means the closing price was higher than the opening price. A red candle often means the closing price was lower.","Candlestick: A price chart symbol. Body: Open-to-close range. Wick: High and low range. Timeframe: Selected chart period.","What does a candlestick wick show?",["The high and low prices","The trader's account balance","The broker's commission"],0],
["نمودار شمعی","اطلاعات اساسی نمودارهای شمعی را بیاموزید.","هر شمع تغییرات قیمت را در یک دوره زمانی مشخص نشان می‌دهد. بدنه آن قیمت باز شدن و بسته شدن را نمایش می‌دهد. سایه بالایی و پایینی، بالاترین و پایین‌ترین قیمت آن دوره را نشان می‌دهد. شمع‌ها به بررسی رفتار بازار کمک می‌کنند، اما آینده را با قطعیت پیش‌بینی نمی‌کنند.","شمع سبز معمولاً نشان می‌دهد که قیمت بسته شدن بالاتر از قیمت باز شدن بوده است. شمع سرخ معمولاً نشان‌دهنده بسته شدن در قیمت پایین‌تر است.","شمع: نماد نمودار قیمت. بدنه: محدوده باز و بسته شدن. سایه: محدوده بالاترین و پایین‌ترین قیمت. تایم‌فریم: دوره زمانی نمودار.","سایه شمع چه چیزی را نشان می‌دهد؟",["بالاترین و پایین‌ترین قیمت","موجودی حساب معامله‌گر","کمیسیون بروکر"],0],
["د شمعونو چارټونه","د شمعي چارټونو بنسټیز معلومات زده کړئ.","هره شمع په ټاکلې موده کې د بیې حرکت ښيي. د شمع بدن د پرانیستلو او تړلو بیې ښيي. پورته او ښکته سیوري د هغې مودې تر ټولو لوړه او ټیټه بیه ښيي. شمعې د بازار د چلند په څېړلو کې مرسته کوي، خو راتلونکی په یقین سره نه شي اټکلولای.","شنه شمع عموماً ښيي چې د تړلو بیه د پرانیستلو له بیې لوړه وه. سره شمع عموماً ښيي چې د تړلو بیه ټیټه وه.","شمع: د بیې نښه. بدن: د پرانیستلو او تړلو کچه. سیوری: لوړه او ټیټه بیه. ټایم‌فریم: د چارټ ټاکلې موده.","د شمع سیوری څه ښيي؟",["تر ټولو لوړه او ټیټه بیه","د سوداګر د حساب بیلانس","د بروکر کمېشن"],0]
],
[
["Bullish and Bearish Markets","Understand bullish and bearish market conditions.","A bullish market is generally moving upward, while a bearish market is generally moving downward. These terms describe market direction, not guaranteed future movement. Traders use price action and other information to assess market conditions.","If EUR/USD moves from 1.0800 to 1.1000 over time, the market has shown an upward movement.","Bullish: Upward market direction. Bearish: Downward market direction. Market sentiment: General market attitude.","What does a bearish market generally indicate?",["Prices are moving downward","Prices always rise","The market is closed"],0],
["بازار صعودی و نزولی","شرایط بازار صعودی و نزولی را درک کنید.","بازار صعودی معمولاً روند افزایش قیمت دارد، در حالی که بازار نزولی معمولاً روند کاهش قیمت دارد. این اصطلاحات جهت بازار را توصیف می‌کنند و حرکت آینده را تضمین نمی‌کنند.","اگر EUR/USD در طول زمان از 1.0800 به 1.1000 برسد، بازار حرکت صعودی داشته است.","صعودی: حرکت رو به بالا. نزولی: حرکت رو به پایین. احساسات بازار: نگرش عمومی معامله‌گران.","بازار نزولی معمولاً چه چیزی را نشان می‌دهد؟",["کاهش قیمت‌ها","افزایش همیشگی قیمت‌ها","بسته بودن بازار"],0],
["د پورته او ښکته روان بازار","د پورته او ښکته روان بازار حالتونه درک کړئ.","پورته روان بازار عموماً د بیو زیاتوالی ښيي، خو ښکته روان بازار د بیو کمښت ښيي. دا اصطلاحات د بازار لوری بیانوي، خو د راتلونکي حرکت تضمین نه کوي.","که EUR/USD د وخت په تېرېدو له 1.0800 څخه 1.1000 ته لوړ شي، بازار پورته حرکت کړی دی.","پورته روان: د بیو لوړوالی. ښکته روان: د بیو کمښت. د بازار احساس: د سوداګرو عمومي نظر.","ښکته روان بازار عموماً څه ښيي؟",["د بیو کمېدل","د بیو تل لوړېدل","د بازار تړل کېدل"],0]
],
[
["Support and Resistance","Identify two important price-chart concepts.","Support is an area where buying interest may slow or stop a price decline. Resistance is an area where selling interest may slow or stop a price rise. Neither level is guaranteed to hold.","If EUR/USD repeatedly rises after reaching 1.0800, traders may watch that area as possible support.","Support: Possible price floor. Resistance: Possible price ceiling. Breakout: Price moving beyond a level.","What is resistance?",["An area where upward movement may slow","A guaranteed profit level","The broker's fee"],0],
["حمایت و مقاومت","دو مفهوم مهم در نمودار قیمت را تشخیص دهید.","حمایت ناحیه‌ای است که در آن علاقه به خرید ممکن است کاهش قیمت را کند یا متوقف کند. مقاومت ناحیه‌ای است که در آن علاقه به فروش ممکن است افزایش قیمت را کند یا متوقف کند. هیچ‌کدام تضمین‌شده نیستند.","اگر EUR/USD چندین بار پس از رسیدن به 1.0800 افزایش یابد، معامله‌گران ممکن است آن ناحیه را به‌عنوان حمایت احتمالی زیر نظر بگیرند.","حمایت: کف احتمالی قیمت. مقاومت: سقف احتمالی قیمت. شکست: عبور قیمت از یک سطح.","مقاومت چیست؟",["ناحیه‌ای که ممکن است حرکت صعودی را کند کند","سطح سود تضمین‌شده","هزینه بروکر"],0],
["ملاتړ او مقاومت","د بیې په چارټ کې دوه مهم مفاهیم وپېژنئ.","ملاتړ هغه سیمه ده چې پکې د پېرلو لېوالتیا د بیې ښکته کېدل ورو یا ودرولای شي. مقاومت هغه سیمه ده چې پکې د پلورلو لېوالتیا د بیې پورته کېدل ورو یا ودرولای شي. هېڅ یوه کچه د پاتې کېدو تضمین نه لري.","که EUR/USD څو ځله د 1.0800 کچې ته له رسېدو وروسته پورته شي، سوداګر ښايي هغه سیمه د احتمالي ملاتړ په توګه وڅاري.","ملاتړ: د بیې احتمالي ټیټه کچه. مقاومت: د بیې احتمالي لوړه کچه. بریک‌اوټ: له یوې کچې څخه د بیې تېرېدل.","مقاومت څه شی دی؟",["هغه سیمه چې پورته حرکت پکې ورو کېدای شي","تضمین شوې ګټه","د بروکر لګښت"],0]
],
[
["Trends and Market Structure","Recognize basic market trends and price structure.","An uptrend generally forms higher highs and higher lows. A downtrend generally forms lower highs and lower lows. A sideways market moves within a range. These patterns help describe price behaviour but do not guarantee what happens next.","If price keeps making higher highs and higher lows, traders may describe the structure as an uptrend.","Uptrend: Rising structure. Downtrend: Falling structure. Range: Sideways movement. Higher high: A peak above the previous peak.","What is a common feature of an uptrend?",["Higher highs and higher lows","Lower highs and lower lows","No price movement"],0],
["روند و ساختار بازار","روندهای اساسی و ساختار قیمت را بشناسید.","روند صعودی معمولاً سقف‌های بالاتر و کف‌های بالاتر ایجاد می‌کند. روند نزولی معمولاً سقف‌های پایین‌تر و کف‌های پایین‌تر ایجاد می‌کند. بازار خنثی در یک محدوده حرکت می‌کند. این الگوها رفتار قیمت را توصیف می‌کنند، اما آینده را تضمین نمی‌کنند.","اگر قیمت مرتب سقف‌ها و کف‌های بالاتر بسازد، معامله‌گران ممکن است آن را روند صعودی بدانند.","روند صعودی: ساختار افزایشی. روند نزولی: ساختار کاهشی. محدوده: حرکت افقی. سقف بالاتر: قله‌ای بالاتر از قله قبلی.","کدام ویژگی معمول روند صعودی است؟",["سقف‌های بالاتر و کف‌های بالاتر","سقف‌های پایین‌تر و کف‌های پایین‌تر","نبود حرکت قیمت"],0],
["روندونه او د بازار جوړښت","د بازار بنسټیز روندونه او د بیې جوړښت وپېژنئ.","پورته روند عموماً لوړې څوکې او لوړې ټیټې کچې جوړوي. ښکته روند عموماً ټیټې څوکې او ټیټې ټیټې کچې جوړوي. په افقي بازار کې بیه د یوې ټاکلې کچې دننه حرکت کوي. دا بڼې د بیې چلند بیانوي، خو راتلونکی نه تضمینوي.","که بیه پرله‌پسې لوړې څوکې او لوړې ټیټې کچې جوړوي، سوداګر یې پورته روند بللای شي.","پورته روند: د بیې لوړېدونکی جوړښت. ښکته روند: د بیې ټیټېدونکی جوړښت. محدوده: افقي حرکت. لوړه څوکه: له پخوانۍ څوکې لوړه څوکه.","د پورته روند یوه عامه ځانګړنه څه ده؟",["لوړې څوکې او لوړې ټیټې کچې","ټیټې څوکې او ټیټې ټیټې کچې","د بیې نه خوځېدل"],0]
],
[
["Trading Sessions","Understand the main Forex trading sessions.","The Forex market operates across major financial centres. Commonly discussed sessions include Sydney, Tokyo, London and New York. Trading activity and liquidity often increase when major sessions overlap. Market hours can change with daylight saving time.","The London and New York session overlap is often an active period for major currency pairs.","Session: Trading period. Liquidity: How easily an asset can be traded. Overlap: Two sessions open at the same time.","Which sessions are commonly known for high Forex activity?",["London and New York","Only Sydney","Only weekends"],0],
["جلسات معاملاتی","جلسات اصلی بازار فارکس را بشناسید.","بازار فارکس در مراکز مالی مهم جهان فعالیت می‌کند. جلسات معروف شامل سیدنی، توکیو، لندن و نیویورک هستند. فعالیت و نقدشوندگی بازار معمولاً هنگام هم‌پوشانی جلسات مهم افزایش می‌یابد. ساعت بازار ممکن است به دلیل تغییر ساعت تابستانی تغییر کند.","هم‌پوشانی جلسات لندن و نیویورک اغلب دوره فعالی برای جفت‌ارزهای اصلی است.","جلسه: دوره معاملاتی. نقدشوندگی: آسانی خرید و فروش. هم‌پوشانی: باز بودن هم‌زمان دو جلسه.","کدام جلسات معمولاً فعالیت زیادی دارند؟",["لندن و نیویورک","فقط سیدنی","فقط آخر هفته"],0],
["د سوداګرۍ ناستې","د فارکس مهمې سوداګریزې ناستې وپېژنئ.","د فارکس بازار د نړۍ په مهمو مالي مرکزونو کې فعالیت کوي. مشهورې ناستې سیډني، توکیو، لندن او نیویارک دي. د مهمو ناستو د یوځای پرانیستې پر مهال د بازار فعالیت او نقدشوندګي ډېرېدای شي. د اوړي د وخت د بدلون له امله د بازار ساعتونه بدلېدای شي.","د لندن او نیویارک د ناستو ګډ وخت اکثره د مهمو اسعارو جوړو لپاره فعال وي.","ناسته: د سوداګرۍ موده. نقدشوندګي: د پېر او پلور اسانتیا. ګډ وخت: د دوو ناستو یوځای پرانیستېدل.","کومې ناستې عموماً د فارکس لوړ فعالیت لري؟",["لندن او نیویارک","یوازې سیډني","یوازې د اونۍ پای"],0]
],
[
["Risk-to-Reward Ratio","Learn how to compare potential risk and reward.","The risk-to-reward ratio compares the amount you are willing to risk with the potential profit you are targeting. A 1:2 ratio means the potential reward is twice the planned risk. This does not mean the trade is likely to win.","If your planned risk is $10 and your target profit is $20, the risk-to-reward ratio is 1:2.","Risk: Amount potentially lost. Reward: Potential gain. Ratio: Comparison between two amounts.","If you risk $10 to target $30, what is the ratio?",["1:3","3:1","1:1"],0],
["نسبت ریسک به سود","یاد بگیرید چگونه ریسک احتمالی را با سود احتمالی مقایسه کنید.","نسبت ریسک به سود مقدار پولی را که حاضر هستید ریسک کنید با سود احتمالی مورد نظر مقایسه می‌کند. نسبت 1:2 یعنی سود احتمالی دو برابر ریسک برنامه‌ریزی‌شده است. این نسبت به معنای احتمال بالای موفقیت معامله نیست.","اگر ریسک برنامه‌ریزی‌شده شما 10 دالر و هدف سود شما 20 دالر باشد، نسبت ریسک به سود 1:2 است.","ریسک: مقدار زیان احتمالی. سود: منفعت احتمالی. نسبت: مقایسه دو مقدار.","اگر 10 دالر ریسک کنید و هدف سود 30 دالر باشد، نسبت چیست؟",["1:3","3:1","1:1"],0],
["د خطر او ګټې نسبت","زده کړئ چې احتمالي خطر او ګټه څنګه پرتله کړئ.","د خطر او ګټې نسبت هغه اندازه پیسې پرتله کوي چې تاسو یې د خطر لپاره منئ له هغې احتمالي ګټې سره چې هدف مو وي. د 1:2 نسبت معنا دا ده چې احتمالي ګټه د پلان شوي خطر دوه برابره ده. دا د ګټلو احتمال نه تضمینوي.","که ستاسو پلان شوی خطر 10 ډالر او د ګټې هدف 20 ډالر وي، نسبت 1:2 دی.","خطر: احتمالي زیان. ګټه: احتمالي عاید. نسبت: د دوو اندازو پرتله.","که 10 ډالر خطر کړئ او د 30 ډالرو ګټه هدف وټاکئ، نسبت څو دی؟",["1:3","3:1","1:1"],0]
],
[
["Beginner Trading Plan and Practice","Create a basic learning and practice routine.","A beginner should learn market basics, practise on a demo account, define risk limits and keep a trading journal. Avoid risking money you cannot afford to lose. A demo account can help you practise, but real trading involves emotional and financial pressure.","Before considering a live trade, write down your entry, stop loss, target, position size and reason for taking the trade.","Demo account: Practice account. Trading journal: Record of trades. Position size: Amount traded. Risk limit: Maximum planned loss.","What is a useful first step for a beginner?",["Practise on a demo account","Use maximum leverage immediately","Trade without a plan"],0],
["برنامه معاملاتی و تمرین برای مبتدیان","یک برنامه ساده برای یادگیری و تمرین بسازید.","یک مبتدی باید اصول بازار را بیاموزد، در حساب آزمایشی تمرین کند، محدودیت ریسک تعیین کند و دفتر ثبت معاملات داشته باشد. از ریسک کردن پولی که توان از دست دادنش را ندارید خودداری کنید. حساب آزمایشی برای تمرین مفید است، اما معامله واقعی فشار روانی و مالی دارد.","پیش از بررسی یک معامله واقعی، نقطه ورود، حد ضرر، هدف، حجم معامله و دلیل ورود را یادداشت کنید.","حساب آزمایشی: حساب تمرینی. دفتر معاملات: ثبت معاملات. حجم موقعیت: مقدار معامله. محدودیت ریسک: حداکثر زیان برنامه‌ریزی‌شده.","اولین گام مفید برای یک مبتدی چیست؟",["تمرین در حساب آزمایشی","استفاده فوری از حداکثر اهرم","معامله بدون برنامه"],0],
["د پیل کوونکو د سوداګرۍ پلان او تمرین","د زده کړې او تمرین لپاره یو ساده پلان جوړ کړئ.","پیل کوونکی باید د بازار بنسټونه زده کړي، په ډیمو حساب کې تمرین وکړي، د خطر حدود وټاکي او د معاملاتو کتابچه وساتي. هغه پیسې مه په خطر کې اچوئ چې د له لاسه ورکولو توان یې نه لرئ. ډیمو حساب د تمرین لپاره ګټور دی، خو په واقعي سوداګرۍ کې رواني او مالي فشار هم شته.","د واقعي معاملې له کولو مخکې د ننوتلو بیه، Stop Loss، هدف، د معاملې اندازه او د معاملې دلیل ولیکئ.","ډیمو حساب: د تمرین حساب. د معاملاتو کتابچه: د معاملاتو ثبت. د معاملې اندازه: د پېر او پلور مقدار. د خطر حد: تر ټولو لوړ پلان شوی زیان.","د پیل کوونکي لپاره لومړی ګټور ګام څه دی؟",["په ډیمو حساب کې تمرین کول","سمدستي تر ټولو لوړ لېوریج کارول","بې له پلان څخه معامله کول"],0]
]
];const lessons = rawLessons.map((lesson, index) => ({
  id: index + 1,
  en: lesson[0],
  fa: lesson[1],
  ps: lesson[2]
}));

const additionalLessonsRaw = [
  {
    "id": "intermediate-01",
    "course": "Intermediate",
    "order": 1,
    "title": {
      "en": "Market Structure",
      "fa": "ساختار بازار",
      "ps": "د بازار جوړښت"
    },
    "content": {
      "en": "Study swing highs and lows. Higher highs with higher lows often describe an uptrend; lower highs with lower lows often describe a downtrend. A range stays between boundaries.",
      "fa": "سقف‌ها و کف‌های نوسانی را بررسی کنید. سقف‌ها و کف‌های بالاتر معمولاً روند صعودی و سقف‌ها و کف‌های پایین‌تر روند نزولی را نشان می‌دهند. بازار خنثی میان دو مرز حرکت می‌کند.",
      "ps": "لوړې څوکې او ټیټې کچې وڅېړئ. لوړې څوکې او لوړې ټیټې کچې پورته بهیر، او ټیټې څوکې او ټیټې کچې ښکته بهیر ښيي. رېنج د دوو پولو ترمنځ وي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for market structure. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «ساختار بازار» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د بازار جوړښت» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use market structure?",
        "fa": "روش محتاطانه استفاده از «ساختار بازار» چیست؟",
        "ps": "د «د بازار جوړښت» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-02",
    "course": "Intermediate",
    "order": 2,
    "title": {
      "en": "Support and Resistance",
      "fa": "حمایت و مقاومت",
      "ps": "ملاتړ او مقاومت"
    },
    "content": {
      "en": "Support and resistance are zones where price has reacted before. Use repeated reactions as context, not as a guarantee. Wait for a clear trigger and define invalidation.",
      "fa": "حمایت و مقاومت محدوده‌هایی‌اند که قیمت قبلاً به آن‌ها واکنش نشان داده است. واکنش‌های گذشته تضمین آینده نیستند. منتظر سیگنال روشن بمانید و نقطه بی‌اعتباری را تعیین کنید.",
      "ps": "ملاتړ او مقاومت هغه سیمې دي چې بیې پخوا ورته غبرګون ښودلی. پخوانی غبرګون د راتلونکي ضمانت نه دی. څرګندې نښې ته انتظار وکړئ او د ناسمېدو کچه وټاکئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for support and resistance. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «حمایت و مقاومت» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «ملاتړ او مقاومت» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use support and resistance?",
        "fa": "روش محتاطانه استفاده از «حمایت و مقاومت» چیست؟",
        "ps": "د «ملاتړ او مقاومت» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-03",
    "course": "Intermediate",
    "order": 3,
    "title": {
      "en": "Trendlines and Channels",
      "fa": "خطوط روند و کانال‌ها",
      "ps": "د روند کرښې او کانالونه"
    },
    "content": {
      "en": "Connect meaningful swing points to describe direction. A parallel channel frames price movement. Lines are guides, not guarantees; confirm any break.",
      "fa": "د مهمو نوساني نقطو په نښلولو روند وښایئ. کانال د بیې حرکت محدودوي. کرښې لارښود دي، تضمین نه دي؛ هره ماتېدنه تایید کړئ.",
      "ps": "مهمې نوساني نقطې ونښلوئ. موازي کانال د بیې حرکت ښيي. کرښې تضمین نه دي؛ ماتېدنه تایید کړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for trendlines and channels. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «خطوط روند و کانال‌ها» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د روند کرښې او کانالونه» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use trendlines and channels?",
        "fa": "روش محتاطانه استفاده از «خطوط روند و کانال‌ها» چیست؟",
        "ps": "د «د روند کرښې او کانالونه» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-04",
    "course": "Intermediate",
    "order": 4,
    "title": {
      "en": "Supply and Demand Zones",
      "fa": "مناطق عرضه و تقاضا",
      "ps": "د عرضې او تقاضا سیمې"
    },
    "content": {
      "en": "Supply zones are areas where strong selling began; demand zones are areas where strong buying began. Mark the base of a strong move and wait for price to return with confirmation.",
      "fa": "مناطق عرضه جاهایی‌اند که فروش قوی آغاز شده و مناطق تقاضا جاهایی‌اند که خرید قوی آغاز شده است. پایه حرکت قوی را مشخص کنید و برای بازگشت همراه با تأیید صبر کنید.",
      "ps": "د عرضې سیمې د قوي پلور او د تقاضا سیمې د قوي پېرل د پیل ځایونه دي. د قوي حرکت بنسټ نښه کړئ او د تایید سره د بیې بېرته راتګ ته انتظار وکړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for supply and demand zones. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «مناطق عرضه و تقاضا» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د عرضې او تقاضا سیمې» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use supply and demand zones?",
        "fa": "روش محتاطانه استفاده از «مناطق عرضه و تقاضا» چیست؟",
        "ps": "د «د عرضې او تقاضا سیمې» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-05",
    "course": "Intermediate",
    "order": 5,
    "title": {
      "en": "Candlestick Patterns",
      "fa": "الگوهای کندل‌استیک",
      "ps": "د شمعو بڼې"
    },
    "content": {
      "en": "Candles show open, high, low, and close. Pin bars, engulfing candles, and dojis describe buyer and seller behaviour, but none guarantees a reversal. Context and candle close matter.",
      "fa": "کندل‌ها قیمت آغاز، بالا، پایین و پایانی را نشان می‌دهند. پین‌بار، پوشا و دوجی رفتار خریدار و فروشنده را توصیف می‌کنند، اما برگشت را تضمین نمی‌کنند.",
      "ps": "شمعونه پرانیسته، لوړه، ټیټه او تړلې بیه ښيي. پین بار، انګلفنګ او دوجي د پېرودونکي او پلورونکي چلند ښيي، خو بدلون نه تضمینوي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for candlestick patterns. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «الگوهای کندل‌استیک» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د شمعو بڼې» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use candlestick patterns?",
        "fa": "روش محتاطانه استفاده از «الگوهای کندل‌استیک» چیست؟",
        "ps": "د «د شمعو بڼې» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-06",
    "course": "Intermediate",
    "order": 6,
    "title": {
      "en": "Chart Patterns",
      "fa": "الگوهای نموداری",
      "ps": "د چارټ بڼې"
    },
    "content": {
      "en": "Triangles, flags, rectangles, and head-and-shoulders describe recurring price structures. Treat them as possible scenarios, not automatic signals. Wait for a close and manage risk.",
      "fa": "مثلث، پرچم، مستطیل و سر و شانه ساختارهای تکراری قیمت‌اند. آن‌ها را سناریوهای احتمالی بدانید، نه سیگنال خودکار. منتظر بسته‌شدن کندل بمانید و ریسک را مدیریت کنید.",
      "ps": "مثلث، بیرغ، مستطیل او سر او اوږې د بیې تکراري جوړښتونه دي. احتمالي سناریوګانې یې وګڼئ، نه اتومات نښې. د شمعې تړل کېدو ته انتظار وکړئ او خطر مدیریت کړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for chart patterns. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «الگوهای نموداری» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د چارټ بڼې» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use chart patterns?",
        "fa": "روش محتاطانه استفاده از «الگوهای نموداری» چیست؟",
        "ps": "د «د چارټ بڼې» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-07",
    "course": "Intermediate",
    "order": 7,
    "title": {
      "en": "Breakouts and Fakeouts",
      "fa": "شکست‌ها و شکست‌های کاذب",
      "ps": "ماتېدنې او دروغجنې ماتېدنې"
    },
    "content": {
      "en": "A breakout moves beyond a defined boundary; a fakeout quickly returns inside. Look for candle-close confirmation and follow-through. Do not chase an extended move.",
      "fa": "ماتدگی از مرز مشخص عبور می‌کند؛ شکست کاذب سریعاً به محدوده برمی‌گردد. بسته‌شدن کندل و ادامه حرکت را بررسی کنید و دنبال حرکت کشیده نروید.",
      "ps": "ماتېدنه له ټاکلې پولې اوړي؛ دروغجنه ماتېدنه ژر بېرته دننه راځي. د شمعې تړل او دوام وګورئ او اوږد حرکت مه تعقیبوئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for breakouts and fakeouts. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «شکست‌ها و شکست‌های کاذب» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «ماتېدنې او دروغجنې ماتېدنې» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use breakouts and fakeouts?",
        "fa": "روش محتاطانه استفاده از «شکست‌ها و شکست‌های کاذب» چیست؟",
        "ps": "د «ماتېدنې او دروغجنې ماتېدنې» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-08",
    "course": "Intermediate",
    "order": 8,
    "title": {
      "en": "Retests and Pullbacks",
      "fa": "بازآزمایی و اصلاح قیمت",
      "ps": "بیا ازموینه او شاتګ"
    },
    "content": {
      "en": "A retest returns to a broken level; a pullback is a temporary move against the trend. Either can fail. Require a trigger and place the stop beyond invalidation.",
      "fa": "بازآزمایی بازگشت به سطح شکسته‌شده است؛ اصلاح حرکت موقت خلاف روند است. هر دو ممکن است ناکام شوند. سیگنال بخواهید و حد ضرر را پشت نقطه بی‌اعتباری بگذارید.",
      "ps": "بیا ازموینه ماتې شوې کچې ته بېرته راتګ دی؛ شاتګ د روند پر خلاف لنډ حرکت دی. دواړه ناکامېدای شي. نښه وغواړئ او سټاپ د ناسمېدو هاخوا کېږدئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for retests and pullbacks. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «بازآزمایی و اصلاح قیمت» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «بیا ازموینه او شاتګ» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use retests and pullbacks?",
        "fa": "روش محتاطانه استفاده از «بازآزمایی و اصلاح قیمت» چیست؟",
        "ps": "د «بیا ازموینه او شاتګ» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-09",
    "course": "Intermediate",
    "order": 9,
    "title": {
      "en": "Fibonacci Retracement",
      "fa": "فیبوناچی اصلاحی",
      "ps": "د فبوناچي بېرته راګرځېدنه"
    },
    "content": {
      "en": "Fibonacci ratios such as 38.2%, 50%, and 61.8% map possible pullback areas between a swing low and high. They are not magic levels; combine them with structure and confirmation.",
      "fa": "نسبت‌های ۳۸٫۲، ۵۰ و ۶۱٫۸ درصد نواحی احتمالی اصلاح را نشان می‌دهند. این سطوح جادویی نیستند؛ آن‌ها را با ساختار و تأیید ترکیب کنید.",
      "ps": "۳۸٫۲، ۵۰ او ۶۱٫۸ سلنه د شاتګ احتمالي سیمې ښيي. دا جادويي کچې نه دي؛ له جوړښت او تایید سره یې وکاروئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for fibonacci retracement. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «فیبوناچی اصلاحی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د فبوناچي بېرته راګرځېدنه» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use fibonacci retracement?",
        "fa": "روش محتاطانه استفاده از «فیبوناچی اصلاحی» چیست؟",
        "ps": "د «د فبوناچي بېرته راګرځېدنه» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-10",
    "course": "Intermediate",
    "order": 10,
    "title": {
      "en": "Moving Averages",
      "fa": "میانگین‌های متحرک",
      "ps": "خوځنده منځنۍ"
    },
    "content": {
      "en": "Moving averages smooth past prices. Short averages react faster and long averages slower. Crossovers lag, so use averages as context with price structure, not as standalone signals.",
      "fa": "میانگین متحرک قیمت گذشته را هموار می‌کند. میانگین کوتاه سریع‌تر و بلندمدت کندتر واکنش نشان می‌دهد. تقاطع‌ها تأخیری‌اند؛ آن‌ها را با ساختار قیمت ترکیب کنید.",
      "ps": "خوځنده منځنۍ پخوانۍ بیې نرموي. لنډه منځنۍ ژر او اوږده ورو غبرګون ښيي. تقاطع ځنډ لري؛ له جوړښت سره یې وکاروئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for moving averages. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «میانگین‌های متحرک» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «خوځنده منځنۍ» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use moving averages?",
        "fa": "روش محتاطانه استفاده از «میانگین‌های متحرک» چیست؟",
        "ps": "د «خوځنده منځنۍ» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-11",
    "course": "Intermediate",
    "order": 11,
    "title": {
      "en": "RSI Indicator",
      "fa": "شاخص قدرت نسبی",
      "ps": "د نسبي ځواک شاخص"
    },
    "content": {
      "en": "RSI measures momentum on a 0–100 scale. Readings above 70 or below 30 are not automatic reversal signals; strong trends can stay extreme. Confirm with price action.",
      "fa": "RSI شتاب را در مقیاس صفر تا صد می‌سنجد. بالای ۷۰ یا زیر ۳۰ سیگنال قطعی برگشت نیست؛ روند قوی می‌تواند در وضعیت افراطی بماند.",
      "ps": "RSI د صفر او سل ترمنځ د حرکت ځواک سنجوي. له ۷۰ پورته یا له ۳۰ ښکته حتمي بدلون نه دی؛ قوي روند همداسې پاتې کېدای شي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for rsi indicator. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «شاخص قدرت نسبی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د نسبي ځواک شاخص» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use rsi indicator?",
        "fa": "روش محتاطانه استفاده از «شاخص قدرت نسبی» چیست؟",
        "ps": "د «د نسبي ځواک شاخص» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-12",
    "course": "Intermediate",
    "order": 12,
    "title": {
      "en": "MACD Indicator",
      "fa": "شاخص مکدی",
      "ps": "د MACD شاخص"
    },
    "content": {
      "en": "MACD compares moving averages to show momentum shifts. Crossovers and histogram changes can lag and become noisy in ranges. Combine them with levels and market structure.",
      "fa": "MACD میانگین‌های متحرک را مقایسه می‌کند. تقاطع و تغییر هیستوگرام تأخیری‌اند و در بازار خنثی نویز دارند. آن‌ها را با سطوح و ساختار ترکیب کنید.",
      "ps": "MACD خوځنده منځنۍ پرتله کوي. تقاطع او د هستوګرام بدلون ځنډ لري او په رېنج کې ګډوډ وي. له کچو او جوړښت سره یې وکاروئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for macd indicator. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «شاخص مکدی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د MACD شاخص» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use macd indicator?",
        "fa": "روش محتاطانه استفاده از «شاخص مکدی» چیست؟",
        "ps": "د «د MACD شاخص» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-13",
    "course": "Intermediate",
    "order": 13,
    "title": {
      "en": "Multiple Timeframe Analysis",
      "fa": "تحلیل چندبازه‌ای",
      "ps": "د څو وخت‌چوکاټونو تحلیل"
    },
    "content": {
      "en": "Use a higher timeframe for trend and key levels, and a lower timeframe to refine an entry. Too many timeframes can create conflicting signals. Keep a consistent hierarchy.",
      "fa": "برای روند و سطوح مهم از بازه بالاتر و برای دقیق‌کردن ورود از بازه پایین‌تر استفاده کنید. بازه‌های زیاد سیگنال متناقض می‌سازند.",
      "ps": "د روند او مهمو کچو لپاره لوی وخت‌چوکاټ او د ننوتلو د دقیقولو لپاره کوچنی وکاروئ. ډېر وخت‌چوکاټونه متضادې نښې جوړوي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for multiple timeframe analysis. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «تحلیل چندبازه‌ای» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د څو وخت‌چوکاټونو تحلیل» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use multiple timeframe analysis?",
        "fa": "روش محتاطانه استفاده از «تحلیل چندبازه‌ای» چیست؟",
        "ps": "د «د څو وخت‌چوکاټونو تحلیل» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-14",
    "course": "Intermediate",
    "order": 14,
    "title": {
      "en": "Trading Sessions",
      "fa": "جلسات معاملاتی",
      "ps": "د سوداګرۍ ناستې"
    },
    "content": {
      "en": "Activity changes across Asian, London, and New York sessions. Volatility often rises around opens and overlaps, but varies by pair and news. Check session times in your platform timezone.",
      "fa": "فعالیت در نشست‌های آسیا، لندن و نیویورک تغییر می‌کند. نوسان هنگام آغاز و هم‌پوشانی ممکن است بیشتر شود؛ زمان را با منطقه زمانی پلتفرم بررسی کنید.",
      "ps": "فعالیت د اسیا، لندن او نیویارک په ناستو کې بدلېږي. نوسان د پیل او یوځای کېدو پر مهال ډېرېدای شي؛ وخت د پلېټفارم له مخې وګورئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for trading sessions. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «جلسات معاملاتی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د سوداګرۍ ناستې» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use trading sessions?",
        "fa": "روش محتاطانه استفاده از «جلسات معاملاتی» چیست؟",
        "ps": "د «د سوداګرۍ ناستې» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-15",
    "course": "Intermediate",
    "order": 15,
    "title": {
      "en": "Liquidity and Stop Clusters",
      "fa": "نقدشوندگی و تجمع حد ضرر",
      "ps": "نقدشوندګي او د سټاپونو راټولېدل"
    },
    "content": {
      "en": "Liquidity is the ease of matching orders. Stops may cluster around obvious highs and lows. Price can move through these areas, but avoid assuming every move is deliberate stop hunting.",
      "fa": "نقدشوندگی آسانی تطبیق سفارش‌هاست. حد ضررها ممکن است پیرامون سقف‌ها و کف‌های آشکار جمع شوند. از فرض شکار عمدی حد ضرر در هر حرکت پرهیز کنید.",
      "ps": "نقدشوندګي د امرونو د برابرېدو اسانتیا ده. سټاپونه د څرګندو څوکو او کچو شاوخوا راټولېدای شي. هر حرکت قصدي سټاپ ښکار مه ګڼئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for liquidity and stop clusters. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «نقدشوندگی و تجمع حد ضرر» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «نقدشوندګي او د سټاپونو راټولېدل» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use liquidity and stop clusters?",
        "fa": "روش محتاطانه استفاده از «نقدشوندگی و تجمع حد ضرر» چیست؟",
        "ps": "د «نقدشوندګي او د سټاپونو راټولېدل» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-16",
    "course": "Intermediate",
    "order": 16,
    "title": {
      "en": "Entry and Exit Planning",
      "fa": "برنامه‌ریزی ورود و خروج",
      "ps": "د ننوتلو او وتلو پلان"
    },
    "content": {
      "en": "Define entry trigger, stop, target, position size, and skip conditions before placing an order. A written plan reduces impulsive changes and makes results reviewable.",
      "fa": "پیش از سفارش، سیگنال ورود، حد ضرر، هدف، حجم و شرایط کنارگذاشتن معامله را تعیین کنید. برنامه مکتوب تصمیم‌های عجولانه را کم می‌کند.",
      "ps": "د امر مخکې د ننوتلو نښه، سټاپ، هدف، اندازه او د معاملې پرېښودلو شرایط وټاکئ. لیکلی پلان ناڅاپي بدلونونه کموي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for entry and exit planning. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «برنامه‌ریزی ورود و خروج» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د ننوتلو او وتلو پلان» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use entry and exit planning?",
        "fa": "روش محتاطانه استفاده از «برنامه‌ریزی ورود و خروج» چیست؟",
        "ps": "د «د ننوتلو او وتلو پلان» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-17",
    "course": "Intermediate",
    "order": 17,
    "title": {
      "en": "Risk-to-Reward Ratio",
      "fa": "نسبت ریسک به بازده",
      "ps": "د خطر او ګټې نسبت"
    },
    "content": {
      "en": "Risk-to-reward compares planned loss with planned gain. A 1:2 ratio risks one unit to seek two. A high ratio does not guarantee profit; win rate, costs, and execution matter.",
      "fa": "نسبت ریسک به بازده زیان برنامه‌ریزی‌شده را با سود هدف مقایسه می‌کند. نسبت ۱ به ۲ یعنی یک واحد ریسک برای دو واحد هدف. نسبت بالا سود را تضمین نمی‌کند.",
      "ps": "د خطر او ګټې نسبت پلان شوی زیان له هدف شوې ګټې سره پرتله کوي. ۱:۲ یعنې یو واحد خطر د دوو واحدو هدف لپاره. لوړ نسبت ګټه نه تضمینوي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for risk-to-reward ratio. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «نسبت ریسک به بازده» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د خطر او ګټې نسبت» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use risk-to-reward ratio?",
        "fa": "روش محتاطانه استفاده از «نسبت ریسک به بازده» چیست؟",
        "ps": "د «د خطر او ګټې نسبت» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-18",
    "course": "Intermediate",
    "order": 18,
    "title": {
      "en": "Trading Psychology",
      "fa": "روان‌شناسی معامله‌گری",
      "ps": "د سوداګرۍ ارواپوهنه"
    },
    "content": {
      "en": "Fear, greed, and frustration can lead to early exits, oversized positions, and revenge trades. Use a written plan, breaks, and a journal. Stop when tired or emotionally unsettled.",
      "fa": "ترس، طمع و ناکامی می‌تواند به خروج زودهنگام، حجم زیاد و معامله انتقامی منجر شود. برنامه مکتوب، استراحت و ژورنال داشته باشید.",
      "ps": "وېره، حرص او ناهیلۍ ژر وتلو، لویې معاملې او غچ اخیستونکې معاملې جوړوي. لیکلی پلان، وقفه او ژورنال وکاروئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for trading psychology. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «روان‌شناسی معامله‌گری» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د سوداګرۍ ارواپوهنه» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use trading psychology?",
        "fa": "روش محتاطانه استفاده از «روان‌شناسی معامله‌گری» چیست؟",
        "ps": "د «د سوداګرۍ ارواپوهنه» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-19",
    "course": "Intermediate",
    "order": 19,
    "title": {
      "en": "Building a Trading Strategy",
      "fa": "ساخت استراتژی معاملاتی",
      "ps": "د سوداګرۍ ستراتیژي جوړول"
    },
    "content": {
      "en": "A strategy needs precise rules for market, timeframe, setup, entry, exit, and risk. Rules should be repeatable and testable. Avoid adding indicators without a clear purpose.",
      "fa": "استراتژی به قوانین دقیق برای بازار، بازه، موقعیت، ورود، خروج و ریسک نیاز دارد. قوانین باید تکرارپذیر و قابل آزمون باشند. شاخص بی‌هدف اضافه نکنید.",
      "ps": "ستراتیژي د بازار، وخت، فرصت، ننوتلو، وتلو او خطر لپاره دقیق اصول غواړي. اصول باید تکرارېدونکي او د ازموینې وړ وي. بې موخې شاخصونه مه زیاتوی."
    },
    "example": {
      "en": "On a demo chart, apply the rule for building a trading strategy. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «ساخت استراتژی معاملاتی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د سوداګرۍ ستراتیژي جوړول» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use building a trading strategy?",
        "fa": "روش محتاطانه استفاده از «ساخت استراتژی معاملاتی» چیست؟",
        "ps": "د «د سوداګرۍ ستراتیژي جوړول» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "intermediate-20",
    "course": "Intermediate",
    "order": 20,
    "title": {
      "en": "Backtesting and Trading Journals",
      "fa": "بک‌تست و ژورنال معاملاتی",
      "ps": "بک ټېسټ او د معاملاتو ژورنال"
    },
    "content": {
      "en": "Backtesting applies written rules to historical charts. Record wins, losses, costs, and skipped setups. Historical results can mislead; forward-test on demo before risking money.",
      "fa": "بک‌تست قوانین را روی نمودار تاریخی اجرا می‌کند. برد، باخت، هزینه و موقعیت‌های کنارگذاشته‌شده را ثبت کنید. نتایج گذشته قطعی نیست؛ پیش از ریسک پول در دمو آزمایش کنید.",
      "ps": "بک ټېسټ اصول پر پخوانیو چارټونو پلي کوي. ګټې، زیانونه، لګښتونه او پرېښودل شوي فرصتونه ثبت کړئ. پخوانۍ پایلې ضمانت نه دي؛ د پیسو له خطر مخکې په ډیمو کې وازمویئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for backtesting and trading journals. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «بک‌تست و ژورنال معاملاتی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «بک ټېسټ او د معاملاتو ژورنال» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use backtesting and trading journals?",
        "fa": "روش محتاطانه استفاده از «بک‌تست و ژورنال معاملاتی» چیست؟",
        "ps": "د «بک ټېسټ او د معاملاتو ژورنال» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-01",
    "course": "Advanced",
    "order": 1,
    "title": {
      "en": "Market Regimes",
      "fa": "رژیم‌های بازار",
      "ps": "د بازار حالتونه"
    },
    "content": {
      "en": "Markets alternate between trends, ranges, and volatile conditions. A setup may work in one regime and fail in another. Classify the environment before selecting a method.",
      "fa": "بازار میان روند، محدوده و شرایط پرنوسان تغییر می‌کند. موقعیت ممکن است در یک وضعیت کار کند و در دیگری ناکام شود. پیش از انتخاب روش، وضعیت را تشخیص دهید.",
      "ps": "بازار د روند، رېنج او لوړ نوسان ترمنځ بدلېږي. یو فرصت په یوه حالت کې بریالی او بل کې ناکامېدای شي. لومړی حالت وپېژنئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for market regimes. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «رژیم‌های بازار» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د بازار حالتونه» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use market regimes?",
        "fa": "روش محتاطانه استفاده از «رژیم‌های بازار» چیست؟",
        "ps": "د «د بازار حالتونه» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-02",
    "course": "Advanced",
    "order": 2,
    "title": {
      "en": "Break of Structure and Change of Character",
      "fa": "شکست ساختار و تغییر رفتار",
      "ps": "د جوړښت ماتېدل او د چلند بدلون"
    },
    "content": {
      "en": "A break of structure moves beyond a meaningful swing point. A change-of-character label describes a possible early shift. Definitions vary; require a clear close and use your own written rules.",
      "fa": "شکست ساختار عبور از نقطه نوسانی مهم است. تغییر رفتار می‌تواند نشانه اولیه تغییر باشد. تعریف‌ها متفاوت‌اند؛ قوانین روشن و بسته‌شدن کندل را ملاک قرار دهید.",
      "ps": "د جوړښت ماتېدل له مهمې نوساني نقطې تېرېدل دي. د چلند بدلون د احتمالي لومړني بدلون نښه ده. روښانه اصول او د شمعې تړل کېدل وغواړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for break of structure and change of character. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «شکست ساختار و تغییر رفتار» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د جوړښت ماتېدل او د چلند بدلون» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use break of structure and change of character?",
        "fa": "روش محتاطانه استفاده از «شکست ساختار و تغییر رفتار» چیست؟",
        "ps": "د «د جوړښت ماتېدل او د چلند بدلون» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-03",
    "course": "Advanced",
    "order": 3,
    "title": {
      "en": "Premium, Discount and Equilibrium",
      "fa": "محدوده گران، ارزان و تعادل",
      "ps": "پریمیم، ډسکاونټ او تعادل"
    },
    "content": {
      "en": "In a chosen range, the upper half may be called premium and the lower half discount; the midpoint is equilibrium. These labels provide context but do not predict a reversal.",
      "fa": "په محدوده انتخابی، نیمه بالا گران و نیمه پایین ارزان و نقطه میانی تعادل نامیده می‌شود. این مفاهیم زمینه می‌دهند، اما برگشت را پیش‌بینی نمی‌کنند.",
      "ps": "په ټاکلي رېنج کې پورته نیمایي پریمیم، ښکته ډسکاونټ او منځ تعادل دی. دا شرایط ښيي، خو بدلون نه تضمینوي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for premium, discount and equilibrium. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «محدوده گران، ارزان و تعادل» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «پریمیم، ډسکاونټ او تعادل» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use premium, discount and equilibrium?",
        "fa": "روش محتاطانه استفاده از «محدوده گران، ارزان و تعادل» چیست؟",
        "ps": "د «پریمیم، ډسکاونټ او تعادل» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-04",
    "course": "Advanced",
    "order": 4,
    "title": {
      "en": "Fair Value Gaps and Imbalances",
      "fa": "شکاف ارزش منصفانه و عدم تعادل",
      "ps": "د عادلانه ارزښت تشې او نابرابري"
    },
    "content": {
      "en": "Some traders identify a three-candle imbalance as a fair value gap. Price may revisit it, but not every gap fills. Define objective candle rules and test failures as well as successes.",
      "fa": "برخی معامله‌گران فاصله سه کندلی را عدم تعادل می‌نامند. قیمت ممکن بازگردد، اما همه شکاف‌ها پر نمی‌شوند. قوانین عینی تعیین و شکست‌ها را نیز آزمایش کنید.",
      "ps": "ځینې سوداګر د درې شمعو تشه نابرابري بولي. بیه بېرته راتللی شي، خو هره تشه نه ډکېږي. څرګند اصول وټاکئ او ناکامۍ هم وازمویئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for fair value gaps and imbalances. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «شکاف ارزش منصفانه و عدم تعادل» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د عادلانه ارزښت تشې او نابرابري» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use fair value gaps and imbalances?",
        "fa": "روش محتاطانه استفاده از «شکاف ارزش منصفانه و عدم تعادل» چیست؟",
        "ps": "د «د عادلانه ارزښت تشې او نابرابري» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-05",
    "course": "Advanced",
    "order": 5,
    "title": {
      "en": "Order Flow and Market Depth",
      "fa": "جریان سفارش‌ها و عمق بازار",
      "ps": "د امرونو جریان او د بازار ژورتیا"
    },
    "content": {
      "en": "Order-flow tools show different data depending on venue and platform. Spot forex is decentralised, so one broker feed is not the entire market. Treat the data as partial evidence.",
      "fa": "ابزار جریان سفارش بسته به بازار و پلتفرم داده‌های متفاوت نشان می‌دهند. فارکس نقدی غیرمتمرکز است و فید یک کارگزار کل بازار نیست.",
      "ps": "د امرونو جریان وسایل د بازار او پلېټفارم له مخې بېلابېل معلومات ښيي. سپاټ فارکس غیرمتمرکز دی؛ د یوه بروکر فیډ ټول بازار نه دی."
    },
    "example": {
      "en": "On a demo chart, apply the rule for order flow and market depth. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «جریان سفارش‌ها و عمق بازار» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د امرونو جریان او د بازار ژورتیا» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use order flow and market depth?",
        "fa": "روش محتاطانه استفاده از «جریان سفارش‌ها و عمق بازار» چیست؟",
        "ps": "د «د امرونو جریان او د بازار ژورتیا» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-06",
    "course": "Advanced",
    "order": 6,
    "title": {
      "en": "Forex Tick Volume",
      "fa": "حجم تیک در فارکس",
      "ps": "په فارکس کې ټیک حجم"
    },
    "content": {
      "en": "Spot forex has no single consolidated exchange volume. Tick volume counts price updates, not all contracts traded. It can be an activity proxy but is incomplete.",
      "fa": "فارکس نقدی حجم واحد متمرکز ندارد. حجم تیک تغییرات قیمت را می‌شمارد، نه همه قراردادها را. شاخص فعالیت است، اما کامل نیست.",
      "ps": "سپاټ فارکس یو واحد ټولیز حجم نه لري. ټیک حجم د بیې بدلونونه شمېري، ټول قراردادونه نه؛ یوازې د فعالیت نیمګړې نښه ده."
    },
    "example": {
      "en": "On a demo chart, apply the rule for forex tick volume. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «حجم تیک در فارکس» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «په فارکس کې ټیک حجم» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use forex tick volume?",
        "fa": "روش محتاطانه استفاده از «حجم تیک در فارکس» چیست؟",
        "ps": "د «په فارکس کې ټیک حجم» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-07",
    "course": "Advanced",
    "order": 7,
    "title": {
      "en": "Volatility Breakout Models",
      "fa": "مدل‌های شکست نوسان",
      "ps": "د نوسان د ماتېدو ماډلونه"
    },
    "content": {
      "en": "These models look for price to leave a compressed range. Direction is unknown until a break occurs. Use a confirmed trigger, avoid chasing, and reduce size when volatility expands sharply.",
      "fa": "این مدل‌ها خروج قیمت از محدوده فشرده را دنبال می‌کنند. جهت تا زمان شکست معلوم نیست. سیگنال تأییدشده بخواهید و هنگام افزایش شدید نوسان حجم را کم کنید.",
      "ps": "دا ماډلونه له تنګې سیمې د بیې وتل لټوي. لوری تر ماتېدو نه معلومېږي. تایید وغواړئ او د نوسان په زیاتېدو اندازه کمه کړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for volatility breakout models. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «مدل‌های شکست نوسان» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د نوسان د ماتېدو ماډلونه» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use volatility breakout models?",
        "fa": "روش محتاطانه استفاده از «مدل‌های شکست نوسان» چیست؟",
        "ps": "د «د نوسان د ماتېدو ماډلونه» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-08",
    "course": "Advanced",
    "order": 8,
    "title": {
      "en": "Statistical Expectancy",
      "fa": "امید ریاضی آماری",
      "ps": "احتمالي تمه"
    },
    "content": {
      "en": "Expectancy estimates average outcome per trade: win rate times average win minus loss rate times average loss. Include costs and use a sufficiently large sample. It is an estimate, not a promise.",
      "fa": "تمه میانگین نتیجه هر معامله را برآورد می‌کند: نرخ برد ضرب در میانگین سود منهای نرخ باخت ضرب در میانگین زیان. هزینه‌ها و نمونه کافی را لحاظ کنید.",
      "ps": "تمه د هرې معاملې منځنۍ پایله اټکلوي: د بریا کچه × منځنۍ ګټه، منفي د بایللو کچه × منځنی زیان. لګښتونه او کافي نمونه حساب کړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for statistical expectancy. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «امید ریاضی آماری» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «احتمالي تمه» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use statistical expectancy?",
        "fa": "روش محتاطانه استفاده از «امید ریاضی آماری» چیست؟",
        "ps": "د «احتمالي تمه» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-09",
    "course": "Advanced",
    "order": 9,
    "title": {
      "en": "Monte Carlo Analysis",
      "fa": "تحلیل مونت‌کارلو",
      "ps": "د مونټي کارلو تحلیل"
    },
    "content": {
      "en": "Monte Carlo simulation reshuffles or simulates trade results to explore possible losing streaks and drawdowns. Results depend on assumptions and do not guarantee a future path.",
      "fa": "شبیه‌سازی مونت‌کارلو نتایج را بازچینی می‌کند تا رشته زیان و افت سرمایه بررسی شود. نتیجه به فرض‌ها وابسته است و آینده را تضمین نمی‌کند.",
      "ps": "مونټي کارلو پایلې بیا ګډوي یا شبیه کوي، څو د زیان لړۍ او ډراډاون وڅېړي. پایله پر فرضونو ولاړه ده او راتلونکی نه تضمینوي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for monte carlo analysis. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «تحلیل مونت‌کارلو» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د مونټي کارلو تحلیل» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use monte carlo analysis?",
        "fa": "روش محتاطانه استفاده از «تحلیل مونت‌کارلو» چیست؟",
        "ps": "د «د مونټي کارلو تحلیل» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-10",
    "course": "Advanced",
    "order": 10,
    "title": {
      "en": "Walk-Forward Testing",
      "fa": "آزمون پیش‌رونده",
      "ps": "مخ پر وړاندې ازموینه"
    },
    "content": {
      "en": "Develop rules on earlier data and evaluate them on later unseen data. Keep a final untouched sample where possible. Repeated tuning can still overfit.",
      "fa": "قوانین را با داده قدیمی بسازید و با داده بعدیِ دیده‌نشده ارزیابی کنید. در صورت امکان نمونه نهایی را دست‌نخورده نگه دارید.",
      "ps": "اصول په پخوانیو معلوماتو جوړ او په وروسته نه لیدل شوو معلوماتو وازمویئ. وروستۍ نمونه که شونې وي جلا وساتئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for walk-forward testing. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «آزمون پیش‌رونده» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «مخ پر وړاندې ازموینه» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use walk-forward testing?",
        "fa": "روش محتاطانه استفاده از «آزمون پیش‌رونده» چیست؟",
        "ps": "د «مخ پر وړاندې ازموینه» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-11",
    "course": "Advanced",
    "order": 11,
    "title": {
      "en": "Overfitting and Data Snooping",
      "fa": "بیش‌برازش و جست‌وجوی داده",
      "ps": "له معلوماتو سره زیات سمون"
    },
    "content": {
      "en": "Overfitting happens when rules fit historical data too closely and fail on new data. Too many parameters and repeated optimisation increase this risk. Prefer simple rules and out-of-sample tests.",
      "fa": "بیش‌برازش یعنی سازگاری بیش از حد با داده گذشته و عملکرد ضعیف در داده جدید. پارامترهای زیاد و بهینه‌سازی مکرر خطر را بالا می‌برند.",
      "ps": "Overfitting د پخوانیو معلوماتو سره ډېر سمون او په نوو معلوماتو کې ناکامي ده. ډېر پارامترونه او تکراري اصلاح خطر زیاتوي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for overfitting and data snooping. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «بیش‌برازش و جست‌وجوی داده» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «له معلوماتو سره زیات سمون» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use overfitting and data snooping?",
        "fa": "روش محتاطانه استفاده از «بیش‌برازش و جست‌وجوی داده» چیست؟",
        "ps": "د «له معلوماتو سره زیات سمون» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-12",
    "course": "Advanced",
    "order": 12,
    "title": {
      "en": "Algorithmic Trading Basics",
      "fa": "مبانی معامله‌گری الگوریتمی",
      "ps": "د الګوریتمي سوداګرۍ بنسټونه"
    },
    "content": {
      "en": "Algorithms turn explicit rules into code. Robust automation needs reliable data, realistic costs, error handling, position limits, and monitoring. Automation cannot make a weak strategy profitable.",
      "fa": "الگوریتم قوانین روشن را به کد تبدیل می‌کند. سیستم به داده مطمئن، هزینه واقعی، مدیریت خطا، محدودیت موقعیت و نظارت نیاز دارد. خودکارسازی استراتژی ضعیف را سودآور نمی‌کند.",
      "ps": "الګوریتم څرګند اصول کوډوي. باوري اتومات سیستم سم معلومات، واقعي لګښتونه، د تېروتنې اداره، د معاملې حدود او څارنه غواړي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for algorithmic trading basics. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «مبانی معامله‌گری الگوریتمی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د الګوریتمي سوداګرۍ بنسټونه» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use algorithmic trading basics?",
        "fa": "روش محتاطانه استفاده از «مبانی معامله‌گری الگوریتمی» چیست؟",
        "ps": "د «د الګوریتمي سوداګرۍ بنسټونه» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-13",
    "course": "Advanced",
    "order": 13,
    "title": {
      "en": "Execution Quality",
      "fa": "کیفیت اجرا",
      "ps": "د اجرا کیفیت"
    },
    "content": {
      "en": "Execution quality includes fill price, speed, rejections, requotes, and slippage. Compare many trades and read broker terms; do not judge from one event.",
      "fa": "کیفیت اجرا شامل قیمت اجرا، سرعت، رد سفارش، قیمت‌گذاری مجدد و لغزش است. معاملات متعدد را مقایسه و شرایط کارگزار را بررسی کنید.",
      "ps": "د اجرا کیفیت د ډکېدو بیه، سرعت، رد، بیا نرخ او سلېپج رانغاړي. ډېرې معاملې پرتله او د بروکر شرایط ولولئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for execution quality. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «کیفیت اجرا» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د اجرا کیفیت» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use execution quality?",
        "fa": "روش محتاطانه استفاده از «کیفیت اجرا» چیست؟",
        "ps": "د «د اجرا کیفیت» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-14",
    "course": "Advanced",
    "order": 14,
    "title": {
      "en": "Portfolio-Level Risk",
      "fa": "ریسک در سطح پرتفوی",
      "ps": "د ټول پورټفولیو خطر"
    },
    "content": {
      "en": "Assess all open positions together. Several trades may share currency exposure or correlation. Set a maximum combined risk rather than judging every trade separately.",
      "fa": "همه موقعیت‌های باز را با هم ارزیابی کنید. چند معامله ممکن است مواجهه ارزی مشترک داشته باشند. سقف ریسک مجموعی تعیین کنید.",
      "ps": "ټولې پرانیستې معاملې یوځای وارزوئ. څو معاملې ګډ اسعار یا تړاو لرلی شي. د ټول خطر حد وټاکئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for portfolio-level risk. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «ریسک در سطح پرتفوی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د ټول پورټفولیو خطر» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use portfolio-level risk?",
        "fa": "روش محتاطانه استفاده از «ریسک در سطح پرتفوی» چیست؟",
        "ps": "د «د ټول پورټفولیو خطر» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-15",
    "course": "Advanced",
    "order": 15,
    "title": {
      "en": "Drawdown Analysis",
      "fa": "تحلیل افت سرمایه",
      "ps": "د پانګې د کمېدو تحلیل"
    },
    "content": {
      "en": "Drawdown is the fall from an equity peak to a later low. Recovery requires a larger percentage gain than the percentage lost. Track size, duration, and causes.",
      "fa": "افت سرمایه کاهش از اوج موجودی تا کف بعدی است. جبران به درصد سودی بیشتر از درصد زیان نیاز دارد. اندازه، مدت و علت را ثبت کنید.",
      "ps": "ډراډاون د حساب له لوړې کچې تر ټیټې کچې کمښت دی. جبران تر زیان لوړه سلنه ګټه غواړي. اندازه، موده او لامل ثبت کړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for drawdown analysis. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «تحلیل افت سرمایه» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د پانګې د کمېدو تحلیل» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use drawdown analysis?",
        "fa": "روش محتاطانه استفاده از «تحلیل افت سرمایه» چیست؟",
        "ps": "د «د پانګې د کمېدو تحلیل» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-16",
    "course": "Advanced",
    "order": 16,
    "title": {
      "en": "Adaptive Strategy Rules",
      "fa": "قوانین استراتژی تطبیقی",
      "ps": "د تطبیقي ستراتیژۍ اصول"
    },
    "content": {
      "en": "An adaptive system changes rules only when predefined conditions occur. Do not improvise after losses. Limit regimes and test every condition separately to avoid overfitting.",
      "fa": "سیستم تطبیقی فقط با شرایط از پیش تعیین‌شده تغییر می‌کند. پس از زیان بداهه‌کاری نکنید. وضعیت‌ها را محدود و هر شرط را جداگانه آزمایش کنید.",
      "ps": "تطبیقي سیستم یوازې د مخکې ټاکلو شرایطو پر مهال بدلېږي. له زیان وروسته ناڅاپي بدلون مه کوئ. حالتونه محدود او هر شرط جلا وازمویئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for adaptive strategy rules. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «قوانین استراتژی تطبیقی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د تطبیقي ستراتیژۍ اصول» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use adaptive strategy rules?",
        "fa": "روش محتاطانه استفاده از «قوانین استراتژی تطبیقی» چیست؟",
        "ps": "د «د تطبیقي ستراتیژۍ اصول» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-17",
    "course": "Advanced",
    "order": 17,
    "title": {
      "en": "Trading Plan Documentation",
      "fa": "مستندسازی برنامه معاملاتی",
      "ps": "د سوداګرۍ پلان لیکل"
    },
    "content": {
      "en": "Document instruments, sessions, setups, risk, execution, review, and emergency rules. Clear documentation makes performance measurable and repeatable.",
      "fa": "ابزارها، نشست‌ها، موقعیت‌ها، ریسک، اجرا، مرور و قوانین اضطراری را مستند کنید. مستندسازی روشن عملکرد را قابل سنجش می‌کند.",
      "ps": "وسایل، ناستې، فرصتونه، خطر، اجرا، بیاکتنه او بېړني اصول ولیکئ. روښانه پلان فعالیت د اندازه کولو وړ کوي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for trading plan documentation. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «مستندسازی برنامه معاملاتی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د سوداګرۍ پلان لیکل» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use trading plan documentation?",
        "fa": "روش محتاطانه استفاده از «مستندسازی برنامه معاملاتی» چیست؟",
        "ps": "د «د سوداګرۍ پلان لیکل» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-18",
    "course": "Advanced",
    "order": 18,
    "title": {
      "en": "Demo-to-Live Transition",
      "fa": "انتقال از دمو به واقعی",
      "ps": "له ډیمو څخه ژوندۍ معاملې ته تګ"
    },
    "content": {
      "en": "Move gradually after consistent demo execution and realistic testing. Start with the smallest practical risk; live fills and emotions may differ from demo.",
      "fa": "پس از اجرای منظم و آزمون واقع‌بینانه، تدریجی وارد حساب واقعی شوید. با کمترین ریسک عملی شروع کنید؛ اجرا و احساسات متفاوت‌اند.",
      "ps": "له منظم ډیمو او واقعي ازموینې وروسته ورو ژوندۍ حساب ته لاړ شئ. له تر ټولو کوچني عملي خطره پیل وکړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for demo-to-live transition. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «انتقال از دمو به واقعی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «له ډیمو څخه ژوندۍ معاملې ته تګ» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use demo-to-live transition?",
        "fa": "روش محتاطانه استفاده از «انتقال از دمو به واقعی» چیست؟",
        "ps": "د «له ډیمو څخه ژوندۍ معاملې ته تګ» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-19",
    "course": "Advanced",
    "order": 19,
    "title": {
      "en": "Advanced Strategy Research",
      "fa": "پژوهش پیشرفته استراتژی",
      "ps": "د ستراتیژۍ پرمختللې څېړنه"
    },
    "content": {
      "en": "Research should include a hypothesis, written rules, quality data, costs, out-of-sample testing, and ongoing monitoring. Avoid claims based on a few winning screenshots.",
      "fa": "پژوهش باید فرضیه، قوانین مکتوب، داده باکیفیت، هزینه، آزمون خارج از نمونه و نظارت داشته باشد. به چند تصویر معامله برنده اعتماد نکنید.",
      "ps": "څېړنه فرضیه، لیکلي اصول، ښه معلومات، لګښتونه، له نمونې بهر ازموینه او څارنه غواړي. پر څو ګټونکو انځورونو باور مه کوئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for advanced strategy research. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «پژوهش پیشرفته استراتژی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د ستراتیژۍ پرمختللې څېړنه» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use advanced strategy research?",
        "fa": "روش محتاطانه استفاده از «پژوهش پیشرفته استراتژی» چیست؟",
        "ps": "د «د ستراتیژۍ پرمختللې څېړنه» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "advanced-20",
    "course": "Advanced",
    "order": 20,
    "title": {
      "en": "Strategy Robustness",
      "fa": "استحکام استراتژی",
      "ps": "د ستراتیژۍ پیاوړتیا"
    },
    "content": {
      "en": "A robust strategy works across reasonable parameter changes and different market periods. If tiny changes destroy results, the method may be fragile. Test realistic costs and unseen data.",
      "fa": "استراتژی مستحکم با تغییرات منطقی پارامتر و دوره‌های مختلف کار می‌کند. اگر تغییر کوچک نتیجه را نابود کند، روش شکننده است. هزینه واقعی و داده دیده‌نشده را آزمایش کنید.",
      "ps": "پیاوړې ستراتیژي د پارامترونو په معقولو بدلونونو او بېلابېلو دورو کې کار کوي. که لږ بدلون پایله خرابوي، ستراتیژي کمزورې ده. واقعي لګښتونه وازمویئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for strategy robustness. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «استحکام استراتژی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د ستراتیژۍ پیاوړتیا» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use strategy robustness?",
        "fa": "روش محتاطانه استفاده از «استحکام استراتژی» چیست؟",
        "ps": "د «د ستراتیژۍ پیاوړتیا» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-01",
    "course": "Risk Management",
    "order": 1,
    "title": {
      "en": "Capital Preservation First",
      "fa": "حفظ سرمایه در اولویت",
      "ps": "د پانګې ساتنه لومړیتوب لري"
    },
    "content": {
      "en": "The first goal is to protect capital and remain able to learn. No strategy wins every trade. Limit exposure, avoid excessive leverage, and accept that not trading is a valid choice.",
      "fa": "هدف نخست حفظ سرمایه و امکان ادامه یادگیری است. هیچ استراتژی همیشه برنده نیست. مواجهه را محدود و از اهرم زیاد پرهیز کنید.",
      "ps": "لومړی هدف د پانګې ساتل دي. هېڅ ستراتیژي هر وخت نه ګټي. خطر محدود او له ډېر لیوریج ډډه وکړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for capital preservation first. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «حفظ سرمایه در اولویت» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د پانګې ساتنه لومړیتوب لري» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use capital preservation first?",
        "fa": "روش محتاطانه استفاده از «حفظ سرمایه در اولویت» چیست؟",
        "ps": "د «د پانګې ساتنه لومړیتوب لري» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-02",
    "course": "Risk Management",
    "order": 2,
    "title": {
      "en": "Position Sizing",
      "fa": "محاسبه حجم معامله",
      "ps": "د معاملې اندازه محاسبه کول"
    },
    "content": {
      "en": "Calculate position size from the cash risk and stop distance. A wider stop generally means a smaller position for the same risk. Check pip value and contract specifications.",
      "fa": "حجم را بر اساس ریسک پولی و فاصله حد ضرر محاسبه کنید. حد ضرر دورتر برای ریسک یکسان به حجم کمتر نیاز دارد.",
      "ps": "اندازه د پیسو د خطر او د سټاپ واټن له مخې محاسبه کړئ. لرې سټاپ د هماغه خطر لپاره کوچنۍ اندازه غواړي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for position sizing. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «محاسبه حجم معامله» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د معاملې اندازه محاسبه کول» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use position sizing?",
        "fa": "روش محتاطانه استفاده از «محاسبه حجم معامله» چیست؟",
        "ps": "د «د معاملې اندازه محاسبه کول» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-03",
    "course": "Risk Management",
    "order": 3,
    "title": {
      "en": "Fixed Fractional Risk",
      "fa": "ریسک درصد ثابت",
      "ps": "ثابت سلنه خطر"
    },
    "content": {
      "en": "Risking a fixed fraction of current equity makes cash risk change with the account. Even small percentages can compound during losing streaks. Choose conservatively and test.",
      "fa": "ریسک درصدی از موجودی باعث می‌شود مقدار پولی با حساب تغییر کند. حتی درصد کوچک در رشته زیان جمع می‌شود. محافظه‌کارانه انتخاب و آزمایش کنید.",
      "ps": "د حساب د یوې ثابتې سلنې خطر د حساب له بدلون سره پیسې بدلوي. کوچنۍ سلنه هم د زیانونو په لړۍ کې راټولېږي. محتاط اوسئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for fixed fractional risk. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «ریسک درصد ثابت» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «ثابت سلنه خطر» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use fixed fractional risk?",
        "fa": "روش محتاطانه استفاده از «ریسک درصد ثابت» چیست؟",
        "ps": "د «ثابت سلنه خطر» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-04",
    "course": "Risk Management",
    "order": 4,
    "title": {
      "en": "Leverage and Margin",
      "fa": "اهرم و مارجین",
      "ps": "لیوریج او مارجن"
    },
    "content": {
      "en": "Leverage magnifies gains and losses. Margin is collateral, not a measure of safe risk. High available leverage does not mean you should use a large position.",
      "fa": "اهرم سود و زیان را بزرگ می‌کند. مارجین وثیقه است، نه معیار ریسک امن. اهرم بالا به معنی معامله بزرگ نیست.",
      "ps": "لیوریج ګټه او زیان دواړه لویوي. مارجن تضمین دی، د خوندي خطر اندازه نه ده. لوړ لیوریج د لویې معاملې معنا نه لري."
    },
    "example": {
      "en": "On a demo chart, apply the rule for leverage and margin. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «اهرم و مارجین» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «لیوریج او مارجن» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use leverage and margin?",
        "fa": "روش محتاطانه استفاده از «اهرم و مارجین» چیست؟",
        "ps": "د «لیوریج او مارجن» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-05",
    "course": "Risk Management",
    "order": 5,
    "title": {
      "en": "Daily and Weekly Loss Limits",
      "fa": "حد زیان روزانه و هفتگی",
      "ps": "د ورځې او اونۍ د زیان حدود"
    },
    "content": {
      "en": "Set daily and weekly loss limits before trading. When reached, stop and review. Do not increase size or add funds to recover quickly.",
      "fa": "حد زیان روزانه و هفتگی را پیش از معامله تعیین کنید. با رسیدن به حد، توقف و بررسی کنید؛ برای جبران سریع حجم را بالا نبرید.",
      "ps": "د ورځې او اونۍ د زیان حدونه مخکې وټاکئ. حد ته په رسېدو ودرېږئ؛ د ژر جبران لپاره اندازه مه لوړوئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for daily and weekly loss limits. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «حد زیان روزانه و هفتگی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د ورځې او اونۍ د زیان حدود» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use daily and weekly loss limits?",
        "fa": "روش محتاطانه استفاده از «حد زیان روزانه و هفتگی» چیست؟",
        "ps": "د «د ورځې او اونۍ د زیان حدود» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-06",
    "course": "Risk Management",
    "order": 6,
    "title": {
      "en": "Risk of Ruin",
      "fa": "احتمال نابودی سرمایه",
      "ps": "د پانګې د له منځه تلو خطر"
    },
    "content": {
      "en": "Risk of ruin rises with excessive risk per trade, negative expectancy, and losing streaks. Small risk and adequate capital buffers reduce the chance of catastrophic loss.",
      "fa": "خطر نابودی با ریسک زیاد، امید ریاضی منفی و رشته زیان افزایش می‌یابد. ریسک کم و حاشیه سرمایه کافی خطر فاجعه را کاهش می‌دهد.",
      "ps": "د ډېر خطر، منفي تمې او پرله‌پسې زیانونو له امله د پانګې د له منځه تلو خطر لوړېږي. لږ خطر یې کموي."
    },
    "example": {
      "en": "On a demo chart, apply the rule for risk of ruin. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «احتمال نابودی سرمایه» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د پانګې د له منځه تلو خطر» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use risk of ruin?",
        "fa": "روش محتاطانه استفاده از «احتمال نابودی سرمایه» چیست؟",
        "ps": "د «د پانګې د له منځه تلو خطر» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-07",
    "course": "Risk Management",
    "order": 7,
    "title": {
      "en": "Stop-Loss Gaps and Slippage",
      "fa": "گپ حد ضرر و لغزش",
      "ps": "د سټاپ ګپ او سلېپج"
    },
    "content": {
      "en": "A stop is not a guaranteed fill price. Gaps and fast markets may cause slippage. Avoid oversized exposure around major events and understand broker execution rules.",
      "fa": "حد ضرر قیمت اجرای تضمینی نیست. گپ و بازار سریع لغزش ایجاد می‌کند. هنگام رویداد مهم از حجم زیاد پرهیز و قوانین اجرا را بررسی کنید.",
      "ps": "سټاپ تضمین شوې اجرايي بیه نه ده. ګپ او چټک بازار سلېپج جوړوي. د مهمو پېښو پر مهال لوی خطر مه اخلئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for stop-loss gaps and slippage. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «گپ حد ضرر و لغزش» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د سټاپ ګپ او سلېپج» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use stop-loss gaps and slippage?",
        "fa": "روش محتاطانه استفاده از «گپ حد ضرر و لغزش» چیست؟",
        "ps": "د «د سټاپ ګپ او سلېپج» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-08",
    "course": "Risk Management",
    "order": 8,
    "title": {
      "en": "Weekend and Overnight Risk",
      "fa": "ریسک شبانه و آخر هفته",
      "ps": "د شپې او اونۍ پای خطر"
    },
    "content": {
      "en": "Overnight and weekend positions face gaps, swaps, news, and reduced liquidity. Decide in advance whether your plan allows holding and understand financing costs.",
      "fa": "معاملات شبانه و آخر هفته در معرض گپ، سوآپ، خبر و نقدشوندگی کمترند. از قبل قانون نگهداری و هزینه تأمین مالی را مشخص کنید.",
      "ps": "د شپې او اونۍ پای معاملې د ګپ، سوآپ، خبر او کمې نقدشوندګۍ خطر لري. د ساتلو اصول او لګښتونه مخکې وټاکئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for weekend and overnight risk. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «ریسک شبانه و آخر هفته» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د شپې او اونۍ پای خطر» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use weekend and overnight risk?",
        "fa": "روش محتاطانه استفاده از «ریسک شبانه و آخر هفته» چیست؟",
        "ps": "د «د شپې او اونۍ پای خطر» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-09",
    "course": "Risk Management",
    "order": 9,
    "title": {
      "en": "Diversification and Concentration",
      "fa": "تنوع‌بخشی و تمرکز",
      "ps": "تنوع او تمرکز"
    },
    "content": {
      "en": "Several currency pairs may share the same currency exposure. Correlations can rise in stress. Track combined exposure rather than treating every trade separately.",
      "fa": "چند جفت‌ارز ممکن است مواجهه ارزی مشترک داشته باشند. همبستگی در بحران افزایش می‌یابد. ریسک مجموعی را بررسی کنید.",
      "ps": "څو اسعار جوړې ګډ خطر لرلی شي. په کړکېچ کې تړاو لوړېږي. ټول خطر یوځای وګورئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for diversification and concentration. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «تنوع‌بخشی و تمرکز» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «تنوع او تمرکز» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use diversification and concentration?",
        "fa": "روش محتاطانه استفاده از «تنوع‌بخشی و تمرکز» چیست؟",
        "ps": "د «تنوع او تمرکز» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-10",
    "course": "Risk Management",
    "order": 10,
    "title": {
      "en": "Risk During News Events",
      "fa": "ریسک هنگام اخبار",
      "ps": "د خبرونو پر مهال خطر"
    },
    "content": {
      "en": "High-impact news can widen spreads and cause slippage. Decide whether to stay out, reduce size, or wait until volatility settles. Do not improvise during releases.",
      "fa": "خبر مهم اسپرد را زیاد و لغزش ایجاد می‌کند. تصمیم بگیرید بیرون بمانید، حجم کم کنید یا تا آرام‌شدن نوسان صبر کنید.",
      "ps": "مهم خبرونه سپرېډ پراخ او سلېپج جوړوي. پرېکړه وکړئ بهر پاتې شئ، اندازه کمه کړئ یا د نوسان ارامېدو ته انتظار وکړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for risk during news events. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «ریسک هنگام اخبار» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د خبرونو پر مهال خطر» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use risk during news events?",
        "fa": "روش محتاطانه استفاده از «ریسک هنگام اخبار» چیست؟",
        "ps": "د «د خبرونو پر مهال خطر» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-11",
    "course": "Risk Management",
    "order": 11,
    "title": {
      "en": "Emotional Risk Controls",
      "fa": "کنترل ریسک احساسی",
      "ps": "د احساساتي خطر کنټرول"
    },
    "content": {
      "en": "Fear, greed, and frustration can break rules. Use a checklist, cooldown breaks, and a trade limit. Do not trade when tired or emotionally unsettled.",
      "fa": "ترس، طمع و ناکامی قوانین را می‌شکنند. چک‌لیست، استراحت و محدودیت تعداد معاملات داشته باشید. هنگام خستگی معامله نکنید.",
      "ps": "وېره، حرص او ناهیلۍ اصول ماتوي. چک لېسټ، وقفه او د معاملاتو حد وکاروئ. د ستړیا پر مهال معامله مه کوئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for emotional risk controls. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «کنترل ریسک احساسی» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د احساساتي خطر کنټرول» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use emotional risk controls?",
        "fa": "روش محتاطانه استفاده از «کنترل ریسک احساسی» چیست؟",
        "ps": "د «د احساساتي خطر کنټرول» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-12",
    "course": "Risk Management",
    "order": 12,
    "title": {
      "en": "Broker and Counterparty Risk",
      "fa": "ریسک کارگزار و طرف معامله",
      "ps": "د بروکر او مقابل لوري خطر"
    },
    "content": {
      "en": "Verify the broker's exact legal entity, regulator registration, client-money arrangements, execution terms, and withdrawal policy. A licence in one place may not protect all clients.",
      "fa": "شخصیت حقوقی، ثبت نهاد ناظر، نگهداری پول مشتری، شرایط اجرا و برداشت را بررسی کنید. مجوز یک کشور لزوماً همه مشتریان را پوشش نمی‌دهد.",
      "ps": "د بروکر قانوني هویت، جواز، د مشتریانو د پیسو ساتنه، اجرا او د ایستلو اصول تایید کړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for broker and counterparty risk. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «ریسک کارگزار و طرف معامله» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د بروکر او مقابل لوري خطر» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use broker and counterparty risk?",
        "fa": "روش محتاطانه استفاده از «ریسک کارگزار و طرف معامله» چیست؟",
        "ps": "د «د بروکر او مقابل لوري خطر» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-13",
    "course": "Risk Management",
    "order": 13,
    "title": {
      "en": "Trading Journal for Risk",
      "fa": "ژورنال معاملاتی برای ریسک",
      "ps": "د خطر لپاره د معاملاتو ژورنال"
    },
    "content": {
      "en": "Record planned risk, actual loss, slippage, rule violations, and emotional state. Review regularly to separate strategy outcomes from execution mistakes.",
      "fa": "ریسک برنامه‌ریزی‌شده، زیان واقعی، لغزش، نقض قوانین و حالت احساسی را ثبت کنید. مرتب مرور کنید تا خطای اجرا از نتیجه استراتژی جدا شود.",
      "ps": "پلان شوی خطر، حقیقي زیان، سلېپج، د اصولو ماتول او احساسات ثبت کړئ. منظم یې وارزوئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for trading journal for risk. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «ژورنال معاملاتی برای ریسک» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د خطر لپاره د معاملاتو ژورنال» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use trading journal for risk?",
        "fa": "روش محتاطانه استفاده از «ژورنال معاملاتی برای ریسک» چیست؟",
        "ps": "د «د خطر لپاره د معاملاتو ژورنال» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-14",
    "course": "Risk Management",
    "order": 14,
    "title": {
      "en": "Risk Rules for Beginners",
      "fa": "قوانین ریسک برای مبتدیان",
      "ps": "د نويو کسانو لپاره د خطر اصول"
    },
    "content": {
      "en": "Practise on demo, never borrow money to trade, and never risk money needed for essentials. Learn leverage, margin, spreads, and stops before live trading. Forex is high risk.",
      "fa": "در دمو تمرین کنید، برای معامله قرض نگیرید و پول ضروری زندگی را ریسک نکنید. پیش از حساب واقعی اهرم، مارجین، اسپرد و حد ضرر را بیاموزید. فارکس پرریسک است.",
      "ps": "په ډیمو کې تمرین وکړئ، د سوداګرۍ لپاره پور مه اخلئ او اړینې پیسې مه په خطر کې کوئ. لیوریج، مارجن، سپرېډ او سټاپ زده کړئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for risk rules for beginners. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «قوانین ریسک برای مبتدیان» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د نويو کسانو لپاره د خطر اصول» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use risk rules for beginners?",
        "fa": "روش محتاطانه استفاده از «قوانین ریسک برای مبتدیان» چیست؟",
        "ps": "د «د نويو کسانو لپاره د خطر اصول» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  },
  {
    "id": "risk-management-15",
    "course": "Risk Management",
    "order": 15,
    "title": {
      "en": "Emergency Stop-Trading Rules",
      "fa": "قوانین اضطراری توقف معامله",
      "ps": "د بېړني سوداګرۍ درولو اصول"
    },
    "content": {
      "en": "Stop trading after platform malfunction, abnormal spreads, emotional distress, unexpected news, or reaching a loss limit. Never double size to recover.",
      "fa": "در خرابی پلتفرم، اسپرد غیرعادی، آشفتگی احساسی، خبر ناگهانی یا رسیدن به حد زیان معامله را متوقف کنید. برای جبران حجم را دو برابر نکنید.",
      "ps": "د پلېټفارم خرابوالي، غیرعادي سپرېډ، احساساتي ګډوډۍ، ناڅاپي خبر یا د زیان حد ته رسېدو وروسته معامله ودروئ. د جبران لپاره اندازه مه دوه برابروئ."
    },
    "example": {
      "en": "On a demo chart, apply the rule for emergency stop-trading rules. Mark the setup, define the invalidation point, and record the outcome before changing your rules.",
      "fa": "در نمودار آزمایشی، قانون «قوانین اضطراری توقف معامله» را اجرا کنید. موقعیت و نقطه بی‌اعتباری را مشخص و نتیجه را ثبت کنید.",
      "ps": "په ډیمو چارټ کې د «د بېړني سوداګرۍ درولو اصول» اصول عملي کړئ. فرصت او د ناسمېدو کچه وټاکئ او پایله ثبت کړئ."
    },
    "quiz": {
      "question": {
        "en": "What is the safest way to use emergency stop-trading rules?",
        "fa": "روش محتاطانه استفاده از «قوانین اضطراری توقف معامله» چیست؟",
        "ps": "د «د بېړني سوداګرۍ درولو اصول» د کارولو خوندي لاره څه ده؟"
      },
      "options": {
        "en": [
          "Use clear rules, confirmation, and risk limits",
          "Treat it as a guaranteed signal",
          "Ignore the stop-loss"
        ],
        "fa": [
          "قوانین روشن، تأیید و محدودیت ریسک",
          "آن را سیگنال تضمینی بدانید",
          "حد ضرر را نادیده بگیرید"
        ],
        "ps": [
          "روښانه اصول، تایید او د خطر حدود",
          "د حتمي نښې په توګه یې وګڼئ",
          "سټاپ لاس له پامه وغورځوئ"
        ]
      },
      "answerIndex": 0
    }
  }
];

const popularStrategies = [
  {
    "id": "strategy-01",
    "name": "Trend following: 50/200 moving averages",
    "description": "Use the higher timeframe to identify direction. Treat the 50/200 averages as a filter, then wait for a pullback and a price-action trigger. Avoid flat markets; define stop and target first.",
    "riskNote": "Backtest and demo-test. Define stop-loss, position size, costs, and invalidation before entry."
  },
  {
    "id": "strategy-02",
    "name": "Support/resistance bounce",
    "description": "Mark zones with repeated reactions. Wait for price to reach the zone and show rejection or another defined trigger. Place the stop beyond invalidation; do not assume the level must hold.",
    "riskNote": "Backtest and demo-test. Define stop-loss, position size, costs, and invalidation before entry."
  },
  {
    "id": "strategy-03",
    "name": "Breakout and retest",
    "description": "Mark a clear range or level. Wait for a candle close beyond it, then look for a retest that holds. Avoid chasing an extended candle and skip if the stop is too wide.",
    "riskNote": "Backtest and demo-test. Define stop-loss, position size, costs, and invalidation before entry."
  },
  {
    "id": "strategy-04",
    "name": "Trendline pullback",
    "description": "Draw a trendline through meaningful swing points. Wait for a pullback and confirmation in the trend direction. Do not trade every touch; trendlines are subjective guides.",
    "riskNote": "Backtest and demo-test. Define stop-loss, position size, costs, and invalidation before entry."
  },
  {
    "id": "strategy-05",
    "name": "RSI momentum confirmation",
    "description": "Use RSI to describe momentum, not as an automatic overbought/oversold reversal signal. Combine it with trend, structure, and a price trigger.",
    "riskNote": "Backtest and demo-test. Define stop-loss, position size, costs, and invalidation before entry."
  },
  {
    "id": "strategy-06",
    "name": "MACD crossover confirmation",
    "description": "Watch MACD line/signal crossovers or histogram shifts near an important level. Confirm with price structure; avoid relying on MACD alone in ranges.",
    "riskNote": "Backtest and demo-test. Define stop-loss, position size, costs, and invalidation before entry."
  },
  {
    "id": "strategy-07",
    "name": "Fibonacci pullback confluence",
    "description": "Draw retracement across a clear impulse. Watch 38.2%, 50%, and 61.8% areas when they overlap with support/resistance. Require confirmation; ratios are not magic.",
    "riskNote": "Backtest and demo-test. Define stop-loss, position size, costs, and invalidation before entry."
  },
  {
    "id": "strategy-08",
    "name": "Range high/low reversal",
    "description": "Identify a clear range. Near an edge, wait for rejection and define risk outside invalidation. Avoid the middle and stop using the range setup after a convincing breakout.",
    "riskNote": "Backtest and demo-test. Define stop-loss, position size, costs, and invalidation before entry."
  },
  {
    "id": "strategy-09",
    "name": "Session range breakout",
    "description": "Mark the session range using your platform clock. Trade only a confirmed break with acceptable spread and no conflicting high-impact event. Session opens do not guarantee movement.",
    "riskNote": "Backtest and demo-test. Define stop-loss, position size, costs, and invalidation before entry."
  },
  {
    "id": "strategy-10",
    "name": "Engulfing candle at a key level",
    "description": "Mark a meaningful level first. Wait for a fully closed bullish or bearish engulfing candle there, then define entry, stop, target, and size. A pattern alone is insufficient.",
    "riskNote": "Backtest and demo-test. Define stop-loss, position size, costs, and invalidation before entry."
  }
];


let currentLanguage = "en";
let currentCourse = "beginner";
let currentLesson = 0;

let completedLessons = new Set();

// Maps the course keys used by the UI/buttons to the "course" values
// stored in additionalLessonsRaw (extracted from the lesson data file).
const COURSE_NAME_MAP = {
  intermediate: "Intermediate",
  advanced: "Advanced",
  riskManagement: "Risk Management"
};

// Quick lookup: lesson id (e.g. "intermediate-01") -> full lesson record.
const additionalLessonsById = {};
additionalLessonsRaw.forEach(lesson => {
  additionalLessonsById[lesson.id] = lesson;
});

// Returns a course's lessons, sorted by their intended order.
function getAdditionalLessonsForCourse(course) {
  const courseName = COURSE_NAME_MAP[course];
  if (!courseName) return [];
  return additionalLessonsRaw
    .filter(lesson => lesson.course === courseName)
    .sort((a, b) => a.order - b.order);
}

// Translated heading shown at the top of a course's lesson list.
function courseHeadingFor(course) {
  const t = ui[currentLanguage];
  if (course === "beginner") return t.lessons;
  if (course === "intermediate") return t.intermediateLessons;
  if (course === "advanced") return t.advancedLessons;
  if (course === "riskManagement") return t.riskLessons;
  return t.lessons;
}

function changeLanguage(language) {
  if (!ui[language]) return;

  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "en" ? "ltr" : "rtl";

  const selector = document.getElementById("language-selector");
  if (selector) selector.value = language;

  updateInterface();

  if (currentLesson > 0) {
    openLesson(currentLesson);
  }
}

function updateInterface() {
  const t = ui[currentLanguage];

  const elements = {
    "app-title": t.title,
    "welcome": t.welcome,
    "courses-title": t.courses,
    "beginner": t.beginner,
    "intermediate": t.intermediate,
    "advanced": t.advanced,
    "risk-title": t.risk,
    "risk-description": t.description,
    "risk-management-lessons": t.riskLessonsButton,
    "strategies": t.strategiesButton
  };

  Object.entries(elements).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });
}

function showScreen(screenId) {
  ["home", "course", "lesson"].forEach(id => {
    const screen = document.getElementById(id);
    if (screen) screen.style.display = "none";
  });

  const selected = document.getElementById(screenId);
  if (selected) selected.style.display = "block";
}

function openCourse(course) {
  currentCourse = course;

  const container = document.getElementById("course");
  if (!container) return;

  const t = ui[currentLanguage];

  // Build a simple, uniform list: [{ id, title }, ...]
  // For Beginner, ids are numbers (1, 2, 3...). For the other
  // courses, ids are strings like "intermediate-01".
  let list;
  if (course === "beginner") {
    list = lessons.map(lesson => ({ id: lesson.id, title: lesson[currentLanguage][0] }));
  } else {
    list = getAdditionalLessonsForCourse(course).map(lesson => ({
      id: lesson.id,
      title: lesson.title[currentLanguage]
    }));
  }

  const completedCount = list.filter(item => completedLessons.has(item.id)).length;
  const percent = list.length ? (completedCount / list.length * 100) : 0;

  let html = `
    <button onclick="goHome()">${t.back}</button>
    <h2>${courseHeadingFor(course)}</h2>
    <p>${t.progress}: ${completedCount}/${list.length}</p>
    <div class="progress-container">
      <div class="progress-bar" style="width:${percent}%"></div>
    </div>
    <div class="lesson-list">
  `;

  list.forEach((item, index) => {
    const completed = completedLessons.has(item.id);
    const idArg = typeof item.id === "number" ? item.id : `'${item.id}'`;

    html += `
      <button class="lesson-button"
        onclick="openLesson(${idArg})">
        ${completed ? "✓ " : ""}
        ${index + 1}. ${item.title}
      </button>
    `;
  });

  html += `</div>`;

  container.innerHTML = html;
  showScreen("course");
}

function openLesson(id) {
  const t = ui[currentLanguage];
  let data, displayNumber, totalInCourse, isFirst, isLast;

  if (currentCourse === "beginner") {
    const lesson = lessons[id - 1];
    if (!lesson) return;

    data = lesson[currentLanguage];
    displayNumber = id;
    totalInCourse = lessons.length;
    isFirst = id === 1;
    isLast = id === lessons.length;
  } else {
    const record = additionalLessonsById[id];
    if (!record) return;

    const list = getAdditionalLessonsForCourse(currentCourse);
    const index = list.findIndex(l => l.id === id);
    if (index === -1) return;

    data = [
      record.title[currentLanguage],
      "",
      record.content[currentLanguage],
      record.example[currentLanguage],
      "",
      record.quiz.question[currentLanguage],
      record.quiz.options[currentLanguage],
      record.quiz.answerIndex
    ];
    displayNumber = index + 1;
    totalInCourse = list.length;
    isFirst = index === 0;
    isLast = index === list.length - 1;
  }

  currentLesson = id;

  const container = document.getElementById("lesson");
  if (!container) return;

  container.innerHTML = `
    <button onclick="openCourse('${currentCourse}')">${t.backCourse}</button>

    <h2>${t.lesson} ${displayNumber}: ${data[0]}</h2>

    ${data[1] ? `<h3>${t.objective}</h3><p>${data[1]}</p>` : ""}

    <h3>${t.explanation}</h3>
    <p>${data[2]}</p>

    <h3>${t.example}</h3>
    <p>${data[3]}</p>

    ${data[4] ? `<h3>${t.vocabulary}</h3><p>${data[4]}</p>` : ""}

    <h3>${t.quiz}</h3>
    <p>${data[5]}</p>

    <div id="quizOptions">
      ${data[6].map((option, index) => `
        <label class="quiz-option">
          <input type="radio" name="answer" value="${index}">
          ${option}
        </label>
      `).join("")}
    </div>

    <button onclick="checkAnswer()">${t.check}</button>

    <p id="quizResult"></p>

    <div id="lessonNavigation">
      <button onclick="previousLesson()"
        ${isFirst ? "disabled" : ""}>
        ${t.previous}
      </button>

      <button id="nextLessonButton"
        onclick="nextLesson()"
        ${completedLessons.has(id) ? "" : "disabled"}>
        ${isLast ? t.finish : t.next}
      </button>
    </div>
  `;

  showScreen("lesson");
}

function checkAnswer() {
  const selected = document.querySelector('input[name="answer"]:checked');
  const result = document.getElementById("quizResult");
  const nextButton = document.getElementById("nextLessonButton");

  const t = ui[currentLanguage];

  let answerIndex;
  if (currentCourse === "beginner") {
    answerIndex = lessons[currentLesson - 1][currentLanguage][7];
  } else {
    answerIndex = additionalLessonsById[currentLesson].quiz.answerIndex;
  }

  if (!selected) {
    result.textContent = t.select;
    return;
  }

  if (Number(selected.value) === answerIndex) {
    completedLessons.add(currentLesson);
    result.textContent = t.correct;

    if (nextButton) nextButton.disabled = false;
  } else {
    result.textContent = t.incorrect;
  }
}

function previousLesson() {
  if (currentCourse === "beginner") {
    if (currentLesson > 1) {
      openLesson(currentLesson - 1);
    }
    return;
  }

  const list = getAdditionalLessonsForCourse(currentCourse);
  const index = list.findIndex(l => l.id === currentLesson);
  if (index > 0) {
    openLesson(list[index - 1].id);
  }
}

function nextLesson() {
  if (!completedLessons.has(currentLesson)) return;

  if (currentCourse === "beginner") {
    if (currentLesson < lessons.length) {
      openLesson(currentLesson + 1);
    } else {
      alert(ui[currentLanguage].finish);
      openCourse("beginner");
    }
    return;
  }

  const list = getAdditionalLessonsForCourse(currentCourse);
  const index = list.findIndex(l => l.id === currentLesson);
  if (index < list.length - 1) {
    openLesson(list[index + 1].id);
  } else {
    alert(ui[currentLanguage].finish);
    openCourse(currentCourse);
  }
}

function goHome() {
  showScreen("home");
}

function openStrategies() {
  currentCourse = "strategies";

  const container = document.getElementById("course");
  if (!container) return;

  const t = ui[currentLanguage];

  let html = `
    <button onclick="goHome()">${t.back}</button>
    <h2>${t.strategiesTitle}</h2>
    <div class="lesson-list">
  `;

  popularStrategies.forEach((strategy, index) => {
    html += `
      <button class="lesson-button"
        onclick="openStrategy('${strategy.id}')">
        ${index + 1}. ${strategy.name}
      </button>
    `;
  });

  html += `</div>`;

  container.innerHTML = html;
  showScreen("course");
}

function openStrategy(id) {
  const strategy = popularStrategies.find(s => s.id === id);
  if (!strategy) return;

  const t = ui[currentLanguage];

  const container = document.getElementById("lesson");
  if (!container) return;

  container.innerHTML = `
    <button onclick="openStrategies()">${t.backCourse}</button>

    <h2>${strategy.name}</h2>

    <h3>${t.explanation}</h3>
    <p>${strategy.description}</p>

    <h3>${t.strategyRiskNote}</h3>
    <p>${strategy.riskNote}</p>
  `;

  showScreen("lesson");
}

updateInterface();
showScreen("home");
