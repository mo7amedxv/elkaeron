# -*- coding: utf-8 -*-
"""All user-facing copy, English and Arabic side by side. English is rendered into the HTML;
Arabic is written to assets/js/ar.js and swapped in by assets/js/i18n.js."""

EN, AR = {}, {}

def s(key, en, ar):
    assert key not in EN, key
    EN[key], AR[key] = en, ar

# Dates printed on the Method and Privacy pages. They are content, not build stamps:
# edit them by hand when the text of that page changes, so a rebuild never moves them.
RULES_DATE = ("4 December 2026", "4 ديسمبر 2026")
PRIVACY_DATE = ("9 December 2026", "9 ديسمبر 2026")

GH = "https://github.com/mo7amedxv/elkaeron-v2"
DISCORD = "https://discord.gg/J9uQvRkrba"
YT = "https://www.youtube.com/@elkaeron"
IG = "https://www.instagram.com/kaeron_737/"
TT = "https://www.tiktok.com/@kaeron737"

# ------------------------------------------------------------------ chrome
s("a11y.skip", "Skip to main content", "تخطَّ إلى المحتوى الرئيسي")
s("a11y.newtab", "(opens in a new tab)", "(يفتح في تبويب جديد)")
s("brand.aria", "elKaeron, home", "elKaeron، الصفحة الرئيسية")
s("nav.label", "Main", "التنقل الرئيسي")
s("nav.menu", "Menu", "القائمة")
s("nav.fit", "Fit check", "فحص التوافق")
s("nav.toolkit", "Toolkit", "الأدوات")
s("nav.method", "Method", "المنهجية")
s("nav.roadmap", "Roadmap", "خارطة الطريق")
s("nav.faq", "FAQ", "الأسئلة الشائعة")
s("nav.cta", "Try the fit check", "جرّب فحص التوافق")
s("theme.label", "Dark theme", "الوضع الداكن")

s("chip.working", "Working", "يعمل")
s("chip.partial", "Partial", "جزئي")
s("chip.simulated", "Simulated", "محاكاة")
s("chip.planned", "Planned", "مخطَّط")

# ------------------------------------------------------------------ meta
s("meta.index.title", "elKaeron: check your PC parts fit before you buy",
  "elKaeron: تأكّد من توافق قطع جهازك قبل الشراء")
s("meta.index.desc",
  "elKaeron is a PC-building toolkit in early development. Its fit check compares socket, memory, case clearance and power, and lists what it did not check.",
  "elKaeron مجموعة أدوات لتجميع أجهزة الكمبيوتر، وما زالت في مرحلة مبكرة. تقارن أداة فحص التوافق فيها المقبس والذاكرة ومساحة الكيس والطاقة، وتذكر ما لم تفحصه.")
s("meta.method.title", "Method: how elKaeron checks a build", "المنهجية: كيف تفحص elKaeron الجهاز")
s("meta.method.desc",
  "The rules, thresholds and known gaps behind the elKaeron fit check, and what each status label means.",
  "القواعد والحدود والثغرات المعروفة وراء فحص التوافق في elKaeron، ومعنى كل تسمية للحالة.")
s("meta.privacy.title", "Privacy: elKaeron", "الخصوصية: elKaeron")
s("meta.privacy.desc",
  "What the elKaeron site stores, what it sends, and what it does not do with the numbers you enter.",
  "ما يخزّنه موقع elKaeron وما يرسله، وما لا يفعله بالأرقام التي تُدخلها.")
s("meta.404.title", "Page not found: elKaeron", "الصفحة غير موجودة: elKaeron")

# ------------------------------------------------------------------ hero
s("hero.chip", "Early build", "نسخة أولية")
s("hero.status", "The fit check works today. Everything else is planned, and labelled that way.",
  "فحص التوافق يعمل اليوم. أما بقية الأدوات فمخطَّط لها، ومكتوب ذلك بوضوح.")
s("hero.h1", "Check the fit before you buy.", "تأكّد من التوافق قبل أن تشتري.")
s("hero.lead",
  "elKaeron compares the parts in a PC build against each other (socket, memory, case clearance and power) and tells you what it checked and what it didn\u2019t.",
  "تقارن elKaeron قطع جهازك ببعضها: المقبس والذاكرة ومساحة الكيس والطاقة، وتخبرك بما فحصته وما لم تفحصه.")
s("hero.cta1", "Try the fit check", "جرّب فحص التوافق")
s("hero.cta2", "What\u2019s built, what\u2019s planned", "ما المنجز وما المخطَّط")
s("hero.alt", "Illustration: a processor hovering above its socket, in black and white.",
  "رسم توضيحي: معالج معلّق فوق مقبسه، بالأبيض والأسود.")
s("hero.spec.checks", "compatibility checks", "فحوص توافق")
s("hero.spec.sockets", "CPU sockets covered", "مقابس معالجات مغطّاة")
s("hero.spec.memory", "memory generations, <bdi>DDR4</bdi> and <bdi>DDR5</bdi>", "جيلان من الذاكرة: <bdi>DDR4</bdi> و<bdi>DDR5</bdi>")
s("hero.spec.sent", "network requests while you check a build", "طلبات شبكة أثناء فحص جهازك")
# ------------------------------------------------------------------ problem
s("why.eyebrow", "The problem", "المشكلة")
s("why.h2", "Parts can look right on paper and still not go together.",
  "قد تبدو القطع مناسبة على الورق، ومع ذلك لا تتوافق معًا.")
s("why.lead",
  "Spec sheets describe one part at a time. The mismatches show up between parts, usually after you have paid.",
  "تصف مواصفات المنتجات كل قطعة على حدة، أما التعارض فيظهر بين القطع، وغالبًا بعد أن تدفع ثمنها.")
s("why.1.t", "The socket doesn\u2019t match", "المقبس لا يطابق")
s("why.1.p",
  "A CPU only works in a board with the same socket. AM5, AM4 and LGA1700 use different contact layouts, so a chip made for one will not seat in another.",
  "لا يعمل المعالج إلا في لوحة أم بالمقبس نفسه. تستخدم <bdi>AM5</bdi> و<bdi>AM4</bdi> و<bdi>LGA1700</bdi> تخطيطات تلامس مختلفة، فالمعالج المصنوع لأحدها لا يُركَّب في غيره.")
s("why.2.t", "The memory is the wrong generation", "الذاكرة من جيل غير مناسب")
s("why.2.p",
  "DDR4 and DDR5 modules are not interchangeable. The notch sits in a different place, so the wrong kit will not go into the slot.",
  "وحدات <bdi>DDR4</bdi> و<bdi>DDR5</bdi> لا يمكن تبديل إحداهما بالأخرى. فالشق في مكان مختلف، ولن تدخل الذاكرة الخطأ في الفتحة.")
s("why.3.t", "The card is too long for the case", "كرت الشاشة أطول مما يسمح به الكيس")
s("why.3.p",
  "Cases state the longest graphics card they take. A card within a few millimetres of that limit deserves a second look, because fans and radiators can use up the space.",
  "يذكر كل كيس أطول كرت شاشة يتسع له. والكرت الذي يقترب من هذا الحد ببضعة مليمترات يستحق مراجعة ثانية، لأن المراوح والمبرّدات المائية قد تستهلك المساحة.")
s("why.4.t", "The power supply is too small", "مزوّد الطاقة أضعف من اللازم")
s("why.4.p",
  "Add up what the CPU and graphics card can draw, then leave room. A supply with no headroom can shut the PC down under load.",
  "اجمع ما قد يسحبه المعالج وكرت الشاشة، ثم اترك هامشًا. فالمزوّد الذي لا هامش له قد يُطفئ الجهاز عند الحِمل العالي.")
