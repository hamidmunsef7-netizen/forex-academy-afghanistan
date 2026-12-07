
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
    finish:"You have completed the Beginner course!"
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
    finish:"دوره مبتدی را با موفقیت تکمیل کردید!"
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
    finish:"تاسو د پیل کچې کورس بشپړ کړ!"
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
["Stop Loss","Learn how to limit a trade's potential loss.","A stop-loss order is designed to close a trade when price reaches a specified level. It helps control risk but does not guarantee the exact exit price, especially during gaps or fast markets.","You buy EUR/USD at 1.1000 and set a stop loss at 1.0950. If triggered, the trade is intended to close near that level.","Stop loss: Risk-control order. Exit: Closing a trade. Gap: Sudden price j["Stop Loss","Learn how to limit a trade's potential loss.","A stop-loss order is designed to close a trade when price reaches a specified level. It helps control risk but does not guarantee the exact exit price, especially during gaps or fast markets.","You buy EUR/USD at 1.1000 and set a stop loss at 1.0950. If triggered, the trade is intended to close near that level.","Stop loss: Risk-control order. Exit: Closing a trade. Gap: Sudden price movement.","What is the main purpose of a stop loss?",["To help limit potential losses","To guarantee profit","To increase leverage"],0],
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
],[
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
],[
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

let currentLanguage = "en";
let currentCourse = "beginner";
let currentLesson = 0;

let completedLessons = new Set();

function changeLanguage(language) {
  if (!ui[language]) return;

  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "en" ? "ltr" : "rtl";

  const selector = document.getElementById("languageSelect");
  if (selector) selector.value = language;

  updateInterface();

  if (currentLesson > 0) {
    openLesson(currentLesson);
  }
}

function updateInterface() {
  const t = ui[currentLanguage];

  const elements = {
    appTitle: t.title,
    welcomeText: t.welcome,
    coursesTitle: t.courses,
    beginnerButton: t.beginner,
    intermediateButton: t.intermediate,
    advancedButton: t.advanced,
    riskTitle: t.risk,
    riskDescription: t.description
  };

  Object.entries(elements).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.style.display = "none";
  });

  const selected = document.getElementById(screenId);
  if (selected) selected.style.display = "block";
}

function openCourse(course) {
  currentCourse = course;

  if (course !== "beginner") {
    alert(ui[currentLanguage].coming);
    return;
  }

  const container = document.getElementById("courseContent");
  if (!container) return;

  const t = ui[currentLanguage];

  let html = `
    <button onclick="goHome()">${t.back}</button>
    <h2>${t.lessons}</h2>
    <p>${t.progress}: ${completedLessons.size}/${lessons.length}</p>
    <div class="progress-container">
      <div class="progress-bar" style="width:${completedLessons.size / lessons.length * 100}%"></div>
    </div>
    <div class="lesson-list">
  `;

  lessons.forEach(lesson => {
    const data = lesson[currentLanguage];
    const completed = completedLessons.has(lesson.id);

    html += `
      <button class="lesson-button"
        onclick="openLesson(${lesson.id})">
        ${completed ? "✓ " : ""}
        ${lesson.id}. ${data[0]}
      </button>
    `;
  });

  html += `</div>`;

  container.innerHTML = html;
  showScreen("courseScreen");
}

function openLesson(number) {
  const lesson = lessons[number - 1];
  if (!lesson) return;

  currentLesson = number;

  const data = lesson[currentLanguage];
  const t = ui[currentLanguage];

  const container = document.getElementById("lessonContent");
  if (!container) return;

  container.innerHTML = `
    <button onclick="openCourse('beginner')">${t.backCourse}</button>

    <h2>${t.lesson} ${number}: ${data[0]}</h2>

    <h3>${t.objective}</h3>
    <p>${data[1]}</p>

    <h3>${t.explanation}</h3>
    <p>${data[2]}</p>

    <h3>${t.example}</h3>
    <p>${data[3]}</p>

    <h3>${t.vocabulary}</h3>
    <p>${data[4]}</p>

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
        ${number === 1 ? "disabled" : ""}>
        ${t.previous}
      </button>

      <button id="nextLessonButton"
        onclick="nextLesson()"
        ${completedLessons.has(number) ? "" : "disabled"}>
        ${number === lessons.length ? t.finish : t.next}
      </button>
    </div>
  `;

  showScreen("lessonScreen");
}

function checkAnswer() {
  const selected = document.querySelector('input[name="answer"]:checked');
  const result = document.getElementById("quizResult");
  const nextButton = document.getElementById("nextLessonButton");

  const t = ui[currentLanguage];
  const data = lessons[currentLesson - 1][currentLanguage];

  if (!selected) {
    result.textContent = t.select;
    return;
  }

  if (Number(selected.value) === data[7]) {
    completedLessons.add(currentLesson);
    result.textContent = t.correct;

    if (nextButton) nextButton.disabled = false;
  } else {
    result.textContent = t.incorrect;
  }
}

function previousLesson() {
  if (currentLesson > 1) {
    openLesson(currentLesson - 1);
  }
}

function nextLesson() {
  if (!completedLessons.has(currentLesson)) return;

  if (currentLesson < lessons.length) {
    openLesson(currentLesson + 1);
  } else {
    alert(ui[currentLanguage].finish);
    openCourse("beginner");
  }
}

function goHome() {
  showScreen("homeScreen");
}

updateInterface();
showScreen("homeScreen");