s("why.5.t", "The details nobody lists in one place", "التفاصيل التي لا تجدها في مكان واحد")
s("why.5.p",
  "BIOS versions a new CPU needs, memory kits the board maker has tested, M.2 slots that share bandwidth with SATA ports. The fit check does not cover these yet.",
  "إصدارات <bdi>BIOS</bdi> التي يحتاجها معالج جديد، وأطقم الذاكرة التي اختبرتها الشركة المصنّعة للوحة، وفتحات <bdi>M.2</bdi> التي تتشارك السعة مع منافذ <bdi>SATA</bdi>. لا يغطي فحص التوافق هذه الأمور بعد.")
s("why.tag.yes", "In the fit check", "ضمن فحص التوافق")
s("why.tag.no", "Not covered yet", "غير مغطّى بعد")

# ------------------------------------------------------------------ fit check
s("fc.eyebrow", "Fit check", "فحص التوافق")
s("fc.h2", "Try it on your own parts.", "جرّبه على قطعك أنت.")
s("fc.lead",
  "Copy the numbers from each part\u2019s spec page. The result updates as you type, and lists every check it ran along with the ones it couldn\u2019t.",
  "انسخ الأرقام من صفحة مواصفات كل قطعة. تتحدّث النتيجة أثناء الكتابة، وتعرض كل فحص أُجري، وكذلك الفحوص التي تعذّر إجراؤها.")
s("fc.noscript", "The fit check needs JavaScript. It runs entirely in your browser, and nothing is sent anywhere.",
  "يحتاج فحص التوافق إلى JavaScript. ويعمل بالكامل داخل متصفحك، ولا يُرسَل أي شيء إلى أي جهة.")
s("fc.presets", "Start from an example", "ابدأ من مثال")
s("fc.exnote", "Example numbers are illustrative, not real products.", "أرقام الأمثلة توضيحية وليست منتجات حقيقية.")
s("fc.p.fits", "A build that fits", "جهاز متوافق")
s("fc.p.memory", "Memory mismatch", "ذاكرة غير متوافقة")
s("fc.p.tight", "Tight graphics card", "كرت شاشة بالكاد يتسع")
s("fc.p.power", "Underpowered supply", "مزوّد طاقة ضعيف")
s("fc.g.cpu", "Processor (CPU)", "المعالج (CPU)")
s("fc.g.board", "Motherboard", "اللوحة الأم")
s("fc.g.ram", "Memory (RAM)", "الذاكرة (RAM)")
s("fc.g.case", "Case", "الكيس")
s("fc.g.gpu", "Graphics card (GPU)", "كرت الشاشة (GPU)")
s("fc.g.psu", "Power supply (PSU)", "مزوّد الطاقة (PSU)")
s("fc.g.cooler", "CPU cooler", "مبرّد المعالج")
s("fc.l.socket", "Socket", "المقبس")
s("fc.l.cpuW", "Power draw", "استهلاك الطاقة")
s("fc.h.cpuW", "Peak power if the maker lists it, otherwise TDP.", "القدرة القصوى إن ذكرتها الشركة، وإلا فقيمة TDP.")
s("fc.l.memType", "Memory type", "نوع الذاكرة")
s("fc.l.size", "Board size", "حجم اللوحة")
s("fc.l.slots", "Memory slots", "عدد فتحات الذاكرة")
s("fc.l.ramType", "Type", "النوع")
s("fc.l.modules", "Modules to install", "عدد الوحدات المراد تركيبها")
s("fc.l.caseForm", "Largest board it takes", "أكبر لوحة يتسع لها")
s("fc.l.caseGpu", "Longest graphics card", "أطول كرت شاشة")
s("fc.l.caseCooler", "Tallest CPU cooler", "أعلى مبرّد معالج")
s("fc.l.gpuLen", "Card length", "طول الكرت")
s("fc.l.gpuW", "Power draw", "استهلاك الطاقة")
s("fc.h.gpuW", "Total board power from the maker\u2019s page. Enter 0 if there is no graphics card.",
  "إجمالي قدرة الكرت من صفحة الشركة. اكتب 0 إن لم يكن هناك كرت شاشة.")
s("fc.l.psuW", "Rated output", "القدرة المقنَّنة")
s("fc.h.psuW", "The wattage printed on the supply.", "الواط المكتوب على المزوّد.")
s("fc.l.coolerH", "Cooler height", "ارتفاع المبرّد")
s("fc.opt", "(optional)", "(اختياري)")
s("fc.choose", "Choose\u2026", "اختر\u2026")
s("fc.clear", "Clear all fields", "مسح جميع الحقول")
s("fc.formnote", "Nothing you enter is saved or sent anywhere.", "لا يُحفَظ أو يُرسَل أي شيء تُدخله.")
s("fc.result", "Result", "النتيجة")
s("fc.seeresult", "See result", "اعرض النتيجة")
s("fc.copy", "Copy summary", "نسخ الملخّص")
s("fc.how", "How each check works", "كيف يعمل كل فحص")
s("fc.foot",
  "A pass means the parts cleared these checks with the numbers you entered. It is not a guarantee that the build will work.",
  "النجاح يعني أن القطع اجتازت هذه الفحوص بالأرقام التي أدخلتها، وليس ضمانًا بأن الجهاز سيعمل.")
s("fc.nc.title", "What this does not check", "ما لا يفحصه هذا الفحص")
s("fc.nc.1", "BIOS support: some boards need an update before they recognise a newer CPU.",
  "دعم <bdi>BIOS</bdi>: بعض اللوحات تحتاج إلى تحديث قبل أن تتعرّف على معالج أحدث.")
s("fc.nc.2", "Memory kits the board maker has tested (the QVL), and the speeds a board will really run.",
  "أطقم الذاكرة التي اختبرتها الشركة المصنّعة للوحة (قائمة <bdi>QVL</bdi>)، والسرعات التي ستعمل بها فعلًا.")
s("fc.nc.3", "M.2 and SATA ports that share bandwidth, and PCIe lanes split between slots.",
  "منافذ <bdi>M.2</bdi> و<bdi>SATA</bdi> التي تتشارك السعة، ومسارات <bdi>PCIe</bdi> المقسَّمة بين الفتحات.")
s("fc.nc.4", "Power connectors: whether the supply has the plugs your graphics card needs.",
  "وصلات الطاقة: هل لدى المزوّد الوصلات التي يحتاجها كرت الشاشة.")
s("fc.nc.5", "Cooler socket support, and memory height under a large air cooler.",
  "دعم المبرّد للمقبس، وارتفاع الذاكرة تحت مبرّد هوائي كبير.")
s("fc.nc.6", "Card thickness, extra cards, case airflow, noise and cable lengths.",
  "سُمك الكرت، والكروت الإضافية، وتدفّق الهواء في الكيس، والضجيج، وأطوال الكابلات.")

# ------------------------------------------------------------------ toolkit
s("tk.eyebrow", "The toolkit", "الأدوات")
s("tk.h2", "What exists, and what doesn\u2019t yet.", "ما الموجود، وما غير الموجود بعد.")
s("tk.lead",
  "Each tool carries one of four labels. A label changes only after we have tested the tool and it behaves as described.",
  "تحمل كل أداة واحدة من أربع تسميات، ولا تتغيّر التسمية إلا بعد أن نختبر الأداة ونتأكد أنها تعمل كما هو موصوف.")
s("lg.working", "built, tested, behaves as described", "مُنجز ومُختبَر ويعمل كما هو موصوف")
s("lg.partial", "runs, but covers only part of the job", "يعمل، لكنه يغطي جزءًا من المهمة")
s("lg.simulated", "shows made-up numbers to illustrate an idea", "يعرض أرقامًا افتراضية لتوضيح فكرة")
s("lg.planned", "not built yet", "لم يُبنَ بعد")
s("tool.fit.n", "Fit check", "فحص التوافق")
s("tool.fit.p",
  "Compares socket, memory type and slots, board size, graphics card length, cooler height and power headroom for the specs you enter. There is no parts database behind it yet.",
  "يقارن المقبس ونوع الذاكرة وفتحاتها وحجم اللوحة وطول كرت الشاشة وارتفاع المبرّد وهامش الطاقة، بحسب المواصفات التي تُدخلها. ولا توجد قاعدة بيانات للقطع خلفه بعد.")
s("tool.fit.l1", "Try it", "جرّبه")
s("tool.fit.l2", "How it checks", "كيف يفحص")
s("tool.builder.n", "PC builder", "مُنشئ الأجهزة")
s("tool.builder.p",
  "A parts list you build up piece by piece, with the fit check running as you add parts, and a link to share it.",
  "قائمة قطع تضيف إليها قطعة بعد أخرى، ويعمل فحص التوافق أثناء الإضافة، مع رابط لمشاركتها.")
s("tool.specs.n", "Hardware specs", "مواصفات العتاد")
s("tool.specs.p", "Searchable specifications where every number links to its source and the date we read it.",
  "مواصفات قابلة للبحث، ويرتبط كل رقم فيها بمصدره وتاريخ قراءتنا له.")
s("tool.bn.n", "Bottleneck analysis", "تحليل الاختناق")
s("tool.bn.p", "A verdict with a range for each resolution and workload, in place of a single percentage.",
  "حكم مع نطاق لكل دقة عرض ونوع استخدام، بدلًا من نسبة مئوية واحدة.")
s("tool.bn.l", "Why no single number", "لماذا لا رقم واحد")
s("tool.perf.n", "Performance estimates", "تقديرات الأداء")
s("tool.perf.p", "Expected frame rates for named games and settings, drawn from published benchmarks that we credit.",
  "معدلات إطارات متوقعة لألعاب وإعدادات محددة، مأخوذة من اختبارات منشورة نذكر مصدرها.")
s("tool.cmp.n", "Build comparison", "مقارنة الأجهزة")
s("tool.cmp.p", "Two builds side by side: price, power draw, specs and expected performance.",
  "جهازان جنبًا إلى جنب: السعر واستهلاك الطاقة والمواصفات والأداء المتوقع.")
s("tool.bench.n", "Benchmark insights", "قراءة نتائج الاختبارات")
s("tool.bench.p", "Plain-language summaries of published benchmark results, with the test setup next to every number.",
  "ملخصات بلغة واضحة لنتائج اختبارات منشورة، مع بيان إعداد الاختبار بجانب كل رقم.")
s("tool.price.n", "Price snapshots", "لقطات الأسعار")
s("tool.price.p", "Dated prices from named stores. Which stores and currencies is still undecided.",
  "أسعار مؤرَّخة من متاجر محددة بالاسم. لم يتحدّد بعد أي المتاجر والعملات.")
s("tool.ui.n", "Theme and language", "المظهر واللغة")
s("tool.ui.p", "Light and dark themes, and an English or Arabic interface with right-to-left layout.",
  "مظهر فاتح وداكن، وواجهة بالإنجليزية أو العربية بتخطيط من اليمين إلى اليسار.")
s("tool.ui.note", "The Arabic text is a first translation and still needs review by a native speaker.",
  "النص العربي ترجمة أولى، ويحتاج إلى مراجعة من متحدث أصلي.")

# ------------------------------------------------------------------ audience
s("aud.eyebrow", "Who it\u2019s for", "لمن هذا الموقع")
s("aud.h2", "For anyone with a shortlist and a doubt.", "لكل من بين يديه قائمة قطع وشكٌّ في توافقها.")
s("aud.1.t", "Building for the first time", "تجمّع جهازك لأول مرة")
s("aud.1.p",
  "You have picked parts from videos and forums, but you can\u2019t tell which lines of the spec sheet matter. The fit check catches the mismatches that waste a purchase, and each result says why in plain words.",
  "اخترت قطعًا من مقاطع الفيديو والمنتديات، لكنك لا تعرف أي أسطر المواصفات هي المهمة. يلتقط فحص التوافق حالات عدم التوافق التي تُضيّع المشتريات، وتوضّح كل نتيجة السبب بكلمات بسيطة.")
s("aud.2.t", "Upgrading one part", "تُرقّي قطعة واحدة")
s("aud.2.p",
  "You want a new graphics card or CPU and plan to keep the rest. Enter what you already own next to the part you are considering, and see what the swap runs into.",
  "تريد كرت شاشة أو معالجًا جديدًا وتنوي إبقاء بقية القطع. أدخل ما تملكه بجانب القطعة التي تفكّر فيها، وانظر ما الذي سيصادفه التبديل.")
s("aud.3.t", "Building often", "تجمّع أجهزة باستمرار")
s("aud.3.p",
  "You know the rules and want them in one place. Every threshold is written on the Method page, so you can see where you would disagree, and tell us.",
  "تعرف القواعد وتريدها في مكان واحد. كل حدٍّ مكتوب في صفحة المنهجية، فتستطيع أن ترى أين تختلف معنا، وأن تخبرنا.")
s("aud.today", "Today", "اليوم")
s("aud.later", "Planned", "مخطَّط")
s("aud.1.today", "Socket, memory, size, clearance and power checks.", "فحوص المقبس والذاكرة والحجم والمساحة والطاقة.")
s("aud.1.later", "A guided builder that explains what each part does.", "مُنشئ موجَّه يشرح دور كل قطعة.")
s("aud.2.today", "Checks on the combination you enter.", "فحص التوليفة التي تُدخلها.")
s("aud.2.later", "An upgrade view that shows what a new part would hold back.", "عرض للترقية يُظهر ما قد تحدّ منه القطعة الجديدة.")
s("aud.3.today", "Visible rules, plus a copyable summary of each result.", "قواعد معلنة، وملخّص قابل للنسخ لكل نتيجة.")
s("aud.3.later", "Spec data with a source for every figure.", "بيانات مواصفات بمصدر لكل رقم.")

# ------------------------------------------------------------------ trust
s("tr.eyebrow", "Trust", "الثقة")
s("tr.h2", "The rules we hold ourselves to.", "القواعد التي نلتزم بها.")
s("tr.lead",
  "A tool that says \u201cfits\u201d takes on some responsibility. These commitments sit behind the wording on this site.",
  "الأداة التي تقول «متوافق» تتحمّل شيئًا من المسؤولية. وهذه التزامات تقف وراء صياغة هذا الموقع.")
s("tr.1.t", "Every result shows its work", "كل نتيجة تُظهر طريقة الوصول إليها")
s("tr.1.p", "Each check names the numbers it compared and the rule it applied. The Method page lists the rules and thresholds.",
  "يذكر كل فحص الأرقام التي قارنها والقاعدة التي طبّقها. وتعرض صفحة المنهجية القواعد والحدود.")
s("tr.2.t", "Gaps are listed, not hidden", "نذكر الثغرات ولا نخفيها")
s("tr.2.p", "A passing result says what it passed. The list of what wasn\u2019t checked sits beside it, not in the footer.",
  "النتيجة الناجحة تذكر ما نجحت فيه. وقائمة ما لم يُفحص بجانبها، لا في أسفل الصفحة.")
s("tr.3.t", "No single bottleneck score", "لا رقم واحد للاختناق")
s("tr.3.p",
  "One percentage hides which game, which resolution and which settings it applies to. When bottleneck analysis arrives, it will give a verdict with a range for each workload.",
  "النسبة الواحدة تُخفي اللعبة ودقة العرض والإعدادات التي تنطبق عليها. وعندما يصل تحليل الاختناق سيقدّم حكمًا مع نطاق لكل حالة استخدام.")
s("tr.4.t", "Numbers come with sources", "الأرقام تأتي مع مصادرها")
s("tr.4.p",
  "Today the fit check uses only the figures you type in. Any database we add will show where each value came from and when we read it.",
  "يعتمد فحص التوافق اليوم على الأرقام التي تكتبها فقط. وأي قاعدة بيانات نضيفها ستُظهر مصدر كل قيمة ومتى قرأناها.")
s("tr.5.t", "Labels mean what they say", "التسميات تعني ما تقوله")
s("tr.5.p",
  "Working, Partial, Simulated and Planned are defined on the Method page. A tool moves up a level only after we have tested it.",
  "«يعمل» و«جزئي» و«محاكاة» و«مخطَّط» معرَّفة في صفحة المنهجية. ولا ترتقي الأداة إلى مستوى أعلى إلا بعد اختبارها.")
s("tr.6.t", "Your build stays in your browser", "جهازك يبقى في متصفحك")
s("tr.6.p",
  "The fit check runs on the page and needs no account. This site\u2019s code loads no analytics and sets no cookies. Without an account, it remembers only your theme and language choice on your device.",
  "يعمل فحص التوافق داخل الصفحة ولا يحتاج إلى حساب. ولا يحمّل كود الموقع أدوات تحليل ولا يضع ملفات تعريف ارتباط. ومن دون حساب، لا يتذكّر سوى اختيارك للمظهر واللغة على جهازك.")

# ------------------------------------------------------------------ roadmap
s("rm.eyebrow", "Roadmap", "خارطة الطريق")
s("rm.h2", "What comes next.", "ما الخطوة التالية.")
s("rm.lead",
  "No dates. The order follows what each piece depends on: data before predictions, predictions before comparisons.",
  "بلا مواعيد. الترتيب يتبع ما تعتمد عليه كل قطعة: البيانات قبل التوقعات، والتوقعات قبل المقارنات.")
s("rm.now", "Now", "الآن")
s("rm.now.sub", "Built and tested", "مُنجز ومُختبَر")
s("rm.now.1", "Fit check on specs you enter", "فحص التوافق على المواصفات التي تُدخلها")
s("rm.now.2", "Light and dark themes", "مظهر فاتح وداكن")
s("rm.now.3", "English and Arabic, with right-to-left layout", "الإنجليزية والعربية، مع تخطيط من اليمين إلى اليسار")
s("rm.next", "Next", "التالي")
s("rm.next.sub", "Proposed, in rough order", "مقترَح، بترتيب تقريبي")
s("rm.next.1", "PC builder: a parts list that runs the fit check as you add parts", "مُنشئ الأجهزة: قائمة قطع يعمل فحص التوافق عليها أثناء إضافتك للقطع")
s("rm.next.2", "Share a build as a link", "مشاركة الجهاز عبر رابط")
s("rm.next.3", "Power connector check, using counts you type in", "فحص وصلات الطاقة، بأعداد تكتبها بنفسك")
s("rm.later", "Later", "لاحقًا")
s("rm.later.sub", "Needs a sourced parts database", "يحتاج قاعدة بيانات قطع موثّقة المصادر")
s("rm.later.1", "Hardware specs with sources", "مواصفات العتاد مع مصادرها")
s("rm.later.2", "BIOS support and tested memory kits", "دعم BIOS وأطقم الذاكرة المختبَرة")
s("rm.later.3", "Bottleneck verdicts per workload", "أحكام الاختناق لكل حالة استخدام")
s("rm.later.4", "Performance estimates and benchmark insights from published results", "تقديرات الأداء وقراءة نتائج اختبارات منشورة")
s("rm.later.5", "Build comparison", "مقارنة الأجهزة")
s("rm.explore", "Exploring", "قيد الاستكشاف")
s("rm.explore.sub", "Not decided", "لم يُحسم بعد")
s("rm.explore.1", "Dated price snapshots", "لقطات أسعار مؤرَّخة")
s("rm.explore.2", "Laptop support", "دعم أجهزة اللابتوب")

# ------------------------------------------------------------------ faq
s("faq.eyebrow", "FAQ", "الأسئلة الشائعة")
s("faq.h2", "Questions people ask first.", "أسئلة تُطرح أولًا.")
s("faq.lead",
  "Not answered here? The <a class='link' href='method.html'>Method page</a> explains how the checks work, and <a class='link' href='"+DISCORD+"' target='_blank' rel='noopener noreferrer'>Discord</a> is open for the rest.",
  "لم تجد جوابك هنا؟ تشرح <a class='link' href='method.html'>صفحة المنهجية</a> كيف تعمل الفحوص، وباب <a class='link' href='"+DISCORD+"' target='_blank' rel='noopener noreferrer'><bdi>Discord</bdi></a> مفتوح لما عداها.")
s("faq.1.q", "Is elKaeron finished?", "هل انتهى بناء elKaeron؟")
s("faq.1.a",
  "No. This is an early build. The fit check works on specs you enter, and the other tools in the toolkit are planned. Each one is labelled on this page and on the Method page.",
  "لا. هذه نسخة أولية. يعمل فحص التوافق على المواصفات التي تُدخلها، أما بقية الأدوات فمخطَّط لها. وكل أداة موسومة بحالتها في هذه الصفحة وفي صفحة المنهجية.")
s("faq.2.q", "If a build passes, will it definitely work?", "إذا نجح الجهاز في الفحص، فهل سيعمل حتمًا؟")
s("faq.2.a",
  "No. A pass means it cleared the checks listed in the result. The \u201cnot checked\u201d list names what we skipped, such as BIOS support, tested memory kits and power connectors. Look those up on the makers\u2019 pages before you buy.",
  "لا. النجاح يعني أنه اجتاز الفحوص المذكورة في النتيجة. وقائمة «ما لم يُفحص» تسمّي ما تخطيناه، مثل دعم <bdi>BIOS</bdi> وأطقم الذاكرة المختبَرة ووصلات الطاقة. تحقّق منها في صفحات الشركات المصنّعة قبل الشراء.")
s("faq.3.q", "Where do the numbers come from?", "من أين تأتي الأرقام؟")
s("faq.3.a",
  "From you. Copy them from each part\u2019s maker or retailer page. We plan a specs database in which every value links to its source.",
  "منك أنت. انسخها من صفحة الشركة المصنّعة أو متجر البيع لكل قطعة. ونخطّط لقاعدة بيانات مواصفات يرتبط فيها كل رقم بمصدره.")
s("faq.4.q", "Why is there no bottleneck percentage?", "لماذا لا توجد نسبة اختناق؟")
s("faq.4.a",
  "A single percentage depends on the game, the resolution and the settings, and the tools that publish one rarely say which. We will give a verdict with a range for each workload instead, and name the benchmarks behind it.",
  "النسبة الواحدة تتوقف على اللعبة ودقة العرض والإعدادات، وقلّما تذكر الأدوات التي تنشرها أيّها. سنقدّم بدلًا منها حكمًا مع نطاق لكل حالة استخدام، ونسمّي الاختبارات التي بُني عليها.")
s("faq.5.q", "Do I need an account?", "هل أحتاج إلى حساب؟")
s("faq.5.a",
  "No. The fit check runs in your browser without one, and nothing you enter in it is sent anywhere or saved. Where the menu offers Sign in, you can create an optional account with a small profile.",
  "لا. يعمل فحص التوافق داخل متصفحك من دون حساب، ولا يُرسَل أو يُحفَظ أي شيء تُدخله فيه. وحيث تظهر في القائمة «تسجيل الدخول»، يمكنك إنشاء حساب اختياري بملف شخصي صغير.")
s("faq.6.q", "Does it work for laptops?", "هل يناسب أجهزة اللابتوب؟")
s("faq.6.a",
  "Not yet. Everything assumes a desktop build. Laptops need different checks because most of their parts can\u2019t be swapped.",
  "ليس بعد. كل شيء هنا يفترض جهازًا مكتبيًا. تحتاج اللابتوبات إلى فحوص مختلفة لأن معظم قطعها لا يمكن تبديلها.")
s("faq.7.q", "I think a result is wrong. What should I do?", "أظن أن إحدى النتائج خاطئة. ماذا أفعل؟")
s("faq.7.a",
  "Tell us on <a class='link' href='" + DISCORD + "' target='_blank' rel='noopener noreferrer'>Discord</a> and include the numbers you entered. Every rule lives in one file, <code>assets/js/fitcheck.js</code>, and the source is on <a class='link' href='" + GH + "' target='_blank' rel='noopener noreferrer'>GitHub</a>.",
  "أخبرنا عبر <a class='link' href='" + DISCORD + "' target='_blank' rel='noopener noreferrer'><bdi>Discord</bdi></a> وأرفق الأرقام التي أدخلتها. كل القواعد في ملف واحد هو <code>assets/js/fitcheck.js</code>، والمصدر متاح على <a class='link' href='" + GH + "' target='_blank' rel='noopener noreferrer'><bdi>GitHub</bdi></a>.")

# ------------------------------------------------------------------ follow + footer
s("fo.eyebrow", "Elsewhere", "في أماكن أخرى")
s("fo.h2", "Follow along, or tell us what\u2019s wrong.", "تابعنا، أو أخبرنا بما هو خاطئ.")
s("fo.lead",
  "The code is public on GitHub and the community talks on Discord. We are also on YouTube, Instagram and TikTok.",
  "الكود متاح للجميع على <bdi>GitHub</bdi>، والمجتمع يتحدث على <bdi>Discord</bdi>. ونحن أيضًا على <bdi>YouTube</bdi> و<bdi>Instagram</bdi> و<bdi>TikTok</bdi>.")
s("fo.gh", "Source code", "الكود المصدري")
s("fo.dc", "Community server", "خادم المجتمع")
s("ft.tag", "A PC-building toolkit in early development.", "مجموعة أدوات لتجميع أجهزة الكمبيوتر، في مرحلة مبكرة من التطوير.")
s("ft.product", "Product", "المنتج")
s("ft.learn", "Learn", "تعرّف")
s("ft.elsewhere", "Elsewhere", "في أماكن أخرى")
s("ft.privacy", "Privacy", "الخصوصية")
s("ft.copy", "\u00a9 2026 elKaeron", "<bdi>\u00a9 2026 elKaeron</bdi>")
s("ft.src", "Site source on GitHub", "كود الموقع على <bdi>GitHub</bdi>")

# ------------------------------------------------------------------ method page
s("m.eyebrow", "Method", "المنهجية")
s("m.h1", "How elKaeron checks a build.", "كيف تفحص elKaeron الجهاز.")
s("m.lead",
  "Every check is a rule you can read, with the numbers it uses and the cases it misses. If a result surprises you, this is where to see why.",
  "كل فحص قاعدة يمكنك قراءتها، مع الأرقام التي يستخدمها والحالات التي يغفلها. وإن فاجأتك نتيجة، فهنا تعرف السبب.")
s("m.ver", "Rule set 1 \u00b7 written " + RULES_DATE[0], "مجموعة القواعد 1 \u00b7 كُتبت في " + RULES_DATE[1])
s("m.toc", "On this page", "في هذه الصفحة")
s("m.toc.1", "Status labels", "تسميات الحالة")
s("m.toc.2", "The checks", "الفحوص")
s("m.toc.3", "What isn\u2019t checked", "ما لا يُفحص")
s("m.toc.4", "Where numbers come from", "من أين تأتي الأرقام")
s("m.toc.5", "Why no bottleneck percentage", "لماذا لا توجد نسبة اختناق")
s("m.toc.6", "Changing a rule", "تغيير قاعدة")

s("m.1.h", "Status labels", "تسميات الحالة")
s("m.1.p", "Each tool on this site carries one of four labels. They are meant literally.",
  "تحمل كل أداة في هذا الموقع واحدة من أربع تسميات، ويُقصد بها معناها الحرفي.")
s("m.1.working", "Built, tested by us, and behaves as described. Today that covers the theme switch and the English and Arabic interface.",
  "مُنجز ومُختبَر من جانبنا ويعمل كما هو موصوف. يشمل ذلك اليوم تبديل المظهر وواجهة الإنجليزية والعربية.")
s("m.1.partial", "Runs today but covers only part of the job, or relies on limited data. The fit check sits here: it works on numbers you type, and there is no parts database yet.",
  "يعمل اليوم لكنه يغطي جزءًا من المهمة، أو يعتمد على بيانات محدودة. فحص التوافق هنا: يعمل على أرقام تكتبها، ولا توجد قاعدة بيانات قطع بعد.")
s("m.1.simulated", "Shows made-up numbers to illustrate an idea. Anything simulated carries the label next to the numbers. Nothing on the site is simulated today.",
  "يعرض أرقامًا افتراضية لتوضيح فكرة. وأي شيء محاكى تظهر التسمية بجانب أرقامه. لا شيء في الموقع محاكى اليوم.")
s("m.1.planned", "Not built. Described so you can judge the idea. No dates are promised.",
  "لم يُبنَ بعد. نصفه لتحكم على الفكرة، ولا نَعِد بمواعيد.")
s("m.1.note", "<strong>A label moves up only after testing.</strong> If something stops working as described, its label goes back down.",
  "<strong>لا ترتقي التسمية إلا بعد الاختبار.</strong> وإن توقّف شيء عن العمل كما هو موصوف، تعود تسميته إلى مستوى أدنى.")

s("m.2.h", "The checks", "الفحوص")
s("m.2.p", "The fit check runs up to seven checks on the specs you enter. A check that lacks an input is marked \u201cNot checked\u201d instead of guessed.",
  "يُجري فحص التوافق حتى سبعة فحوص على المواصفات التي تُدخلها. والفحص الذي ينقصه مُدخَل يوسَم «لم يُفحص» بدل التخمين.")
s("m.t.cap", "The seven checks, their rules and their blind spots", "الفحوص السبعة وقواعدها ونقاطها العمياء")
s("m.t.c1", "Check", "الفحص")
s("m.t.c2", "Compares", "يقارن")
s("m.t.c3", "Rule", "القاعدة")
s("m.t.c4", "What it misses", "ما يغفله")
s("m.t.1.n", "Socket", "المقبس")
s("m.t.1.c", "CPU socket and board socket.", "مقبس المعالج ومقبس اللوحة.")
s("m.t.1.r", "Fits if they are identical, otherwise conflict.", "متوافق إن تطابقا، وإلا فتعارض.")
s("m.t.1.m", "Whether the board\u2019s BIOS supports that exact CPU.", "هل يدعم <bdi>BIOS</bdi> اللوحة هذا المعالج تحديدًا.")
s("m.t.2.n", "Memory type", "نوع الذاكرة")
s("m.t.2.c", "Memory generation of the board and of the modules.", "جيل الذاكرة في اللوحة وفي الوحدات.")
s("m.t.2.r", "Fits if both are DDR4 or both are DDR5, otherwise conflict.", "متوافق إن كانت الاثنتان <bdi>DDR4</bdi> أو الاثنتان <bdi>DDR5</bdi>، وإلا فتعارض.")
s("m.t.2.m", "Speed limits, capacity limits and tested-kit lists.", "حدود السرعة وحدود السعة وقوائم الأطقم المختبَرة.")
s("m.t.3.n", "Memory slots", "فتحات الذاكرة")
s("m.t.3.c", "Modules you plan to install and slots on the board.", "الوحدات التي تنوي تركيبها وفتحات اللوحة.")
s("m.t.3.r", "Fits if the number of modules is no more than the number of slots.", "متوافق إن لم يزد عدد الوحدات على عدد الفتحات.")
s("m.t.3.m", "Which slots to fill for dual-channel operation.", "أي الفتحات تُملأ لتشغيل القناتين المزدوجتين.")
s("m.t.4.n", "Board size", "حجم اللوحة")
s("m.t.4.c", "Board size and the largest size the case takes.", "حجم اللوحة وأكبر حجم يتسع له الكيس.")
s("m.t.4.r", "Fits if the board is the same size as the case\u2019s largest, or smaller (Mini-ITX, then Micro-ATX, then ATX).",
  "متوافق إن كانت اللوحة بحجم أكبر ما يتسع له الكيس أو أصغر (<bdi>Mini-ITX</bdi> ثم <bdi>Micro-ATX</bdi> ثم <bdi>ATX</bdi>).")
s("m.t.4.m", "E-ATX and proprietary sizes, and mounting-hole layouts.", "الحجم <bdi>E-ATX</bdi> والأحجام الخاصة، وتخطيط فتحات التثبيت.")
s("m.t.5.n", "Graphics card length", "طول كرت الشاشة")
s("m.t.5.c", "Card length and the longest card the case takes.", "طول الكرت وأطول كرت يتسع له الكيس.")
s("m.t.5.r", "Fits with 10 mm or more to spare. Verify with 0 to 9 mm. Conflict if the card is longer.",
  "متوافق مع هامش 10 مم أو أكثر. «تحقّق» عند هامش من 0 إلى 9 مم. تعارض إن كان الكرت أطول.")
s("m.t.5.m", "Card thickness and slot count, and front fans or radiators that shorten the limit.", "سُمك الكرت وعدد الفتحات التي يشغلها، والمراوح الأمامية أو المبرّدات المائية التي تقلّص الحد.")
s("m.t.6.n", "CPU cooler height", "ارتفاع مبرّد المعالج")
s("m.t.6.c", "Cooler height and the tallest cooler the case takes.", "ارتفاع المبرّد وأعلى مبرّد يتسع له الكيس.")
s("m.t.6.r", "Fits with 5 mm or more to spare. Verify with 0 to 4 mm. Conflict if the cooler is taller. Optional.",
  "متوافق مع هامش 5 مم أو أكثر. «تحقّق» عند هامش من 0 إلى 4 مم. تعارض إن كان المبرّد أعلى. اختياري.")
s("m.t.6.m", "Memory height under large coolers, the mounting kit for your socket, and liquid coolers.", "ارتفاع الذاكرة تحت المبرّدات الكبيرة، وعدّة التثبيت لمقبسك، والمبرّدات المائية.")
s("m.t.7.n", "Power headroom", "هامش الطاقة")
s("m.t.7.c", "CPU power, graphics card power and the supply rating.", "قدرة المعالج وقدرة كرت الشاشة وقدرة المزوّد.")
s("m.t.7.r", "Estimated draw is CPU + graphics + 75 W. Fits at 1.4\u00d7 or more. Verify from 1.1\u00d7 to just under 1.4\u00d7. Conflict below 1.1\u00d7.",
  "الاستهلاك المقدَّر = المعالج + الرسوميات + 75 واط. متوافق عند 1.4\u00d7 أو أكثر. «تحقّق» من 1.1\u00d7 إلى أقل من 1.4\u00d7. تعارض دون 1.1\u00d7.")
s("m.t.7.m", "Power connectors, short load spikes, and the age and efficiency of the supply.", "وصلات الطاقة، وقفزات الحِمل القصيرة، وعمر المزوّد وكفاءته.")
s("m.2.after",
  "The thresholds are rules of thumb, not standards. The 75 W allowance stands in for the motherboard, memory, drives and fans. Where a graphics card maker recommends a larger supply, follow the maker.",
  "الحدود قواعد تقريبية وليست معايير. وبدل الـ75 واط يُحتسب استهلاك اللوحة الأم والذاكرة والأقراص والمراوح. وحيث توصي الشركة المصنّعة لكرت الشاشة بمزوّد أكبر، فاتّبع توصيتها.")

s("m.2.scope", "Choices offered today: sockets AM4, AM5, LGA1200, LGA1700 and LGA1851; memory DDR4 and DDR5; board sizes Mini-ITX, Micro-ATX and ATX.",
  "الخيارات المتاحة اليوم: المقابس <bdi>AM4</bdi> و<bdi>AM5</bdi> و<bdi>LGA1200</bdi> و<bdi>LGA1700</bdi> و<bdi>LGA1851</bdi>؛ والذاكرة <bdi>DDR4</bdi> و<bdi>DDR5</bdi>؛ وأحجام اللوحات <bdi>Mini-ITX</bdi> و<bdi>Micro-ATX</bdi> و<bdi>ATX</bdi>.")
s("m.3.h", "What isn\u2019t checked", "ما لا يُفحص")
s("m.3.p", "These matter, and the fit check does not cover them yet:", "هذه الأمور مهمة، ولا يغطيها فحص التوافق بعد:")
s("m.3.1", "<strong>BIOS support.</strong> A board with the right socket can still need an update before it recognises a newer CPU in the same family.",
  "<strong>دعم BIOS.</strong> قد تحتاج لوحة بالمقبس الصحيح إلى تحديث قبل أن تتعرّف على معالج أحدث من العائلة نفسها.")
s("m.3.2", "<strong>Tested memory kits.</strong> Board makers publish lists of kits they have tested, and the speeds a board will actually run.",
  "<strong>أطقم الذاكرة المختبَرة.</strong> تنشر الشركات المصنّعة للوحات قوائم بالأطقم التي اختبرتها وبالسرعات التي ستعمل بها اللوحة فعلًا.")
s("m.3.3", "<strong>Shared bandwidth.</strong> Some M.2 and SATA ports share lanes, and PCIe lanes can be split between slots.",
  "<strong>السعة المشتركة.</strong> بعض منافذ <bdi>M.2</bdi> و<bdi>SATA</bdi> تتشارك المسارات، وقد تُقسَّم مسارات <bdi>PCIe</bdi> بين الفتحات.")
s("m.3.4", "<strong>Power connectors.</strong> Whether the supply has the right plugs for the graphics card and the board.",
  "<strong>وصلات الطاقة.</strong> هل لدى المزوّد الوصلات المناسبة لكرت الشاشة واللوحة.")
s("m.3.5", "<strong>Cooler mounting.</strong> Socket support and the mounting hardware in the box.", "<strong>تثبيت المبرّد.</strong> دعم المقبس وعدّة التثبيت في العلبة.")
s("m.3.6", "<strong>Cards and cables.</strong> Card thickness, extra cards and cable routing.", "<strong>الكروت والكابلات.</strong> سُمك الكرت والكروت الإضافية ومسار الكابلات.")
s("m.3.7", "<strong>Airflow, temperatures and noise.</strong>", "<strong>تدفّق الهواء ودرجات الحرارة والضجيج.</strong>")
s("m.3.8", "<strong>Prices and availability.</strong> Whether a part is still on sale.", "<strong>الأسعار والتوفّر.</strong> هل ما زالت القطعة معروضة للبيع.")
s("m.3.after", "Other compatibility tools check some of these. Use one as a second opinion before you buy.",
  "تفحص أدوات توافق أخرى بعض هذه الأمور. استعن بإحداها كرأي ثانٍ قبل الشراء.")

s("m.4.h", "Where numbers come from", "من أين تأتي الأرقام")
s("m.4.1", "<strong>Today, only from you.</strong> The fit check has no parts database, so every figure is one you type. Copy it from the maker\u2019s spec page, and use a retailer\u2019s page as a second source.",
  "<strong>اليوم، منك أنت فقط.</strong> لا توجد قاعدة بيانات قطع في فحص التوافق، فكل رقم هو ما تكتبه. انسخه من صفحة مواصفات الشركة المصنّعة، واستعن بصفحة المتجر كمصدر ثانٍ.")
s("m.4.2", "<strong>Planned.</strong> A specs database in which every value carries a source link and the date we read it. Where two sources disagree, we will show both instead of averaging them.",
  "<strong>مخطَّط.</strong> قاعدة بيانات مواصفات تحمل كل قيمة فيها رابط مصدرها وتاريخ قراءتنا لها. وحين يختلف مصدران نعرض الاثنين بدل حساب متوسطهما.")
s("m.4.3", "<strong>Examples.</strong> The example builds on this site use illustrative numbers. They are not real products.",
  "<strong>الأمثلة.</strong> تستخدم أجهزة الأمثلة في هذا الموقع أرقامًا توضيحية، وليست منتجات حقيقية.")

s("m.5.h", "Why no bottleneck percentage", "لماذا لا توجد نسبة اختناق")
s("m.5.1",
  "Bottleneck calculators usually return one number, such as \u201c12% bottleneck\u201d. The same pair of parts can be limited by the CPU in one game and by the graphics card in another, and the answer shifts with resolution, settings and upscaling. A single percentage hides all of that.",
  "تعطي حاسبات الاختناق عادةً رقمًا واحدًا، مثل «اختناق بنسبة 12%». وقد يحدّ المعالج من الأداء في لعبة ويحدّ منه كرت الشاشة في أخرى، مع الزوج نفسه من القطع، ويتغيّر الجواب مع دقة العرض والإعدادات وتقنيات رفع الدقة. والنسبة الواحدة تُخفي هذا كله.")
s("m.5.2",
  "When bottleneck analysis is built, it will give a verdict for each resolution and workload, with a range instead of a point, and name the published benchmarks behind it. If the data can\u2019t support an answer, it will say so.",
  "عندما يُبنى تحليل الاختناق سيقدّم حكمًا لكل دقة عرض ونوع استخدام، بنطاق بدل نقطة، ويسمّي الاختبارات المنشورة التي يستند إليها. وإن لم تكفِ البيانات لجواب، فسيقول ذلك.")

s("m.6.h", "Changing a rule", "تغيير قاعدة")
s("m.6.p",
  "Every threshold above is a constant in <code>assets/js/fitcheck.js</code>, and the checks are plain functions. If you think one is wrong, tell us on <a href='" + DISCORD + "' target='_blank' rel='noopener noreferrer'>Discord</a> with the numbers you entered, or read the code on <a href='" + GH + "' target='_blank' rel='noopener noreferrer'>GitHub</a>.",
  "كل حدٍّ مذكور أعلاه ثابت في الملف <code>assets/js/fitcheck.js</code>، والفحوص دوال بسيطة. وإن رأيت أن أحدها خاطئ، فأخبرنا على <a href='" + DISCORD + "' target='_blank' rel='noopener noreferrer'><bdi>Discord</bdi></a> مع الأرقام التي أدخلتها، أو اقرأ الكود على <a href='" + GH + "' target='_blank' rel='noopener noreferrer'><bdi>GitHub</bdi></a>.")

# ------------------------------------------------------------------ privacy page
s("p.eyebrow", "Privacy", "الخصوصية")
s("p.h1", "What this site does with your data.", "ماذا يفعل هذا الموقع ببياناتك.")
s("p.lead", "You can use this site without giving it any data. This page says what it stores, what it sends, what changes if you create an account, and what is left to others, so you can check.",
  "يمكنك استخدام هذا الموقع من دون أن تعطيه أي بيانات. تذكر هذه الصفحة ما يخزّنه وما يرسله، وما يتغيّر إذا أنشأت حسابًا، وما يتركه لجهات أخرى، لتتحقق بنفسك.")
s("p.1.h", "What the site stores", "ما يخزّنه الموقع")
s("p.1.p", "Your theme (<code>elk-theme</code>) and your language (<code>elk-lang</code>), in your browser\u2019s local storage. If you sign in, your session is kept there too (<code>elk-auth</code>) so you stay signed in; signing out removes it. Asking for a confirmation or reset email also leaves a short-lived verification code there until the link is used. Clear any of them in your browser settings.",
  "المظهر (<code>elk-theme</code>) واللغة (<code>elk-lang</code>) في التخزين المحلي لمتصفحك. وإذا سجّلت الدخول، تُحفظ جلستك هناك أيضًا (<code>elk-auth</code>) لتبقى مسجّلًا، ويحذفها تسجيل الخروج. وطلب رسالة تأكيد أو إعادة تعيين يترك هناك أيضًا رمز تحقق مؤقتًا حتى يُستخدم الرابط. ويمكنك مسح أي منها من إعدادات المتصفح.")
s("p.2.h", "What the fit check does with your numbers", "ماذا يفعل فحص التوافق بأرقامك")
s("p.2.p", "It calculates inside the page and forgets them when you close it. Typing in the fields makes no network request.",
  "يحسب داخل الصفحة وينساها عند إغلاقها. والكتابة في الحقول لا ترسل أي طلب عبر الشبكة.")
s("p.3.h", "Cookies and analytics", "ملفات تعريف الارتباط وأدوات التحليل")
s("p.3.p", "This site\u2019s code sets no cookies and loads no analytics, advertising or tracking scripts. Fonts are served from this site, so no font provider is contacted.",
  "لا يضع كود هذا الموقع ملفات تعريف ارتباط، ولا يحمّل أدوات تحليل أو إعلانات أو تتبّع. والخطوط تُقدَّم من الموقع نفسه، فلا يُتّصل بأي مزوّد خطوط.")
s("p.acc.h", "If you create an account", "إذا أنشأت حسابًا")
s("p.acc.p", "Accounts are optional and run on <a href='https://supabase.com/privacy' target='_blank' rel='noopener noreferrer'>Supabase</a>. It stores your email address, a hash of your password, sign-in records such as times and IP addresses, and the username, display name and avatar link you choose to add. Only you can read your profile through the site; the site\u2019s operator can see account data in the Supabase dashboard. There is no delete button yet: ask on Discord to have your account and profile removed.",
  "الحسابات اختيارية وتعمل على <a href='https://supabase.com/privacy' target='_blank' rel='noopener noreferrer'><bdi>Supabase</bdi></a>. وهي تخزّن بريدك الإلكتروني وبصمة مشفّرة لكلمة مرورك وسجلات الدخول مثل الأوقات وعناوين <bdi>IP</bdi>، واسم المستخدم والاسم الظاهر ورابط الصورة إن أضفتها. لا يقرأ ملفك الشخصي عبر الموقع سواك، ويستطيع مشغّل الموقع رؤية بيانات الحساب في لوحة <bdi>Supabase</bdi>. لا يوجد زر حذف بعد: اطلب على <bdi>Discord</bdi> إزالة حسابك وملفك.")
s("p.4.h", "Hosting", "الاستضافة")
s("p.4.p", "The site is hosted on GitHub Pages. GitHub may log technical data such as IP addresses when a page loads. See <a href='https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement' target='_blank' rel='noopener noreferrer'>GitHub\u2019s privacy statement</a>.",
  "يُستضاف الموقع على <bdi>GitHub Pages</bdi>. وقد يسجّل <bdi>GitHub</bdi> بيانات تقنية مثل عناوين <bdi>IP</bdi> عند تحميل الصفحة. راجع <a href='https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement' target='_blank' rel='noopener noreferrer'>بيان الخصوصية لدى <bdi>GitHub</bdi></a>.")
s("p.5.h", "Links to other sites", "الروابط إلى مواقع أخرى")
s("p.5.p", "The links to YouTube, Instagram, TikTok, Discord and GitHub leave this site. Their own privacy policies apply once you follow them.",
  "الروابط إلى <bdi>YouTube</bdi> و<bdi>Instagram</bdi> و<bdi>TikTok</bdi> و<bdi>Discord</bdi> و<bdi>GitHub</bdi> تغادر هذا الموقع. وتسري عليك سياسات الخصوصية الخاصة بها عند فتحها.")
s("p.6.h", "Questions", "أسئلة")
s("p.6.p", "Ask on <a href='" + DISCORD + "' target='_blank' rel='noopener noreferrer'>Discord</a>. This page was last updated on " + PRIVACY_DATE[0] + ".",
  "اسأل على <a href='" + DISCORD + "' target='_blank' rel='noopener noreferrer'><bdi>Discord</bdi></a>. آخر تحديث لهذه الصفحة في " + PRIVACY_DATE[1] + ".")

# ------------------------------------------------------------------ accounts
s("nav.signin", "Sign in", "تسجيل الدخول")
s("nav.account", "Account", "الحساب")
s("acc.eyebrow", "Account", "الحساب")
s("acc.optional", "An account is optional. The fit check works without one.",
  "الحساب اختياري، وفحص التوافق يعمل من دونه.")
s("acc.off", "Accounts are not turned on for this copy of the site. Everything else works as usual.",
  "الحسابات غير مفعّلة في هذه النسخة من الموقع. كل ما عداها يعمل كالمعتاد.")
s("acc.noscript", "Accounts need JavaScript. The rest of the site can be read without it.",
  "تحتاج الحسابات إلى <bdi>JavaScript</bdi>، ويمكن قراءة بقية الموقع من دونه.")
s("acc.tofit", "Go to the fit check", "انتقل إلى فحص التوافق")
s("acc.email", "Email", "البريد الإلكتروني")
s("acc.password", "Password", "كلمة المرور")
s("acc.newpassword", "New password", "كلمة المرور الجديدة")
s("acc.confirm", "Repeat the password", "أعد كتابة كلمة المرور")
s("acc.pwhint", "At least 8 characters.", "8 أحرف على الأقل.")
s("acc.in.title", "Sign in: elKaeron", "تسجيل الدخول: elKaeron")
s("acc.in.desc", "Sign in to your elKaeron account.", "سجّل الدخول إلى حسابك في elKaeron.")
s("acc.in.h1", "Sign in.", "سجّل الدخول.")
s("acc.in.submit", "Sign in", "تسجيل الدخول")
s("acc.in.forgot", "Forgot your password?", "هل نسيت كلمة المرور؟")
s("acc.in.new", "Create an account", "أنشئ حسابًا")
s("acc.in.resend", "Send the confirmation email again", "أعد إرسال رسالة التأكيد")
s("acc.up.title", "Create an account: elKaeron", "إنشاء حساب: elKaeron")
s("acc.up.desc", "Create an optional elKaeron account.", "أنشئ حسابًا اختياريًا في elKaeron.")
s("acc.up.h1", "Create an account.", "أنشئ حسابًا.")
s("acc.up.submit", "Create account", "إنشاء الحساب")
s("acc.up.have", "I already have an account", "لديّ حساب بالفعل")
s("acc.up.privacy", "What an account stores", "ما الذي يخزّنه الحساب")
s("acc.fp.title", "Forgot password: elKaeron", "نسيت كلمة المرور: elKaeron")
s("acc.fp.desc", "Ask for a link to reset your elKaeron password.", "اطلب رابطًا لإعادة تعيين كلمة مرورك في elKaeron.")
s("acc.fp.h1", "Reset your password.", "أعد تعيين كلمة المرور.")
s("acc.fp.submit", "Send the reset link", "أرسل رابط إعادة التعيين")
s("acc.fp.back", "Back to sign in", "العودة إلى تسجيل الدخول")
s("acc.rp.title", "New password: elKaeron", "كلمة مرور جديدة: elKaeron")
s("acc.rp.desc", "Choose a new password for your elKaeron account.", "اختر كلمة مرور جديدة لحسابك في elKaeron.")
s("acc.rp.h1", "Choose a new password.", "اختر كلمة مرور جديدة.")
s("acc.rp.submit", "Save the new password", "احفظ كلمة المرور الجديدة")
s("acc.rp.request", "Ask for a reset link", "اطلب رابط إعادة التعيين")
s("acc.rp.done", "Go to your account", "انتقل إلى حسابك")
s("acc.me.title", "Your account: elKaeron", "حسابك: elKaeron")
s("acc.me.desc", "Your elKaeron profile.", "ملفك الشخصي في elKaeron.")
s("acc.me.h1", "Your account.", "حسابك.")
s("acc.me.signedas", "Signed in as", "أنت مسجّل الدخول باسم")
s("acc.me.signout", "Sign out", "تسجيل الخروج")
s("acc.me.username", "Username", "اسم المستخدم")
s("acc.me.userhint", "3 to 30 characters: a to z, 0 to 9 and underscore.", "من 3 إلى 30 حرفًا: <bdi>a-z</bdi> و<bdi>0-9</bdi> والشرطة السفلية.")
s("acc.me.display", "Display name", "الاسم الظاهر")
s("acc.me.avatar", "Avatar link", "رابط الصورة الرمزية")
s("acc.me.avatarhint", "An https link to an image. Your browser loads it from that address.",
  "رابط <bdi>https</bdi> إلى صورة. يحمّلها متصفحك من ذلك العنوان.")
s("acc.me.save", "Save profile", "احفظ الملف الشخصي")

# ------------------------------------------------------------------ 404
s("nf.h1", "That page isn\u2019t here.", "هذه الصفحة غير موجودة.")
s("nf.p", "The link may be old or mistyped. Start again from the home page, or go straight to the fit check.",
  "قد يكون الرابط قديمًا أو مكتوبًا بخطأ. ابدأ من الصفحة الرئيسية، أو انتقل مباشرة إلى فحص التوافق.")
s("nf.home", "Back to the start", "العودة إلى البداية")
