/* Day explanations: the teaching behind each day (Arabic), with a video slot.
   Loaded before app.js. Each day appends its own entry so the file can grow in batches. */
window.DAY_EXPLAIN = window.DAY_EXPLAIN || {};

/* ---------- Day 1 ---------- */
window.DAY_EXPLAIN[1] = {
  gram: {
    title: "[[I work as a developer]] · تقول شغلك إيه",
    intro: "أول حاجة بتحتاجها في أي انترفيو أو أول يوم شغل: جملة واحدة تقول بيها شغلك. الجملة دي بسيطة، بس فيها تلات حاجات بيغلط فيها المبتدئ: حرف الجر [[as]]، وحرف الجر بتاع اليوم، وصيغة الفعل مع [[he]] و[[she]].",
    rules: [
      "[[as]] مع الوظيفة معناها «بشتغل في دور/وظيفة»، زي [[I work as an engineer]]. متستخدمش [[like]] هنا، لأن [[like]] معناها «زي» أو «شبيه بـ»، مش الوظيفة نفسها.",
      "أيام الأسبوع بناخد [[on]]: [[on Thursday]]. الشهور والسنين [[in]]: [[in March]], [[in 2025]]. الساعة [[at]]: [[at nine]].",
      "مع [[he]] و[[she]] و[[it]] الفعل بياخد [[s]] في المضارع: [[She works]], [[He starts]].",
      "[[I'm from Sharqia]] يعني «أنا من الشرقية»؛ [[from]] للمكان اللي جيت منه."
    ],
    table: { head: ["Subject", "Verb", "Example"], rows: [["I / you / we / they", "work", "I work in Cairo."], ["he / she / it", "works", "She works in Cairo."]] },
    ex: [
      { en: "I work as a developer.", ar: "أنا بشتغل مطوّر." },
      { en: "The meeting is on Thursday.", ar: "الاجتماع يوم الخميس." },
      { en: "My name is Mohamed, and I'm from Sharqia.", ar: "اسمي محمد، وأنا من الشرقية." }
    ],
    trap: "[[I work like a developer]] غلط في السياق ده، لأنها معناها «بشتغل بطريقة شبه المطوّر» مش إني مطوّر. الصح [[I work as a developer]]. وكمان [[The meeting is in Thursday]] غلط؛ الصح [[on Thursday]]."
  },
  pron: {
    intro: "الاستماع في اليوم ده قصير وسريع. اللي محتاج تسمعه: الاسم، والمكان، والأرقام. متحاولش تفهم كل كلمة، امسك المعلومة.",
    points: [
      { ar: "[[I'm]] و[[name's]] بيتنطقوا كلمة واحدة سريعة، مش كلمتين. لو مستني تسمع [[I am]] كاملة هتضيع أول الجملة.", en: "I'm Omar. / My name's Sara.", say: "I'm Omar. My name's Sara." },
      { ar: "في الكلام الطبيعي [[Nice to meet you]] بتطلع زي «نايس تو ميتشو»: الـ [[t]] في [[meet]] و[[y]] في [[you]] بيتلخبطوا مع بعض. ده مش غلط، ده إيقاع الإنجليزي.", en: "Nice to meet you.", say: "Nice to meet you." },
      { ar: "[[How are you doing?]] بتطلع سريعة وقصيرة: «هاواريودوين». التركيز على [[doing]] في الآخر.", en: "How are you doing?", say: "How are you doing?" }
    ]
  },
  wordsIntro: "الكلمات دي هتتكرر في كل يوم من الكورس تقريبًا، فخدها مرة واحدة صح.",
  vocab: [
    { en: "engineer", ar: "مهندس", use: "لأي حد شغله هندسة، وبتتحدد بنوعها: [[electrical engineer]], [[software engineer]].", trap: "مش لقب عام لكل اللي شغال في شركة تقنية.", wrong: "I am engineer.", right: "I am an engineer." },
    { en: "developer", ar: "مطوّر برمجيات", use: "للي بيكتب كود: [[front-end developer]], [[back-end developer]].", trap: "مش معناها «مطوّر» بمعنى بيطوّر نفسه أو الشركة.", wrong: "I work developer.", right: "I work as a developer." },
    { en: "team", ar: "فريق", use: "مجموعة بتشتغل مع بعض: [[my team]], [[a small team]].", trap: "مش معناها الشلة أو الأصحاب بره الشغل.", wrong: "My team are six persons.", right: "There are six people in my team." },
    { en: "project", ar: "مشروع", use: "شغل له بداية ونهاية وهدف: [[This project starts in March]].", trap: "مش معناها المهمة الواحدة الصغيرة؛ دي [[task]].", wrong: "I finished a project of the login page today.", right: "I finished the task of the login page today." },
    { en: "deadline", ar: "آخر موعد للتسليم", use: "الوقت اللي لازم الشغل يخلص فيه: [[The deadline is on Thursday]].", trap: "مش معناها الموعد النهائي للحياة أو «الخط الأحمر»؛ دي كلمة شغل بس.", wrong: "The deadline is in Thursday.", right: "The deadline is on Thursday." }
  ],
  chunksIntro: "الجمل الجاهزة دي بتتقال كوحدة واحدة. احفظها بالسمع، مش كلمة كلمة.",
  chunks: [
    { en: "Nice to meet you.", ar: "تشرّفت بمعرفتك", use: "أول مرة تقابل حد، في الانترفيو أو في الشغل.", trap: "مش بتتقال لحد تعرفه من زمان؛ دي للقاء الأول.", wrong: "Nice to meet you again, my manager of two years.", right: "Good to see you again. / Nice to meet you, Mr Hassan." },
    { en: "My name is ...", ar: "اسمي ...", use: "تقديم نفسك رسميًا شوية؛ وفي الكلام العادي [[I'm ...]] أسرع وأطبيعي.", trap: "مش لازم تقول اسمك بالكامل في كل مرة.", wrong: "My name is called Mohamed.", right: "My name is Mohamed." },
    { en: "I work as a ...", ar: "أنا بشتغل ...", use: "لما تقول وظيفتك: [[I work as an electrical engineer]].", trap: "مش [[I work like]]؛ [[like]] معناها «زي».", wrong: "I work like a developer.", right: "I work as a developer." },
    { en: "I'm from ...", ar: "أنا من ...", use: "للمدينة أو البلد اللي جيت منها.", trap: "مش للسكن الحالي لو انت ساكن في مكان تاني؛ للسكن [[I live in]].", wrong: "I'm from in Sharqia.", right: "I'm from Sharqia." },
    { en: "How are you doing?", ar: "إزيك؟ / إيه الأخبار؟", use: "تحية غير رسمية مع زميل أو حد بتقابله كتير.", trap: "مش سؤال حقيقي عن صحته؛ الإجابة [[Good, thanks]] وكفاية.", wrong: "How are you doing, sir, and how is your health exactly?", right: "How are you doing? - Good, thanks." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 2 ---------- */
window.DAY_EXPLAIN[2] = {
  gram: {
    title: "[[It takes around an hour]] · تقول المسافة والوقت",
    intro: "عشان تقول «الطريق بياخد ساعة»، الإنجليزي مش بيقول [[The road takes an hour]]. الشكل الطبيعي: [[It takes + وقت + to + فعل]]. الـ [[It]] هنا فاعل شكلي، مش بيرجع لحاجة معينة.",
    rules: [
      "[[It takes around an hour to get there.]] = الطريق بياخد حوالي ساعة. لو عايز تحدد لمين: [[It takes me an hour]].",
      "[[takes]] دايمًا بالـ [[s]] في الشكل ده، لأن الفاعل [[It]]. متكتبش [[It take]].",
      "السؤال: [[How long does it take?]] · بنستخدم [[does]]، والفعل الأساسي يفضل مصدر [[take]] من غير s.",
      "المكان: [[in]] + مدينة أو بلد ([[in Belbeis]], [[in Egypt]])، و[[at]] + نقطة محددة ([[at the office]], [[at work]])، و[[on]] + دور أو سطح ([[on the second floor]])."
    ],
    ex: [
      { en: "It takes around an hour by bus.", ar: "بتاخد حوالي ساعة بالأتوبيس." },
      { en: "How long does it take to get to Cairo?", ar: "الطريق للقاهرة بياخد وقت قد إيه؟" },
      { en: "I live in a small city in Sharqia.", ar: "أنا ساكن في مدينة صغيرة في الشرقية." }
    ],
    trap: "[[It take an hour]] و[[How long it takes?]] الاتنين غلط. الأول محتاج [[takes]]، والتاني محتاج [[does]] قبل الفاعل: [[How long does it take?]]"
  },
  pron: {
    intro: "الاستماع هنا فيه أرقام ومسافات. ركّز على الأرقام، وسيب باقي الجملة.",
    points: [
      { ar: "[[around]] بتتنطق سريعة وقصيرة: «رَوند»، ومش بتتقال بوضوح زي ما هي مكتوبة.", en: "around an hour", say: "It takes around an hour." },
      { ar: "الأرقام الكبيرة: [[eighty]] التركيز على أول المقطع، [[eighteen]] التركيز على الآخر. لو مش واضحة، اسأل: [[Was that eighty or eighteen?]]", en: "eighty / eighteen", say: "eighty, eighteen" },
      { ar: "[[about]] و[[around]] في الكلام معناهم واحد تقريبًا: «حوالي». لو سمعت أي واحدة منهم، الرقم تقديري مش دقيق.", en: "about an hour / around an hour", say: "about an hour, around an hour" }
    ]
  },
  wordsIntro: "كلمات التنقل والشغل من بعيد · دي هتستخدمها في أول سؤال عن شغلك.",
  vocab: [
    { en: "office", ar: "مكتب", use: "المكان اللي بتشتغل فيه: [[I'm at the office]].", trap: "مش معناها الشغل نفسه كجهة؛ للشركة [[company]].", wrong: "I go to my office company at eight.", right: "I go to the office at eight." },
    { en: "commute", ar: "رحلة الذهاب والعودة للشغل", use: "اسم وفعل: [[My commute is an hour]].", trap: "مش أي سفر؛ دي رحلة الشغل اليومية.", wrong: "My commute to Alexandria for the holiday was long.", right: "The trip to Alexandria was long. My commute is an hour." },
    { en: "remote work", ar: "شغل عن بُعد", use: "لما تشتغل من البيت أو من أي مكان: [[I do remote work on Sundays]].", trap: "مش معناها إنك مسافر؛ ممكن تشتغل ريموت وانت في بيتك.", wrong: "I work remote in another country every day.", right: "I work remotely from home on Sundays." },
    { en: "head office", ar: "المقر الرئيسي", use: "المكتب الأساسي للشركة، والفرع بيتقال [[branch]].", trap: "مش معناها مدير المكتب.", wrong: "My head office manager is in Cairo.", right: "Our head office is in Cairo." },
    { en: "site", ar: "موقع العمل / الموقع الهندسي", use: "مكان التنفيذ: [[I visit the site every Monday]].", trap: "مش الموقع الإلكتروني في السياق الهندسي؛ الموقع الإلكتروني [[website]].", wrong: "I check the site of our company on the internet.", right: "I visit the construction site every Monday." }
  ],
  chunksIntro: "جمل السكن والطريق:",
  chunks: [
    { en: "I live in ...", ar: "أنا ساكن في ...", use: "للمدينة أو المنطقة اللي ساكن فيها دلوقتي.", trap: "مش للمدينة اللي اتولدت فيها لو مش ساكن فيها.", wrong: "I live in from Belbeis.", right: "I live in Belbeis." },
    { en: "It's about ... from here.", ar: "على بعد حوالي ... من هنا", use: "لما تحدد مسافة: [[It's about eighty kilometers from here]].", trap: "[[about]] هنا للمسافة، مش للوقت؛ للوقت [[It takes about an hour]].", wrong: "It's about an hour from here by bus.", right: "It's about eighty kilometers from here. / It takes about an hour by bus." },
    { en: "It takes around an hour.", ar: "بتاخد حوالي ساعة", use: "لما تسأل أو تجاوب عن مدة الطريق.", trap: "مش بتقول [[The road takes]]؛ الفاعل [[It]].", wrong: "The road takes around an hour.", right: "It takes around an hour." },
    { en: "How long does it take?", ar: "بتاخد وقت قد إيه؟", use: "سؤال عن المدة، في الشغل أو في السفر.", trap: "مش سؤال عن المسافة؛ للمسافة [[How far is it?]]", wrong: "How long it takes?", right: "How long does it take?" },
    { en: "I work from home.", ar: "بشتغل من البيت", use: "لما تشتغل من البيت في يوم معين.", trap: "مش معناها إنك مش بتشتغل خالص.", wrong: "I work in home today.", right: "I work from home today." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 3 ---------- */
window.DAY_EXPLAIN[3] = {
  gram: {
    title: "التواريخ والساعات والأرقام",
    intro: "الأرقام هي أسرع حاجة تضيّعك في مكالمة إنجليزي. القاعدة بسيطة: التاريخ بيتقال برقم ترتيبي (third, fifth)، والساعة بتتقال رقمين ورا بعض (ten thirty).",
    rules: [
      "التاريخ: [[the third of March]] أو [[March the third]]. بنستخدم الرقم الترتيبي [[third]]، مش [[three]].",
      "الساعة: [[ten thirty]] = ١٠:٣٠. و[[half past ten]] نفس المعنى. [[a quarter past ten]] = ١٠:١٥، و[[a quarter to eleven]] = ١٠:٤٥.",
      "لو مش سامع: [[Can you repeat that, please?]] · طلب مؤدب بـ [[Can you]] + فعل مصدر.",
      "الأرقام المتشابهة: [[fifteen]] (١٥) التركيز على الآخر، [[fifty]] (٥٠) التركيز على الأول. وفي التليفون الصفر بيتقال [[oh]] زي [[oh one oh]]."
    ],
    ex: [
      { en: "The deadline is on the third of March.", ar: "آخر ميعاد التسليم يوم ٣ مارس." },
      { en: "The meeting starts at ten thirty.", ar: "الاجتماع يبدأ ١٠:٣٠." },
      { en: "Was that fifteen or fifty?", ar: "كانت ١٥ ولا ٥٠؟" }
    ],
    trap: "[[the three of March]] غلط؛ التاريخ محتاج ترتيبي: [[the third of March]]. و[[What?]] لوحدها بتبان قليلة الأدب في الشغل؛ استخدم [[Sorry, can you repeat that?]]"
  },
  pron: {
    intro: "نقطة الاستماع الأساسية: الأرقام. جرّب تسمع الرقم الأول بس وتكتبه، وبعدين الباقي.",
    points: [
      { ar: "-teen و -ty هما اللي بيلخبطوا الناس: [[thirteen]] فيها ضغط في الآخر، [[thirty]] ضغط في الأول.", en: "thirteen / thirty", say: "thirteen, thirty" },
      { ar: "في التليفون بنقول الرقم واحد واحد، والصفر [[oh]] مش [[zero]].", en: "oh one oh, two two three", say: "oh one oh, two two three, four five six seven" },
      { ar: "[[o'clock]] بتتقال بس مع الساعة الكاملة: [[at nine o'clock]]. مع الدقايق بنقول الرقمين: [[nine fifteen]].", en: "nine o'clock / nine fifteen", say: "nine o'clock, nine fifteen" }
    ]
  },
  wordsIntro: "كلمات الجدول والإجازات · بتتسأل في الانترفيو وفي الإيميلات.",
  vocab: [
    { en: "schedule", ar: "جدول المواعيد", use: "خطة الوقت: [[the project schedule]].", trap: "مش معناها الموعد الواحد؛ الموعد [[appointment]].", wrong: "I have a schedule with the doctor at five.", right: "I have an appointment with the doctor at five." },
    { en: "deadline", ar: "آخر موعد", use: "آخر لحظة مسموح فيها التسليم.", trap: "مش بداية الشغل ولا مدته.", wrong: "The deadline of the report was two weeks.", right: "The deadline for the report is Thursday." },
    { en: "shift", ar: "وردية عمل", use: "فترة شغل في مصنع أو موقع: [[the night shift]].", trap: "مش معناها تغيير أو تحويل؛ التحويل [[change]].", wrong: "I made a shift in the drawing.", right: "I work the night shift." },
    { en: "overtime", ar: "ساعات إضافية", use: "ساعات بعد الميعاد الرسمي: [[I did two hours of overtime]].", trap: "مش معناها إنك اتأخرت؛ التأخير [[being late]].", wrong: "I arrived overtime this morning.", right: "I did overtime last night." },
    { en: "annual leave", ar: "إجازة سنوية", use: "رصيد الإجازة في السنة: [[I have ten days of annual leave left]].", trap: "مش الإجازة المرضية [[sick leave]] ولا إجازة العيد.", wrong: "I took annual leave because I was ill.", right: "I took sick leave because I was ill." }
  ],
  chunksIntro: "جمل بتستخدمها في أي مكالمة فيها أرقام:",
  chunks: [
    { en: "Can you repeat that, please?", ar: "ممكن تعيد تاني لو سمحت؟", use: "لما تفوتك معلومة، بأدب.", trap: "مش ضعف؛ دي جملة محترمة جدًا في الشغل.", wrong: "Repeat that.", right: "Can you repeat that, please?" },
    { en: "Was that fifteen or fifty?", ar: "كانت ١٥ ولا ٥٠؟", use: "لتأكيد رقم مش واضح.", trap: "مش سؤال عن الوقت؛ ده عن الرقم نفسه.", wrong: "Fifteen or fifty which?", right: "Was that fifteen or fifty?" },
    { en: "My birthday is on ...", ar: "عيد ميلادي في ...", use: "التاريخ بالترتيبي: [[on the twenty-fifth of August]].", trap: "مش [[in]] مع اليوم؛ الصح [[on]].", wrong: "My birthday is in 25 August.", right: "My birthday is on the twenty-fifth of August." },
    { en: "The deadline is on ...", ar: "آخر ميعاد التسليم يوم ...", use: "لتثبيت موعد التسليم في إيميل أو اجتماع.", trap: "مش [[in]] مع اليوم.", wrong: "The deadline is in Thursday.", right: "The deadline is on Thursday." },
    { en: "Let me write that down.", ar: "خليني أكتبها", use: "لما حد يقول رقم أو عنوان وعايز تسجله.", trap: "مش معناها إنك مش فاهم؛ معناها بتسجل بدقة.", wrong: "Let me write down that.", right: "Let me write that down." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 4 ---------- */
window.DAY_EXPLAIN[4] = {
  gram: {
    title: "المضارع البسيط: شغلك الحالي",
    intro: "المضارع البسيط بيتكلم عن حاجة ثابتة أو متكررة: شغلك، وفريقك، واجتماعكم اليومي. مش عن حاجة بتحصل دلوقتي بالظبط (دي المضارع المستمر).",
    rules: [
      "مع [[he]] و[[she]] و[[it]] بنزود [[s]] على الفعل: [[She starts at nine]]. الأفعال المنتهية بـ ch, sh, ss, x بتاخد [[es]]: [[watches]].",
      "[[have]] بتبقى [[has]] مع he/she/it: [[This project has four phases]].",
      "السؤال بـ [[do]] أو [[does]]: [[What do you do?]] / [[Does she work here?]] · و[[does]] بترجع الفعل مصدر من غير s.",
      "النفي: [[I don't work on Fridays]] / [[She doesn't work on Fridays]]."
    ],
    table: { head: ["", "I / you / we / they", "he / she / it"], rows: [["+", "work", "works"], ["-", "don't work", "doesn't work"], ["?", "Do you work?", "Does she work?"]] },
    ex: [
      { en: "I work as a full-stack developer.", ar: "أنا بشتغل فول ستاك." },
      { en: "My team has six people.", ar: "فريقي فيه ستة أفراد." },
      { en: "What do you do?", ar: "بتشتغل إيه؟" }
    ],
    trap: "[[She have a meeting]] غلط؛ الصح [[She has a meeting]]. و[[What you do?]] ناقصة [[do]]: [[What do you do?]]"
  },
  pron: {
    intro: "الاستماع هنا تعريف بالشغل. امسك: الوظيفة، وحجم الفريق، ومواعيد الشغل.",
    points: [
      { ar: "[[What do you do?]] بتطلع سريعة جدًا: «واتشودو». متحاولش تفصل الكلمات.", en: "What do you do?", say: "What do you do?" },
      { ar: "[[s]] في آخر الفعل مع he/she/it صوت خفيف، ساعات مش بتسمعه: [[She works]] بتطلع «شي ووركس» بسرعة.", en: "She works. He starts.", say: "She works. He starts." },
      { ar: "[[I'm responsible for]] بتطلع كوحدة: «أيم رسبونسبل فور».", en: "I'm responsible for the front end.", say: "I'm responsible for the front end." }
    ]
  },
  wordsIntro: "مصطلحات الشغل التقني اللي هتتسأل عنها في أول انترفيو:",
  vocab: [
    { en: "full-stack", ar: "فول ستاك: فرونت وباك إند", use: "لحد بيشتغل في الاتجاهين: [[I'm a full-stack developer]].", trap: "مش معناها خبير في كل حاجة.", wrong: "I am full-stack of everything.", right: "I'm a full-stack developer." },
    { en: "frontend", ar: "الواجهة الأمامية", use: "الجزء اللي المستخدم بيشوفه ويلمسه.", trap: "مش الجزء اللي فيه الداتا بيز.", wrong: "The frontend stores the users in the database.", right: "The frontend shows the data to the user." },
    { en: "backend", ar: "الخلفية / السيرفر", use: "السيرفر والـ API وقاعدة البيانات.", trap: "مش معناها «آخر حاجة»؛ دي طبقة النظام.", wrong: "The backend is the last page of the app.", right: "The backend handles the API and the database." },
    { en: "API", ar: "واجهة برمجية بين الأنظمة", use: "طريقة نظامين بيتكلموا بيها: [[We call the payment API]].", trap: "مش واجهة مستخدم.", wrong: "The API is the screen the client clicks.", right: "The app calls the API to get the data." },
    { en: "database", ar: "قاعدة بيانات", use: "المكان اللي الداتا متخزنة فيه: [[a PostgreSQL database]].", trap: "مش ملف إكسل ولا جدول في الشيت.", wrong: "I saved the data in an Excel database file.", right: "The data is stored in a PostgreSQL database." }
  ],
  chunksIntro: "جمل التعريف بالشغل:",
  chunks: [
    { en: "I'm responsible for ...", ar: "أنا مسؤول عن ...", use: "لتحديد جزء شغلك: [[I'm responsible for the front end]].", trap: "مش معناها إني بعمل كل حاجة لوحدي.", wrong: "I'm responsible of the front end.", right: "I'm responsible for the front end." },
    { en: "My team has ...", ar: "فريقي فيه ...", use: "لعدد أو تكوين الفريق: [[My team has four developers]].", trap: "مش [[My team have]] في الشكل ده لو بتتكلم عن الفريق كوحدة.", wrong: "My team have four developers.", right: "My team has four developers." },
    { en: "We have a short meeting every morning.", ar: "عندنا اجتماع قصير كل صباح", use: "لروتين ثابت في الشغل.", trap: "مش اجتماع طويل؛ [[short]] مقصودة.", wrong: "We have a short meeting all mornings.", right: "We have a short meeting every morning." },
    { en: "I usually finish at ...", ar: "عادةً بخلص ...", use: "لساعة نهاية يومك المعتادة.", trap: "مش موعد مؤكد النهاردة؛ دي عادة.", wrong: "I finish usually at six.", right: "I usually finish at six." },
    { en: "I work as a ...", ar: "أنا بشتغل ...", use: "لتسمية وظيفتك بدقة.", trap: "مش [[like]] مع الوظيفة.", wrong: "I work like a developer.", right: "I work as a developer." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 5 ---------- */
window.DAY_EXPLAIN[5] = {
  gram: {
    title: "الروتين اليومي وظروف التكرار",
    intro: "الروتين هو أسهل حاجة تتحكي بالمضارع البسيط. المهارة الحقيقية هنا في مكان ظرف التكرار (usually, always) جوه الجملة.",
    rules: [
      "ظرف التكرار بييجي قبل الفعل الأساسي: [[I usually start at nine]]. وبييجي بعد [[be]]: [[I am usually at work by nine]].",
      "[[before]] و[[after]] بياخدوا اسم بعدهما على طول: [[before breakfast]], [[after lunch]]. لو بعدهم جملة كاملة، تبقى جملة تانية بفعلها.",
      "[[go]] بتبقى [[goes]] مع he/she/it: [[He goes to bed late]]. و[[do]] بتبقى [[does]].",
      "[[On a normal day]] في أول الجملة معناها «في اليوم العادي» · تعبير جاهز للحكي عن الروتين."
    ],
    ex: [
      { en: "On a normal day, I start work at nine.", ar: "في اليوم العادي، ببدأ شغل الساعة تسعة." },
      { en: "I check email before breakfast.", ar: "براجع الإيميل قبل الفطار." },
      { en: "He goes to bed late.", ar: "هو بينام متأخر." }
    ],
    trap: "[[I finish usually at six]] ترتيب غريب؛ الأطبيعي [[I usually finish at six]]. و[[He go to bed late]] محتاجة [[goes]]."
  },
  pron: {
    intro: "الاستماع عن روتين يومي، فالأرقام والأفعال بتتكرر. حاول تمسك ترتيب اليوم.",
    points: [
      { ar: "[[usually]] بتتنطق «يوجوالي» بضغط على أول المقطع، وسريعة جدًا في الكلام.", en: "I usually start at nine.", say: "I usually start at nine." },
      { ar: "[[before]] و[[after]] في وسط الجملة بيتاكلوا: [[before breakfast]] بتطلع «بيفور بريكفاست» كلمة واحدة.", en: "before breakfast / after lunch", say: "before breakfast, after lunch" },
      { ar: "[[goes]] فيها صوت /z/ في الآخر، مش /s/: «جوز».", en: "He goes to bed late.", say: "He goes to bed late." }
    ]
  },
  wordsIntro: "مصطلحات الشغل اليومي في فريق سوفتوير:",
  vocab: [
    { en: "stand-up meeting", ar: "اجتماع يومي قصير", use: "اجتماع ١٥ دقيقة كل صبح: [[our stand-up is at nine]].", trap: "مش اجتماع طويل للتخطيط.", wrong: "We had a two-hour stand-up meeting.", right: "We had a 15-minute stand-up meeting." },
    { en: "sprint", ar: "دورة عمل قصيرة", use: "فترة شغل محددة (أسبوعين عادة) في أجيال الشغل.", trap: "مش معناها الجري.", wrong: "I run a sprint every morning at the gym.", right: "The sprint ends on Thursday." },
    { en: "task", ar: "مهمة", use: "قطعة شغل واحدة محددة: [[I have three tasks today]].", trap: "مش المشروع كله.", wrong: "The task will take three months.", right: "The project will take three months." },
    { en: "bug", ar: "خطأ برمجي", use: "خلل في البرنامج: [[I fixed a bug in the login page]].", trap: "مش أي مشكلة في الشغل؛ دي مشكلة في الكود.", wrong: "There is a bug in the meeting time.", right: "There is a bug in the login page." },
    { en: "code review", ar: "مراجعة الكود", use: "حد بيراجع كودك قبل الدمج: [[I have a code review at two]].", trap: "مش اختبار المستخدم.", wrong: "The client did a code review of the design.", right: "My colleague did a code review of my pull request." }
  ],
  chunksIntro: "جمل الروتين:",
  chunks: [
    { en: "On a normal day ...", ar: "في اليوم العادي ...", use: "بداية حكيك عن يومك.", trap: "مش [[In a normal day]].", wrong: "In a normal day, I start at nine.", right: "On a normal day, I start at nine." },
    { en: "I take a break at ...", ar: "باخد بريك ...", use: "لوقت الراحة في وسط الشغل.", trap: "مش معناها إني خلصت الشغل.", wrong: "I take a break at the end of the day.", right: "I take a break at one o'clock." },
    { en: "I usually ...", ar: "أنا عادةً ...", use: "لعاداتك المتكررة.", trap: "مش للحاجة اللي بتحصل النهاردة بس.", wrong: "I usually am late today.", right: "I am late today. I'm usually on time." },
    { en: "around midnight", ar: "حوالي نص الليل", use: "لوقت متأخر تقريبي.", trap: "مش [[at midnight]] بالظبط؛ [[around]] يعني تقديري.", wrong: "I sleep in midnight around.", right: "I go to bed around midnight." },
    { en: "before / after", ar: "قبل / بعد", use: "لترتيب حاجتين: [[before the meeting]], [[after lunch]].", trap: "[[after of]] مش موجودة.", wrong: "I check email after of breakfast.", right: "I check email after breakfast." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 6 ---------- */
window.DAY_EXPLAIN[6] = {
  gram: {
    title: "المواعيد: [[at]] + الساعة، وتغيير الموعد بأدب",
    intro: "الموعد فيه حاجتين: حرف الجر الصح، والطريقة المؤدبة اللي ترفض بيها أو تأجل بيها. الرفض المباشر مش غلط لغويًا، بس بيقفل الكلام في الشغل.",
    rules: [
      "الساعة بناخد [[at]]: [[at two]], [[at 2 PM]]. اليوم بناخد [[on]]: [[on Sunday]]. الشهر [[in]]: [[in May]].",
      "[[postpone]] معناها «يأجل»، وبتاخد الاسم بعدها: [[postpone the meeting to Sunday]] · لاحظ [[to]] مع الموعد الجديد.",
      "الرفض المؤدب: [[I can't make it at two]] أو [[I'm sorry, I can't make it]]. [[can't make it]] تعبير جاهز معناه «مش هقدر أجي/أحضر».",
      "الموافقة: [[That works for me]] · جملة شغل طبيعية جدًا."
    ],
    ex: [
      { en: "The meeting is at 2 PM on Sunday.", ar: "الاجتماع الساعة ٢ يوم الأحد." },
      { en: "Can we postpone it to Monday?", ar: "ممكن نأجلها للاتنين؟" },
      { en: "I'm sorry, I can't make it at two. Does three work?", ar: "معلش، مش هقدر أجي الساعة ٢. ينفع ٣؟" }
    ],
    trap: "[[I can't at two]] ناقصة الفعل [[make it]]. و[[The meeting is in 2 PM]] غلط؛ الساعة بتاخد [[at]]."
  },
  pron: {
    intro: "مكالمة مواعيد: اسمع الساعة واليوم بس في أول مرة.",
    points: [
      { ar: "[[I can't make it]] بتطلع سريعة: «أي كانتميكيت». الـ [[t]] بتختفي في الوسط.", en: "I can't make it at two.", say: "I can't make it at two." },
      { ar: "[[2 PM]] بتتقال [[two p m]] أو [[two in the afternoon]]، مش [[two afternoon]].", en: "two PM / two in the afternoon", say: "two PM, two in the afternoon" }
    ]
  },
  wordsIntro: "كلمات الاجتماعات:",
  vocab: [
    { en: "agenda", ar: "جدول أعمال الاجتماع", use: "النقط اللي هتتناقش: [[the agenda has four items]].", trap: "مش معناها الخطة الشخصية.", wrong: "My agenda today is to finish the report.", right: "The meeting agenda has four items." },
    { en: "attend", ar: "يحضر", use: "فعل رسمي للحضور: [[I will attend the call]].", trap: "مش [[attend to]] بمعنى يعتني بـ.", wrong: "I attended to the meeting.", right: "I attended the meeting." },
    { en: "postpone", ar: "يأجل", use: "نقل الموعد لوقت بعد كده: [[postpone it to Sunday]].", trap: "مش إلغاء؛ الإلغاء [[cancel]].", wrong: "We postponed the meeting for ever.", right: "We postponed the meeting to Sunday." },
    { en: "on time", ar: "في الميعاد", use: "وصلت في الوقت المحدد: [[The call started on time]].", trap: "مش [[in time]] (قبل الموعد بفترة كافية).", wrong: "I arrived in time exactly at nine.", right: "I arrived on time at nine." },
    { en: "reschedule", ar: "يعيد تحديد الموعد", use: "تغيير الموعد لوقت تاني: [[Can we reschedule?]]", trap: "مش معناها إلغاء.", wrong: "We rescheduled the meeting and cancelled it.", right: "We rescheduled the meeting to Thursday." }
  ],
  chunksIntro: "جمل المواعيد:",
  chunks: [
    { en: "Can we move it to ...?", ar: "ممكن نأجلها لـ ...؟", use: "لتغيير موعد بأدب.", trap: "مش أمر؛ دي طلب.", wrong: "We move it to Sunday.", right: "Can we move it to Sunday?" },
    { en: "That works for me.", ar: "ده ينفع معايا", use: "للموافقة على موعد مقترح.", trap: "مش معناها إن الشغل هيشتغل.", wrong: "That works for me the meeting.", right: "Tuesday at ten works for me." },
    { en: "I'm sorry, I can't make it.", ar: "معلش، مش هقدر أجي", use: "للرفض المؤدب.", trap: "مش [[I can't come]] لو بتتكلم رسمي؛ الاتنين مفهومين بس دي ألطف.", wrong: "I can't come in the meeting.", right: "I'm sorry, I can't make it to the meeting." },
    { en: "I'll send it before the call.", ar: "هبعتها قبل المكالمة", use: "لوعد بوقت محدد.", trap: "مش [[until the call]]؛ [[until]] معناها لحد المكالمة.", wrong: "I'll send it until the call.", right: "I'll send it before the call." },
    { en: "Does that still work for you?", ar: "لسه ده مناسب ليك؟", use: "لتأكيد موعد بعد تغيير.", trap: "مش سؤال عن الشغل؛ ده عن الموعد.", wrong: "Does that still works for you?", right: "Does that still work for you?" }
  ],
  video: { status: "coming" }
};

/* ---------- Day 7 ---------- */
window.DAY_EXPLAIN[7] = {
  gram: {
    title: "[[can]] و[[can't]] · مهاراتك",
    intro: "[[can]] فعل مساعد، وده معناه إنه مش بياخد [[do]] ولا [[s]] ولا [[to]]. أغلب أخطاء المبتدئين هنا شكلها كده: [[I don't can]] أو [[She cans]].",
    rules: [
      "[[can]] + فعل مصدر من غير [[to]]: [[I can use Revit]] · مش [[I can to use]].",
      "مفيش [[do]] مع [[can]]: النفي [[I can't]] أو [[I cannot]]، والسؤال [[Can you ...?]]",
      "[[can]] مش بتاخد [[s]] مع he/she/it: [[She can speak three languages]].",
      "[[yet]] مع [[can't]] معناها «لسه»: [[I can't use Revit yet]] = لسه مش بعرف أستخدمه، بس بتعلمه."
    ],
    ex: [
      { en: "I can write Angular, and I'm learning Directus.", ar: "أعرف أكتب أنجولار، وبتعلم دايركتس." },
      { en: "I can't use Revit yet, but I'm taking a course.", ar: "لسه مش بعرف أستخدم ريفيت، بس باخد كورس." },
      { en: "Can you work on Sundays?", ar: "تقدر تشتغل أيام الحد؟" }
    ],
    trap: "[[I don't can use it]] و[[She cans speak]] غلط. الصح: [[I can't use it]] و[[She can speak]]."
  },
  pron: {
    intro: "نقطة الاستماع: كلمة [[can]] نفسها بتضعف في الكلام السريع.",
    points: [
      { ar: "[[can]] في وسط الجملة بتتنطق /kən/ خفيفة جدًا، و[[can't]] هي الواضحة. عشان كده اللي بيسمع بسرعة بيلخبط بينهم.", en: "I can do it. / I can't do it.", say: "I can do it. I can't do it." },
      { ar: "[[I'm good at]] بتطلع كوحدة: «أيم جود آت».", en: "I'm good at Angular.", say: "I'm good at Angular." }
    ]
  },
  wordsIntro: "كلمات المهارات والخبرة · بتتسأل في كل انترفيو:",
  vocab: [
    { en: "skill", ar: "مهارة", use: "قدرة اتعلمتها: [[communication skills]].", trap: "مش الشهادة؛ الشهادة [[certificate]].", wrong: "I have a skill certificate of Angular.", right: "Angular is one of my skills. I also have a certificate." },
    { en: "experience", ar: "خبرة", use: "شغل حقيقي عملته: [[two years of experience]].", trap: "بتاخد [[in]] أو [[of]]، مش [[for]].", wrong: "I have experience for Angular.", right: "I have experience in Angular." },
    { en: "familiar with", ar: "على معرفة بـ", use: "لما تعرف حاجة بشكل عام مش متعمق: [[I'm familiar with Docker]].", trap: "مش معناها متقن؛ المتقن [[proficient]].", wrong: "I'm familiar in Docker.", right: "I'm familiar with Docker." },
    { en: "proficient", ar: "متقن", use: "مستوى عالي في مهارة: [[proficient in TypeScript]].", trap: "أقوى من [[familiar]]، وأضعف من [[expert]] في العادة.", wrong: "I'm proficient with speaking English perfect.", right: "I'm proficient in TypeScript." },
    { en: "willing to learn", ar: "مستعد أتعلم", use: "في الانترفيو لما المهارة ناقصة: [[I'm willing to learn Revit]].", trap: "مش ضعف؛ دي إشارة إيجابية لو قلت جنبها خطة.", wrong: "I am willing for learn.", right: "I'm willing to learn Revit." }
  ],
  chunksIntro: "جمل المهارات:",
  chunks: [
    { en: "I'm good at ...", ar: "أنا شاطر في ...", use: "لأقوى مهاراتك: [[I'm good at debugging]].", trap: "بتاخد [[at]] + اسم أو فعل بـ ing، مش مصدر.", wrong: "I'm good at debug.", right: "I'm good at debugging." },
    { en: "I'm learning ...", ar: "بتعلم ...", use: "لمهارة في النص: [[I'm learning Directus]].", trap: "مش [[I learn]] للوقت الحالي؛ [[I'm learning]] هي الأطبيعي.", wrong: "I learn Directus these days.", right: "I'm learning Directus these days." },
    { en: "I have experience in ...", ar: "عندي خبرة في ...", use: "لخبرة حقيقية بمدة: [[three years of experience in Angular]].", trap: "مش [[experience for]].", wrong: "I have experience for front-end work.", right: "I have experience in front-end work." },
    { en: "not yet", ar: "لسه (مش بعد)", use: "لحاجة لسه متعلمة: [[I can't use Revit yet]].", trap: "مش معناها «مش هتعلمها»؛ دي «لسه».", wrong: "I can't use Revit still.", right: "I can't use Revit yet." },
    { en: "I can ... / I can't ...", ar: "أقدر ... / مش أقدر ...", use: "للقدرة أو عدمها في الحاضر.", trap: "مفيش [[to]] بعد [[can]].", wrong: "I can to write Angular.", right: "I can write Angular." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 8 ---------- */
window.DAY_EXPLAIN[8] = {
  gram: {
    title: "الماضي البسيط: شغلك اللي فات",
    intro: "الماضي البسيط للشغل اللي خلص في وقت معروف: [[last year]], [[before this job]]. الشكل واحد مع كل الضمائر، والفعل الشاذ بيتحفظ زي ما هو.",
    rules: [
      "الأفعال المنتظمة بتاخد [[-ed]]: [[work → worked]]. لو الفعل آخره e بنزود [[d]] بس: [[move → moved]].",
      "الأفعال الشاذة بتتغير: [[build → built]], [[take → took]], [[have → had]]. مش [[builded]] ولا [[taked]].",
      "[[be]] بتبقى [[was]] (I/he/she/it) أو [[were]] (you/we/they): [[The team was small]]. مفيش [[did]] مع [[was/were]] في النفي: [[It wasn't ready]].",
      "لما تتكلم عن وضع حالي، ارجع للمضارع: [[My notice period is one week]] · ده وضع دلوقتي، مش ماضي."
    ],
    table: { head: ["Base", "Past", "Example"], rows: [["work", "worked", "I worked there for two years."], ["build", "built", "I built three systems."], ["be", "was / were", "The team was small."]] },
    ex: [
      { en: "I built three systems last year.", ar: "بنيت تلات أنظمة السنة اللي فاتت." },
      { en: "Before this job, I worked in a small company.", ar: "قبل الشغل ده، اشتغلت في شركة صغيرة." },
      { en: "My notice period is one week.", ar: "مدة الإخطار عندي أسبوع." }
    ],
    trap: "[[I builded]] و[[I taked]] غلط. و[[The team were small]] في السياق الأمريكي مقبول، بس [[was]] هي الأوضح هنا لأن [[team]] مفرد."
  },
  pron: {
    intro: "الاستماع عن شغل قديم. امسك: اسم الشركة، ومدة الشغل، وسبب المشي.",
    points: [
      { ar: "[[-ed]] بتتنطق تلات طرق: /t/ زي [[worked]], /d/ زي [[planned]], /ɪd/ زي [[started]]. متتوقعش نفس الصوت كل مرة.", en: "worked, planned, started", say: "worked, planned, started" },
      { ar: "[[I was responsible for]] بتطلع كوحدة: «أي ووز رسبونسبل فور».", en: "I was responsible for the drawings.", say: "I was responsible for the drawings." }
    ]
  },
  wordsIntro: "كلمات بداية ونهاية الشغل:",
  vocab: [
    { en: "joined", ar: "انضممت", use: "لبداية الشغل: [[I joined the company in 2024]].", trap: "مش معناها «اتجوزت» ولا «دخلت جروب» بس؛ في الشغل دي البداية.", wrong: "I joined in the company last year.", right: "I joined the company last year." },
    { en: "resigned", ar: "استقلت", use: "لما انت اللي مشيت: [[I resigned in March]].", trap: "مش معناها إنهم فصلوك؛ ده [[I was let go]].", wrong: "They resigned me.", right: "I resigned in March." },
    { en: "notice period", ar: "مدة الإخطار قبل ترك العمل", use: "المدة اللي لازم تشتغلها بعد ما تقدم استقالتك.", trap: "مش فترة التجربة [[probation]].", wrong: "My notice period is one month before I start.", right: "My notice period is one month." },
    { en: "handover", ar: "تسليم الشغل", use: "تسليم ملفاتك ومسؤولياتك لحد: [[I finished the handover]].", trap: "مش معناها الاستقالة.", wrong: "I resigned the handover.", right: "I finished the handover to my colleague." },
    { en: "team lead", ar: "قائد الفريق", use: "المسؤول المباشر عن الفريق.", trap: "مش مدير الشركة ولا [[manager]] بالضرورة.", wrong: "My team lead is the company owner.", right: "My team lead reviews my code." }
  ],
  chunksIntro: "جمل الشغل القديم:",
  chunks: [
    { en: "Before this job, I worked ...", ar: "قبل الشغل ده، اشتغلت ...", use: "للترتيب الزمني في الانترفيو.", trap: "لاحظ الماضي في الجزئين.", wrong: "Before this job, I work in a factory.", right: "Before this job, I worked in a factory." },
    { en: "I started as a ...", ar: "بدأت كـ ...", use: "لأول وظيفة: [[I started as a junior developer]].", trap: "مش [[like a]].", wrong: "I started like a junior developer.", right: "I started as a junior developer." },
    { en: "I was responsible for ...", ar: "كنت مسؤول عن ...", use: "لمسؤولياتك في الوظيفة القديمة.", trap: "[[for]] مش [[of]].", wrong: "I was responsible of the site.", right: "I was responsible for the site." },
    { en: "It was hard, but I learned a lot.", ar: "كان صعب، بس اتعلمت كتير", use: "لتلخيص تجربة صعبة بشكل إيجابي.", trap: "مش شكوى؛ دي إشارة تعلّم.", wrong: "It was hard, but I learn a lot.", right: "It was hard, but I learned a lot." },
    { en: "I left because ...", ar: "سِبت الشغل عشان ...", use: "لتفسير سبب المشي من غير كلام سلبي.", trap: "مش [[I leaved]].", wrong: "I leaved because the salary was low.", right: "I left because I wanted to work on bigger projects." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 9 ---------- */
window.DAY_EXPLAIN[9] = {
  gram: {
    title: "التعليم: [[graduated]] و[[degree in]]",
    intro: "الحكاية عن الجامعة كلها ماضي بسيط، لأنها خلصت في وقت معروف. الغلطة الشهيرة هنا: [[taked]] بدل [[took]].",
    rules: [
      "[[graduate]] فعل عادي: [[I graduated in 2025]] · مفيش [[from]] لو مش هتذكر الجامعة، و[[from]] لما تذكرها: [[I graduated from Zagazig University]].",
      "التخصص بـ [[in]]: [[a degree in computer engineering]]، [[a course in BIM]].",
      "[[take a course]] في الماضي [[took a course]]، مش [[taked]].",
      "[[My graduation project was ...]] · [[project]] هنا مفرد فبياخد [[was]]."
    ],
    ex: [
      { en: "I graduated from Zagazig University in 2025.", ar: "اتخرجت من جامعة الزقازيق سنة ٢٠٢٥." },
      { en: "I took a BIM course last year.", ar: "خدت كورس BIM السنة اللي فاتت." },
      { en: "My degree is in computer engineering.", ar: "شهادتي في هندسة الحاسبات." }
    ],
    trap: "[[I taked a course]] غلط؛ الصح [[I took a course]]. و[[a degree on engineering]] غلط؛ الصح [[in]]."
  },
  pron: {
    intro: "الاستماع عن تعليم حد. امسك: الجامعة، وسنة التخرج، والتخصص.",
    points: [
      { ar: "[[graduated]] بتتنطق /ɪd/ في الآخر: «جرادجويتد» بتلات مقاطع في النهاية. متاكلش الـ ed.", en: "I graduated in 2025.", say: "I graduated in 2025." },
      { ar: "أسماء الجامعات بتتقال كلمة واحدة تقريبًا: [[Zagazig University]] بتطلع «زاجازيج يونيفيرسيتي» سريعة.", en: "Zagazig University", say: "Zagazig University" }
    ]
  },
  wordsIntro: "كلمات التعليم والشهادات:",
  vocab: [
    { en: "degree", ar: "شهادة جامعية", use: "الشهادة نفسها: [[a bachelor's degree]].", trap: "مش الدرجة العلمية في الامتحان (دي [[grade]] أو [[mark]]).", wrong: "My degree in the exam was 85.", right: "My grade in the exam was 85. My degree is in computer engineering." },
    { en: "graduated", ar: "تخرّج", use: "فعل: [[I graduated in 2025]].", trap: "مش اسم للشخص؛ الخريج [[graduate]] (اسم) بس الفعل هو اللي بيستخدم أكتر.", wrong: "I am graduated from Zagazig.", right: "I graduated from Zagazig." },
    { en: "major", ar: "التخصص", use: "أكتر في السياق الأمريكي: [[My major was computer engineering]].", trap: "مش معناها «مهم» هنا؛ [[major]] صفة معناها رئيسي في سياق تاني.", wrong: "My major is computer engineering subject.", right: "My major was computer engineering." },
    { en: "training", ar: "تدريب", use: "فترة تعلم عملي: [[I did a three-month training]].", trap: "مش [[practising]] ولا التدريب الرياضي.", wrong: "I made a training in a company.", right: "I did a three-month training at a company." },
    { en: "certificate", ar: "شهادة إتمام", use: "ورقة تثبت إنك خلصت كورس: [[a BIM certificate]].", trap: "مش شهادة الجامعة [[degree]].", wrong: "I have a certificate of computer engineering from the university.", right: "I have a degree in computer engineering and a BIM certificate." }
  ],
  chunksIntro: "جمل التعليم:",
  chunks: [
    { en: "I studied ... at ...", ar: "درست ... في ...", use: "للجامعة والتخصص: [[I studied computer engineering at Zagazig]].", trap: "مش [[in]] قبل الجامعة في الجملة دي.", wrong: "I studied computer engineering in Zagazig University.", right: "I studied computer engineering at Zagazig University." },
    { en: "I graduated in ...", ar: "اتخرجت في ...", use: "لسنة التخرج.", trap: "مش [[I graduated at 2025]].", wrong: "I graduated at 2025.", right: "I graduated in 2025." },
    { en: "My graduation project was ...", ar: "مشروع التخرج بتاعي كان ...", use: "لشرح مشروع عملي عملته.", trap: "المفرد بياخد [[was]].", wrong: "My graduation project were a mobile app.", right: "My graduation project was a mobile app." },
    { en: "I also took courses in ...", ar: "خدت كمان كورسات في ...", use: "لإضافة تعلم خارج الجامعة.", trap: "[[took]] مش [[taked]].", wrong: "I taked courses in BIM.", right: "I took courses in BIM." },
    { en: "That gave me a good base in ...", ar: "ده أداني أساس كويس في ...", use: "لربط التعلم بالشغل: [[That gave me a good base in programming]].", trap: "مش [[gave to me]].", wrong: "That gave to me a good base in programming.", right: "That gave me a good base in programming." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 10 ---------- */
window.DAY_EXPLAIN[10] = {
  gram: {
    title: "[[We use Docker for deployment]] · تتكلم عن الـ stack",
    intro: "لما تشرح الـ stack، الصيغة اللي بتتكرر: [[We use X for Y]] · الأداة، وبعدها الغرض. وحرف الجر هنا [[for]]، لأن اللي بعده وظيفة مش فعل.",
    rules: [
      "[[use]] + أداة + [[for]] + اسم/فعل بـ ing: [[We use Docker for deployment]]. مش [[for deploy]] في الكلام المهني الأنيق.",
      "لو هتذكر الفعل صريح: [[We use Docker to deploy the app]] · [[to]] + مصدر.",
      "[[runs on]] بمعنى «بيشتغل على»: [[The app runs on a Linux server]] · [[The app]] مفرد، فالفعل بياخد [[s]].",
      "[[built with]] للتقنية اللي اتبنى بيها: [[The front end is built with Angular]]."
    ],
    ex: [
      { en: "We use Docker for deployment.", ar: "بنستخدم دوكر للنشر." },
      { en: "The app runs on a Linux server.", ar: "التطبيق بيشتغل على سيرفر لينكس." },
      { en: "The front end is built with Angular and TypeScript.", ar: "الواجهة مبنية بأنجولار وتايبسكريبت." }
    ],
    trap: "[[The app run on Linux]] ناقصة s. و[[We use Docker to deployment]] غلط؛ يا [[for deployment]] يا [[to deploy]]."
  },
  pron: {
    intro: "شرح تقني بيتقال بسرعة. ركّز على أسماء التقنيات، لأنها الأهم في الجملة.",
    points: [
      { ar: "أسماء التقنيات بتتقال كلمة واحدة وبضغط واحد: [[Angular]], [[Docker]], [[PostgreSQL]] · متحاولش تنطقها حرف حرف.", en: "Angular, Docker, PostgreSQL", say: "Angular, Docker, PostgreSQL" },
      { ar: "[[is built with]] بتطلع سريعة: «إز بيلت ويذ».", en: "It's built with Angular.", say: "It's built with Angular." }
    ]
  },
  wordsIntro: "كلمات الـ stack والنشر:",
  vocab: [
    { en: "deploy", ar: "ينشر التطبيق", use: "نقل الكود للسيرفر: [[We deploy every Thursday]].", trap: "مش معناها كتابة الكود؛ دي النشر بس.", wrong: "I deploy the code in my laptop.", right: "I deploy the app to the server every Thursday." },
    { en: "repository", ar: "مستودع الكود", use: "مكان الكود على GitHub: [[a private repository]].", trap: "مش معناها مجلد على جهازك.", wrong: "I saved the repository in my desktop folder.", right: "The code is in a private repository on GitHub." },
    { en: "endpoint", ar: "نقطة نهاية في الـ API", use: "مسار معين في الـ API: [[the login endpoint]].", trap: "مش الصفحة اللي المستخدم بيشوفها.", wrong: "The endpoint is the login page design.", right: "The login endpoint returns a token." },
    { en: "authentication", ar: "التحقق من هوية المستخدم", use: "تأكيد إن المستخدم هو هو: [[JWT authentication]].", trap: "مش الصلاحيات [[authorization]]؛ دي «إيه المسموح له».", wrong: "Authentication decides what the user can access.", right: "Authentication checks who the user is; authorization decides what they can do." },
    { en: "staging", ar: "بيئة اختبار قبل الإنتاج", use: "نسخة من النظام للتجربة: [[We test on staging first]].", trap: "مش الإنتاج [[production]].", wrong: "We test directly on production, then move to staging.", right: "We test on staging, then deploy to production." }
  ],
  chunksIntro: "جمل شرح الـ stack:",
  chunks: [
    { en: "We use ... for ...", ar: "بنستخدم ... في ...", use: "لتفسير الغرض من أداة.", trap: "مش [[for to]].", wrong: "We use Docker for to deploy.", right: "We use Docker for deployment." },
    { en: "The front end is built with ...", ar: "الواجهة مبنية بـ ...", use: "لتسمية تقنية الواجهة.", trap: "[[built]] مش [[builded]].", wrong: "The front end is builded with Angular.", right: "The front end is built with Angular." },
    { en: "It runs on ...", ar: "بيشتغل على ...", use: "للسيرفر أو نظام التشغيل.", trap: "مش [[It run]].", wrong: "It run on a Linux server.", right: "It runs on a Linux server." },
    { en: "I'm comfortable with ...", ar: "أنا مرتاح في استخدام ...", use: "لمهارة بتشتغل بيها بثقة: [[I'm comfortable with TypeScript]].", trap: "مش معناها خبير، بس أقوى من «على معرفة».", wrong: "I'm comfortable in TypeScript.", right: "I'm comfortable with TypeScript." },
    { en: "We deploy to ...", ar: "بنعمل deploy على ...", use: "لتسمية البيئة أو السيرفر.", trap: "مش [[We deploy on production]] في السياق ده.", wrong: "We deploy on production every week.", right: "We deploy to production every week." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 11 ---------- */
window.DAY_EXPLAIN[11] = {
  gram: {
    title: "السؤال: [[do]] و[[does]] و[[who]]",
    intro: "السؤال في الإنجليزي بيدور على الفعل المساعد. لو مفيش [[be]] أو [[can]]، بتضيف [[do]] أو [[does]]. الاستثناء المهم: لما [[who]] أو [[what]] تكون هي الفاعل، مفيش [[do]].",
    rules: [
      "سؤال عادي: [[When do we need this finished?]] · [[do]] + فاعل + فعل مصدر.",
      "مع he/she/it: [[When does he start?]] · و[[does]] بترجع الفعل مصدر.",
      "[[Who is responsible for testing?]] · هنا [[who]] هي الفاعل، فبنستخدم [[is]] على طول من غير [[does]]. لو [[who]] مفعول: [[Who do you report to?]]",
      "[[What happens if ...?]] · [[what]] فاعل، فالفعل بياخد [[s]] عادي: [[happens]]."
    ],
    ex: [
      { en: "Who is responsible for testing?", ar: "مين المسؤول عن الاختبار؟" },
      { en: "When do we need this finished?", ar: "لازم ده يخلص امتى؟" },
      { en: "What happens if the client rejects the drawing?", ar: "بيحصل إيه لو العميل رفض الرسمة؟" }
    ],
    trap: "[[Who is he responsible?]] ناقصة [[for]]. و[[When we need it?]] ناقصة [[do]]: [[When do we need it?]]"
  },
  pron: {
    intro: "الأسئلة في المكالمات بتتقال بسرعة، والنغمة بترتفع في الآخر. امسك الكلمة الأولى.",
    points: [
      { ar: "الأسئلة اللي بتفتح بـ [[what]] أو [[when]] بتاخد نغمة هابطة في الآخر، مش صاعدة زي العربي.", en: "When do we need this finished?", say: "When do we need this finished?" },
      { ar: "[[responsible for]] بتطلع كوحدة: «رسبونسبل فور».", en: "Who is responsible for testing?", say: "Who is responsible for testing?" }
    ]
  },
  wordsIntro: "كلمات المتطلبات والاجتماعات:",
  vocab: [
    { en: "requirement", ar: "متطلب", use: "حاجة مطلوبة من النظام: [[the client's requirements]].", trap: "مش الرغبة الشخصية.", wrong: "My requirement is to finish early today.", right: "The client's requirements are clear." },
    { en: "clarify", ar: "يوضح", use: "تخلي الحاجة واضحة: [[Can you clarify the scope?]]", trap: "مش [[clear]] فعل عادي في السياق ده.", wrong: "Can you clear this point?", right: "Can you clarify this point?" },
    { en: "assumption", ar: "افتراض", use: "حاجة افترضتها ولسه متأكدش: [[My assumption was wrong]].", trap: "مش حقيقة مؤكدة.", wrong: "This is a fact, not an assumption, but I did not check it.", right: "This is my assumption; I will confirm it today." },
    { en: "scope", ar: "نطاق العمل", use: "حدود الشغل المتفق عليه: [[that is outside the scope]].", trap: "مش معناها الحجم؛ دي الحدود.", wrong: "The scope of the file is 2 MB.", right: "That feature is outside the scope of this phase." },
    { en: "approval", ar: "موافقة", use: "الموافقة الرسمية: [[we are waiting for approval]].", trap: "مش الموافقة الشخصية العادية.", wrong: "I took the approval from my friend.", right: "We are waiting for the client's approval." }
  ],
  chunksIntro: "جمل الأسئلة في الشغل:",
  chunks: [
    { en: "Sorry, I have a question.", ar: "معلش، عندي سؤال", use: "لمقاطعة مؤدبة في اجتماع.", trap: "مش [[I have question]]؛ محتاجة [[a]].", wrong: "Sorry, I have question.", right: "Sorry, I have a question." },
    { en: "Who is responsible for ...?", ar: "مين المسؤول عن ...؟", use: "لتحديد صاحب الشغل.", trap: "[[for]] مش [[of]].", wrong: "Who is responsible of testing?", right: "Who is responsible for testing?" },
    { en: "What happens if ...?", ar: "بيحصل إيه لو ...؟", use: "لسؤال عن سيناريو.", trap: "الفعل بعد [[if]] مضارع بسيط، مش [[will]].", wrong: "What happens if it will fail?", right: "What happens if it fails?" },
    { en: "Just to be clear, ...", ar: "عشان أكون فاهم صح ...", use: "لتأكيد فهمك قبل ما تكمل.", trap: "مش اعتراض؛ دي مراجعة فهم.", wrong: "Just to be clear, you said wrong.", right: "Just to be clear, the deadline is Thursday, not Sunday?" },
    { en: "When do we need this finished?", ar: "لازم ده يخلص امتى؟", use: "سؤال عن الموعد النهائي.", trap: "مش [[When we need]].", wrong: "When we need this finished?", right: "When do we need this finished?" }
  ],
  video: { status: "coming" }
};

/* ---------- Day 12 ---------- */
window.DAY_EXPLAIN[12] = {
  gram: {
    title: "على التليفون: [[Could you ...?]]",
    intro: "التليفون بيخلي الكلام صعب حتى لو لغتك كويسة. الأدوات اللي تنقذك حاجتين: طلب مؤدب بـ [[Could you]]، وجملة تقول بيها إنك ما سمعتش من غير ما تبان قليل الأدب.",
    rules: [
      "الطلب المؤدب: [[Could you repeat that, please?]] · [[Could you]] + فعل مصدر. ألطف من [[Can you]]، وألطف بكتير من الأمر [[Repeat]].",
      "[[The line is not very good]] · [[line]] مفرد فبياخد [[is]]، ومفيش [[not very]] قبل الاسم؛ دي للصفة.",
      "لو ما سمعتش: [[Sorry, I didn't catch that]] · الماضي مع [[didn't]] والفعل مصدر [[catch]].",
      "للتأكيد: [[Let me confirm: you said Thursday, right?]] · بتعيد المعلومة وتطلب تأكيد."
    ],
    ex: [
      { en: "Could you speak a little slower, please?", ar: "ممكن تتكلم أهدى شوية؟" },
      { en: "The line is not very good.", ar: "الخط مش واضح قوي." },
      { en: "Sorry, I didn't catch that.", ar: "معلش، مسمعتش الجزء ده." }
    ],
    trap: "[[Sorry, I didn't caught that]] غلط؛ بعد [[didn't]] الفعل مصدر: [[catch]]. و[[What?]] لوحدها بتبان جافة؛ استخدم [[Sorry?]] أو الجملة الكاملة."
  },
  pron: {
    intro: "ده أهم يوم للاستماع في التليفون. جرب تسمع رقم أو اسم وتكتبه.",
    points: [
      { ar: "الاسم الإنجليزي بيتهجى حرف حرف في التليفون: [[A as in Alpha, B as in Bravo]]. لو مش فاهم اسم، اطلب التهجية.", en: "How do you spell that?", say: "Could you spell that, please?" },
      { ar: "[[didn't catch]] بتطلع كلمة واحدة: «ديدنت كاتش».", en: "I didn't catch that.", say: "Sorry, I didn't catch that." }
    ]
  },
  wordsIntro: "كلمات المكالمات:",
  vocab: [
    { en: "line", ar: "خط التليفون", use: "جودة الاتصال: [[the line is bad]].", trap: "مش معناها سطر النص في السياق ده.", wrong: "The line of the email is long.", right: "The line is bad, can you hear me?" },
    { en: "spell", ar: "يتهجى", use: "تقول حروف الكلمة: [[How do you spell that?]]", trap: "مش معناها تنطق الكلمة.", wrong: "Spell your name clearly with your voice.", right: "Could you spell your surname, please?" },
    { en: "hold on", ar: "استنى لحظة", use: "تطلب من حد يستنى على التليفون.", trap: "مش معناها استمر في الكلام؛ العكس.", wrong: "Hold on talking, I am listening.", right: "Hold on a moment, please." },
    { en: "call back", ar: "يعاود الاتصال", use: "ترجع تكلم تاني: [[I'll call you back in ten minutes]].", trap: "مش معناها رد على المكالمة؛ الرد [[answer]].", wrong: "I called back his phone when it rang.", right: "I'll call you back in ten minutes." },
    { en: "voicemail", ar: "رسالة صوتية", use: "الرسالة اللي بتتسجل لو محدش رد.", trap: "مش البريد الصوتي للشركة كلها.", wrong: "I sent a voicemail by email.", right: "I left a voicemail." }
  ],
  chunksIntro: "جمل التليفون:",
  chunks: [
    { en: "Can you hear me?", ar: "بتسمعني؟", use: "في أول أي مكالمة، خصوصًا لو الخط وحش.", trap: "مش سؤال عن السمع الحقيقي.", wrong: "Do you hear me good?", right: "Can you hear me?" },
    { en: "Could you speak a little slower, please?", ar: "ممكن تتكلم أهدى شوية؟", use: "لما السرعة عالية.", trap: "[[a little]] مش [[little]] لوحدها؛ [[a little]] = شوية.", wrong: "Could you speak little slower?", right: "Could you speak a little slower, please?" },
    { en: "Could you repeat that?", ar: "ممكن تعيد تاني؟", use: "لمعلومة فاتتك.", trap: "[[repeat]] مش بتاخد [[again]] في الغالب؛ [[repeat]] كفاية.", wrong: "Could you repeat again that?", right: "Could you repeat that?" },
    { en: "How do you spell that?", ar: "بتتهجى إزاي؟", use: "لاسم أو إيميل.", trap: "مش سؤال عن النطق.", wrong: "How do you spell that word by letters sound?", right: "How do you spell that?" },
    { en: "Let me confirm: ...", ar: "خليني أتأكد: ...", use: "لإعادة المعلومة قبل ما تسجلها.", trap: "مش اعتراض؛ دي مراجعة.", wrong: "Let me confirm that I am right.", right: "Let me confirm: the call is at two, right?" }
  ],
  video: { status: "coming" }
};

/* ---------- Day 13 ---------- */
window.DAY_EXPLAIN[13] = {
  gram: {
    title: "الإيميل: [[attached]] و[[look forward to]]",
    intro: "الإيميل الشغل فيه صيغ ثابتة. مش محتاج تبتكر، محتاج تستخدم الصيغة الصح في المكان الصح.",
    rules: [
      "[[Please find attached the report]] أو [[Please find the report attached]] · [[attached]] صفة، مش فعل في المكان ده.",
      "[[I look forward to hearing from you]] · [[to]] هنا حرف جر، فبعدها فعل بـ [[-ing]]، مش مصدر.",
      "الافتتاح: [[I am writing to ...]] أو [[I'm writing about ...]]. الختام الرسمي: [[Best regards,]].",
      "[[Let me know if you need anything else]] · صيغة قفل مهنية، ومش معناها إنك هتستنى."
    ],
    ex: [
      { en: "Please find attached the revised drawing.", ar: "مرفق الرسمة المعدلة." },
      { en: "I look forward to hearing from you.", ar: "في انتظار ردك." },
      { en: "Best regards, Mohamed", ar: "مع أطيب التحيات، محمد" }
    ],
    trap: "[[I look forward to hear from you]] غلط؛ الصح [[hearing]]. و[[Please find attached]] مش [[Please find attach]]."
  },
  pron: {
    intro: "الإيميل مش استماع، بس لو حد قراه بصوت عالي أو في مكالمة، الجمل دي بتتقال كوحدة.",
    points: [
      { ar: "[[I look forward to hearing from you]] بتتقال كتلة واحدة بنغمة واحدة، من غير وقفات.", en: "I look forward to hearing from you.", say: "I look forward to hearing from you." },
      { ar: "[[Best regards]] بتتقال «بست ريجاردز» بضغط على [[regards]].", en: "Best regards", say: "Best regards" }
    ]
  },
  wordsIntro: "كلمات الإيميل الرسمي:",
  vocab: [
    { en: "attached", ar: "مرفق", use: "للملفات مع الإيميل: [[please see the attached file]].", trap: "مش معناها مرتبط عاطفيًا في السياق ده.", wrong: "I attached the file in the email body text.", right: "Please find the file attached." },
    { en: "confirm", ar: "يؤكد", use: "لتثبيت معلومة: [[Can you confirm the date?]]", trap: "مش معناها توافق؛ التأكيد غير الموافقة.", wrong: "I confirm to the meeting.", right: "I confirm the meeting on Thursday." },
    { en: "follow up", ar: "يتابع", use: "ترجع تسأل عن حاجة: [[I'm following up on my email]].", trap: "مش معناها تكرار الإرسال بدون سبب.", wrong: "I follow up the email yesterday.", right: "I'm following up on my email from Monday." },
    { en: "regards", ar: "تحياتي", use: "في ختام الإيميل: [[Best regards]].", trap: "مش جمع [[regard]] بمعنى رأي.", wrong: "With my best regard,", right: "Best regards," },
    { en: "available", ar: "متاح", use: "جاهز للاجتماع أو للشغل: [[I'm available after two]].", trap: "مش معناها موجود في المكان بس.", wrong: "I am available in the office at any time for sure.", right: "I'm available after two for a call." }
  ],
  chunksIntro: "جمل الإيميل الجاهزة:",
  chunks: [
    { en: "I am writing to ...", ar: "بكتبلك بخصوص ...", use: "لأول سطر في الإيميل: [[I am writing to confirm the date]].", trap: "مش [[I write to]] في الإيميل الرسمي.", wrong: "I write to ask about the drawing.", right: "I am writing to ask about the drawing." },
    { en: "Please find attached ...", ar: "مرفق ليك ...", use: "لما تبعت ملف.", trap: "مش [[Please find attach]].", wrong: "Please find attach the report.", right: "Please find attached the report." },
    { en: "Let me know if you need anything else.", ar: "قولي لو محتاج أي حاجة تانية", use: "لقفل الإيميل بشكل مهني.", trap: "مش معناها إنك مستني رد فوري.", wrong: "Let me know if you need anything other.", right: "Let me know if you need anything else." },
    { en: "I look forward to hearing from you.", ar: "في انتظار ردك", use: "ختام رسمي مهذب.", trap: "[[to hearing]] مش [[to hear]].", wrong: "I look forward to hear from you.", right: "I look forward to hearing from you." },
    { en: "Best regards,", ar: "مع أطيب التحيات،", use: "ختام إيميل رسمي.", trap: "مش [[Bye]] في إيميل شغل.", wrong: "Bye bye,", right: "Best regards," }
  ],
  video: { status: "coming" }
};

/* ---------- Day 14 ---------- */
window.DAY_EXPLAIN[14] = {
  gram: {
    title: "تحكي مهمة عملتها: [[It took me two weeks]]",
    intro: "الحكاية عن مهمة خلصتها محتاجة تلات حاجات: المشكلة، واللي عملته، والنتيجة. واللغة هنا ماضي بسيط، مع صيغة [[it took me]] للوقت.",
    rules: [
      "[[It took me about two weeks to finish it]] · [[took]] + الشخص + المدة + [[to]] + فعل. الماضي من [[take]] هو [[took]].",
      "[[As a result, ...]] بتربط السبب بالنتيجة، وبيجي بعدها فاصلة: [[As a result, the report is faster]].",
      "[[manual]] صفة ([[a manual process]])، و[[manually]] حال ([[we do it manually]]). الصفة توصف الاسم، والحال يوصف الفعل.",
      "[[The process was manual]] · الصفة بعد [[be]] عادي، ومفيش [[-ly]] هنا."
    ],
    ex: [
      { en: "It took me two weeks to build the dashboard.", ar: "خدت مني أسبوعين عشان أبني الداشبورد." },
      { en: "The process was manual before, now it is automatic.", ar: "العملية كانت يدوية قبل كده، دلوقتي أوتوماتيك." },
      { en: "As a result, the report is faster.", ar: "ونتيجة لكده، التقرير بقى أسرع." }
    ],
    trap: "[[It taked me two weeks]] غلط؛ [[took]]. و[[we do it manual]] غلط؛ الحال [[manually]]، أو استخدم الصفة: [[the process is manual]]."
  },
  pron: {
    intro: "الاستماع هنا حكاية مهمة. امسك: المشكلة، والحل، والنتيجة.",
    points: [
      { ar: "[[It took me]] بتطلع كلمة واحدة: «إت توك مي».", en: "It took me two weeks.", say: "It took me two weeks." },
      { ar: "[[As a result]] بتتقال بسرعة «أز ريزالت»، والفاصلة بعدها وقفة صغيرة في الكلام.", en: "As a result, the report is faster.", say: "As a result, the report is faster." }
    ]
  },
  wordsIntro: "كلمات الحكي عن شغل عملته:",
  vocab: [
    { en: "dashboard", ar: "لوحة معلومات", use: "شاشة بتجمع أرقام ومؤشرات: [[a sales dashboard]].", trap: "مش لوحة قيادة العربية.", wrong: "I drive the car with the dashboard.", right: "The dashboard shows the monthly numbers." },
    { en: "workflow", ar: "سير العمل", use: "تسلسل الخطوات: [[we changed the workflow]].", trap: "مش معناها عبء الشغل.", wrong: "My workflow is very heavy this week.", right: "We changed the workflow to two steps." },
    { en: "manual", ar: "يدوي", use: "صفة: [[a manual process]].", trap: "مش الحال؛ الحال [[manually]].", wrong: "We update the sheet manual.", right: "We update the sheet manually." },
    { en: "automate", ar: "يأتمت", use: "فعل: [[we automated the report]].", trap: "مش [[automatic]] فعل.", wrong: "We automatic the report.", right: "We automated the report." },
    { en: "save time", ar: "يوفر وقت", use: "لنتيجة الشغل: [[it saves two hours a week]].", trap: "مش [[save the time]] بالتعريف دايمًا.", wrong: "It saves the time of two hours.", right: "It saves about two hours a week." }
  ],
  chunksIntro: "جمل حكي المهمة:",
  chunks: [
    { en: "The problem was ...", ar: "المشكلة كانت ...", use: "أول سطر في الحكاية.", trap: "مش [[The problem is]] لو بتحكي عن ماضي.", wrong: "The problem is that the report took two days.", right: "The problem was that the report took two days." },
    { en: "So I built ...", ar: "فبنيت ...", use: "للحل اللي عملته.", trap: "[[built]] مش [[builded]].", wrong: "So I builded a small tool.", right: "So I built a small tool." },
    { en: "It took me about two weeks.", ar: "خدت مني حوالي أسبوعين", use: "لمدة الشغل.", trap: "مش [[It took about two weeks to me]].", wrong: "It took about two weeks to me.", right: "It took me about two weeks." },
    { en: "As a result, ...", ar: "ونتيجة لكده ...", use: "للنتيجة المباشرة.", trap: "مش [[As result]] بدون [[a]].", wrong: "As result, the report is faster.", right: "As a result, the report is faster." },
    { en: "The result was ...", ar: "النتيجة كانت ...", use: "للقفلة بالأرقام لو قدرت.", trap: "الأفضل مع رقم: [[two hours a week]].", wrong: "The result was good and nice.", right: "The result was two hours saved every week." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 15 ---------- */
window.DAY_EXPLAIN[15] = {
  gram: {
    title: "«عرّفني بنفسك»: المضارع التام للمدة",
    intro: "السؤال الأشهر في الانترفيو. الإجابة القوية بتبدأ بحاضرك المهني، وبعدها ماضيك اللي وصلك له. ولما تقول «اشتغلت آخر سنتين»، الإنجليزي بيستخدم المضارع التام.",
    rules: [
      "[[For the last two years I have worked as a developer]] · [[have]] + التصريف التالت، لأن الشغل بدأ في الماضي ولسه مستمر.",
      "[[I have built ...]] لتلخيص إنجازاتك من غير تاريخ محدد. لو هتحدد وقت، ارجع للماضي: [[I built it in 2024]].",
      "[[I am looking for a role where ...]] · [[look for]] = يدور على، و[[where]] بتوصل الوصف.",
      "[[I am now moving toward ...]] للمسار اللي انت رایح له، من غير ما تنكر اللي فات."
    ],
    ex: [
      { en: "For the last two years I have worked as a front-end developer.", ar: "في آخر سنتين اشتغلت فرونت إند." },
      { en: "I have built three dashboards.", ar: "بنيت تلات داشبورد." },
      { en: "I am looking for a role where I can grow.", ar: "بدور على وظيفة أقدر أتطور فيها." }
    ],
    trap: "[[For the last two years I work as a developer]] غلط في السياق ده؛ الصح [[I have worked]]. و[[I am looking for a role where I can grow]] مش [[where I can growing]]."
  },
  pron: {
    intro: "ده أهم استماع: إجابة حد عن نفسه. امسك ترتيب الحكاية: مين، وعمل إيه، ورايح فين.",
    points: [
      { ar: "[[I have worked]] في الكلام السريع بتطلع [[I've worked]]، ساعات بتطلع «أيف ووركت» كلمة واحدة. متدورش على [[have]] كاملة.", en: "I've worked as a developer.", say: "I've worked as a developer." },
      { ar: "[[for the last two years]] بتتقال كتلة واحدة سريعة في أول الجملة.", en: "For the last two years, I've worked here.", say: "For the last two years, I've worked here." }
    ]
  },
  wordsIntro: "كلمات الحكاية المهنية:",
  vocab: [
    { en: "background", ar: "الخلفية", use: "مجموع خبرتك وتعليمك: [[my background is in software]].", trap: "مش خلفية الصورة.", wrong: "My background is a software engineer.", right: "My background is in software." },
    { en: "transition", ar: "انتقال", use: "تغيير المسار: [[a transition to electrical work]].", trap: "مش معناها انتقال مكاني بس.", wrong: "I made a transition in electrical.", right: "I am making a transition into electrical work." },
    { en: "hands-on", ar: "عملي ومباشر", use: "خبرة تنفيذ مش نظري: [[hands-on experience]].", trap: "مش معناها شغل بالإيد بس.", wrong: "I have hands-on experience in reading about design.", right: "I have hands-on experience with site work." },
    { en: "relevant", ar: "ذو صلة", use: "متعلق بالوظيفة: [[relevant experience]].", trap: "مش معناها «مهم» بشكل عام.", wrong: "This course is very relevant and important for me personally.", right: "This experience is relevant to the role." },
    { en: "role", ar: "وظيفة / دور", use: "الوظيفة نفسها: [[a front-end role]].", trap: "مش معناها الدور في مسرحية في سياق الشغل.", wrong: "I want the role of developer job.", right: "I am looking for a front-end role." }
  ],
  chunksIntro: "جمل التعريف الكبير:",
  chunks: [
    { en: "I am a ... graduate from ...", ar: "أنا خريج ... من ...", use: "لأول جملة في التعريف.", trap: "مش [[I am graduated]].", wrong: "I am graduated from Zagazig University.", right: "I am a computer engineering graduate from Zagazig University." },
    { en: "For the last two years I have worked as ...", ar: "في آخر سنتين اشتغلت ...", use: "للمدة اللي لسه مستمرة أو خلصت قريب.", trap: "مش [[I worked]] لو المدة مستمرة.", wrong: "For the last two years I work as a developer.", right: "For the last two years I have worked as a developer." },
    { en: "I have built ...", ar: "أنا بنيت ...", use: "لإنجاز من غير تاريخ محدد.", trap: "لو ذكرت تاريخ، استخدم الماضي.", wrong: "I have built it in 2024.", right: "I built it in 2024." },
    { en: "I am now moving toward ...", ar: "أنا دلوقتي بتجه لـ ...", use: "لتفسير تغيير المسار.", trap: "مش معناها إني سبت كل حاجة.", wrong: "I am now moving toward to electrical.", right: "I am now moving toward electrical design." },
    { en: "I am looking for a role where ...", ar: "بدور على وظيفة أقدر فيها ...", use: "لتحديد اللي عايزه من الوظيفة.", trap: "[[looking for]] مش [[looking to]] في السياق ده.", wrong: "I am looking to a role where I grow.", right: "I am looking for a role where I can grow." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 16 ---------- */
window.DAY_EXPLAIN[16] = {
  gram: {
    title: "«ليه الشركة دي؟»: [[What attracted me ... is]]",
    intro: "السؤال ده مش اختبار معلومات عن الشركة، هو اختبار إنك قرأت عنها فعلًا. الصيغة اللي بتخلي الإجابة قوية: جملة اسمية تبدأ بـ [[What]]، وبعدها الفعل [[is]].",
    rules: [
      "[[What attracted me to your company is the design team]] · [[What]] + جملة، وبعدها [[is]] + السبب.",
      "[[attracted me to]] · [[to]] هي حرف الجر الصح مع [[attract]] في السياق ده.",
      "[[grow as a designer]] · [[grow]] مش [[increase]] ولا [[rise up]] في سياق التطور المهني.",
      "[[They have an in-house team]] · [[they]] جمع فبياخد [[have]]، مش [[has]]."
    ],
    ex: [
      { en: "What attracted me to your company is the design team.", ar: "اللي جذبني لشركتكم هو فريق التصميم." },
      { en: "I read that you have an in-house team.", ar: "قريت إن عندكم فريق داخلي." },
      { en: "I want to grow as an electrical designer.", ar: "عايز أتطور كمصمم كهرباء." }
    ],
    trap: "[[What attracted me for your company]] غلط؛ الصح [[to]]. و[[They has an in-house team]] غلط؛ [[have]]."
  },
  pron: {
    intro: "الاستماع هنا حد بيشرح شركته. امسك: نوع الشركة وحجم الفريق.",
    points: [
      { ar: "[[in-house]] بتتقال كلمة واحدة بضغط على [[in]]: «إن هاوس».", en: "an in-house team", say: "They have an in-house team." },
      { ar: "[[What attracted me to your company is]] بتتقال سريعة في أول الجملة، والتركيز بيقع على السبب اللي بعد [[is]].", en: "What attracted me to your company is the design team.", say: "What attracted me is the design team." }
    ]
  },
  wordsIntro: "كلمات أنواع الشركات:",
  vocab: [
    { en: "in-house", ar: "داخلي في الشركة", use: "فريق أو قسم جوه الشركة: [[an in-house team]].", trap: "مش معناها شغل من البيت.", wrong: "I work in-house from my home every day.", right: "They have an in-house design team." },
    { en: "consultancy", ar: "شركة استشارات هندسية", use: "شركة بتبيع تصميم وخبرة: [[a design consultancy]].", trap: "مش شركة مقاولات [[contractor]].", wrong: "The contractor designed the project; it is a consultancy.", right: "The consultancy produced the design; the contractor built it." },
    { en: "contractor", ar: "شركة مقاولات", use: "اللي بتنفذ على الأرض: [[an electrical contractor]].", trap: "مش الاستشاري.", wrong: "The contractor approved the design as the consultant.", right: "The contractor installed the panels." },
    { en: "turnkey", ar: "تسليم مفتاح", use: "مشروع بيتسلم جاهز: [[a turnkey project]].", trap: "مش معناها مفتاح حقيقي.", wrong: "We hand over the key of the turnkey.", right: "It is a turnkey project: design and build." },
    { en: "portfolio", ar: "أعمال سابقة", use: "مجموعة شغلك اللي بتوريها: [[my portfolio]].", trap: "مش محفظة فلوس.", wrong: "I keep my money in my portfolio.", right: "My portfolio has three dashboards." }
  ],
  chunksIntro: "جمل «ليه الشركة دي»:",
  chunks: [
    { en: "What attracted me to your company is ...", ar: "اللي جذبني لشركتكم هو ...", use: "لتفسير اختيارك للشركة.", trap: "[[to]] مش [[for]].", wrong: "What attracted me for your company is the team.", right: "What attracted me to your company is the team." },
    { en: "I read that you ...", ar: "قريت إن حضرتكم ...", use: "لتوري إنك بحثت عن الشركة.", trap: "مش [[I read you have]] بدون [[that]] في الكلام الرسمي؛ الاتنين مفهومين بس دي أوضح.", wrong: "I read in your site that you have a design team.", right: "I read on your website that you have a design team." },
    { en: "That matters to me because ...", ar: "ده مهم ليا عشان ...", use: "لربط الشركة باحتياجك.", trap: "مش [[That matters for me]].", wrong: "That matters for me because I live near.", right: "That matters to me because I want site experience." },
    { en: "This role fits me because ...", ar: "الوظيفة دي مناسبة ليا عشان ...", use: "لقفل الإجابة بربطك بالوظيفة.", trap: "مش [[fits to me]].", wrong: "This role fits to me.", right: "This role fits me because I already know the drawings." },
    { en: "I want to grow in ...", ar: "عايز أتطور في ...", use: "لتحديد اتجاه تطورك.", trap: "مش [[increase]] في السياق المهني.", wrong: "I want to increase in design.", right: "I want to grow in electrical design." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 17 ---------- */
window.DAY_EXPLAIN[17] = {
  gram: {
    title: "القوة والضعف: [[I'm working on it]]",
    intro: "سؤال الضعف مش فخ لو جاوبته بمثال وحل. اللغة المطلوبة بسيطة: [[My strength is that ...]] و[[My weakness is ...]]، وبعدها جملة بتوضح اللي عملته.",
    rules: [
      "[[My strength is that I finish what I start]] · بعد [[that]] جملة كاملة بفاعل وفعل، والفعل هنا مضارع بسيط مع [[I]].",
      "[[I'm working on my English]] · [[work on]] = يشتغل على تطوير حاجة، و[[on]] هي حرف الجر الصح.",
      "[[I'm working on it]] جملة جاهزة معناها «بشتغل على الموضوع ده»، وبتقفل إجابة الضعف بشكل إيجابي.",
      "[[So I started ...]] بتربط المشكلة بالحل اللي بدأته."
    ],
    ex: [
      { en: "My strength is that I finish what I start.", ar: "نقطة قوتي إني بخلص اللي ببدأه." },
      { en: "My weakness is that I speak too fast under pressure.", ar: "نقطة ضعفي إني بتكلم بسرعة تحت الضغط." },
      { en: "So I started recording myself before meetings.", ar: "فبدأت أسجل نفسي قبل الاجتماعات." }
    ],
    trap: "[[I'm working in my English]] غلط؛ [[work on]]. و[[I work too hard]] مش إجابة ضعف، لأنها مدح مستتر وبتتقرأ كنفاق في الانترفيو."
  },
  pron: {
    intro: "الاستماع هنا إجابة صريحة عن ضعف. لاحظ إن المتحدث بيقول المشكلة وبعدها الحل فورًا.",
    points: [
      { ar: "[[I'm working on it]] بتطلع كلمة واحدة: «أيم ووركينج أونيت».", en: "I'm working on it.", say: "I'm working on it." },
      { ar: "[[that I finish]] في وسط الجملة بيتاكلوا: «ذات أي فينيش».", en: "My strength is that I finish what I start.", say: "My strength is that I finish what I start." }
    ]
  },
  wordsIntro: "كلمات التقييم الذاتي:",
  vocab: [
    { en: "strength", ar: "نقطة قوة", use: "ميزتك: [[my main strength]].", trap: "مش القوة الجسدية في سياق الانترفيو.", wrong: "My strength is 80 kilograms.", right: "My main strength is debugging." },
    { en: "weakness", ar: "نقطة ضعف", use: "حاجة بتشتغل عليها: [[a real weakness]].", trap: "مش عيب خطير يستحيل إصلاحه.", wrong: "My weakness is that I cannot learn.", right: "My weakness is that I speak too fast." },
    { en: "improve", ar: "يحسّن", use: "فعل: [[I improved my English]].", trap: "مش [[improve in]] دايمًا؛ [[improve my English]] أو [[improve on it]].", wrong: "I improved in my English.", right: "I improved my English." },
    { en: "practise", ar: "يتدرب", use: "فعل (بريطاني): [[I practise every day]]. وفي الأمريكي [[practice]] للفعل والاسم.", trap: "مش [[practise]] معناها تحترف.", wrong: "I practise to English every day.", right: "I practise English every day." },
    { en: "confident", ar: "واثق", use: "صفة: [[I'm confident on calls now]].", trap: "مش [[confidence]] الصفة؛ دي الاسم.", wrong: "I am confidence in meetings.", right: "I am confident in meetings." }
  ],
  chunksIntro: "جمل القوة والضعف:",
  chunks: [
    { en: "My strength is ...", ar: "نقطة قوتي هي ...", use: "لأول جملة في الإجابة.", trap: "مش [[My strong is]]؛ [[strength]] هي الاسم.", wrong: "My strong is debugging.", right: "My strength is debugging." },
    { en: "I'm good at ... because ...", ar: "أنا شاطر في ... لأن ...", use: "لقوة مع دليل.", trap: "بعد [[good at]] فعل بـ ing.", wrong: "I'm good at debug because I like it.", right: "I'm good at debugging because I read the logs first." },
    { en: "My weakness is ...", ar: "نقطة ضعفي هي ...", use: "لبداية إجابة الضعف.", trap: "مش [[My weak is]].", wrong: "My weak is speaking fast.", right: "My weakness is that I speak too fast." },
    { en: "So I started ...", ar: "فبدأت ...", use: "لربط الضعف بالحل.", trap: "مش [[So I start]] لو الحل بدأ فعلًا.", wrong: "So I start recording myself last month.", right: "So I started recording myself last month." },
    { en: "I'm working on it.", ar: "بشتغل على الموضوع ده", use: "لقفل إجابة الضعف.", trap: "مش وعد إنها هتخلص بكرة؛ دي استمرارية.", wrong: "I'm working in it.", right: "I'm working on it." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 18 ---------- */
window.DAY_EXPLAIN[18] = {
  gram: {
    title: "مشكلة وحل: [[The root cause was ...]]",
    intro: "أقوى إجابة تقنية بتمشي بالترتيب ده: العَرَض، والسبب الجذري، والإصلاح، والمنع. واللغة كلها ماضي بسيط لأن المشكلة خلصت.",
    rules: [
      "[[The root cause was a wrong configuration]] · [[cause]] هي الاسم الصح للمسبب؛ [[reason]] بتربط بتفسير مش بخلل تقني.",
      "[[roll back]] فعل مركب، وماضيه [[rolled back]]: [[We rolled back the release]]. مش [[rollbacked]].",
      "[[To prevent this, I added a test]] · [[added]] ماضي لأن الإضافة حصلت.",
      "[[The problem was that ...]] · بعد [[that]] جملة كاملة، مش اسم."
    ],
    ex: [
      { en: "The root cause was a wrong configuration.", ar: "السبب الجذري كان إعداد غلط." },
      { en: "We rolled back the release when it broke.", ar: "رجّعنا النسخة القديمة لما باظت." },
      { en: "To prevent this, I added a test.", ar: "عشان أمنع تكرارها، ضفت تست." }
    ],
    trap: "[[We rollbacked the release]] غلط؛ الصح [[rolled back]]. و[[The problem was that a wrong configuration]] ناقصة فعل؛ يا [[was a wrong configuration]] يا [[was that the configuration was wrong]]."
  },
  pron: {
    intro: "الاستماع هنا حكاية عطل. امسك: إيه اللي باظ، وإيه اللي عملوه.",
    points: [
      { ar: "[[rolled back]] بتطلع كلمة واحدة: «رولت باك»، والـ d بتختفي تقريبًا.", en: "We rolled back the release.", say: "We rolled back the release." },
      { ar: "[[root cause]] بتتقال بضغط على [[root]]: «روت كوز».", en: "the root cause", say: "The root cause was a wrong configuration." }
    ]
  },
  wordsIntro: "كلمات تشخيص المشاكل:",
  vocab: [
    { en: "symptom", ar: "عَرَض المشكلة", use: "اللي بيبان للمستخدم: [[the symptom was a blank page]].", trap: "مش السبب نفسه.", wrong: "The symptom was a wrong config in the server.", right: "The symptom was a blank page; the cause was a wrong config." },
    { en: "root cause", ar: "السبب الجذري", use: "السبب الحقيقي مش أول حاجة تشوفها.", trap: "مش أي سبب عابر.", wrong: "The root cause was that I was tired.", right: "The root cause was a missing environment variable." },
    { en: "fix", ar: "إصلاح", use: "اسم وفعل: [[a quick fix]], [[I fixed it]].", trap: "مش الحل الدائم دايمًا؛ [[fix]] ممكن يكون مؤقت.", wrong: "I made a fixment.", right: "I applied a quick fix." },
    { en: "roll back", ar: "الرجوع لنسخة سابقة", use: "لما إصدار جديد يبوظ: [[roll back to the last version]].", trap: "مش [[rollback]] كفعل واحد.", wrong: "We rollback the version.", right: "We rolled back to the last version." },
    { en: "troubleshoot", ar: "تشخيص المشكلة", use: "فعل: [[I troubleshot the error for an hour]].", trap: "مش معناها إصلاح فوري؛ دي مرحلة البحث.", wrong: "I troubleshooted the bug quickly and fixed everything.", right: "I troubleshot the error, found the cause, then fixed it." }
  ],
  chunksIntro: "جمل حكي المشكلة:",
  chunks: [
    { en: "The problem was that ...", ar: "المشكلة كانت إن ...", use: "لبداية الحكاية.", trap: "بعد [[that]] جملة كاملة.", wrong: "The problem was that a missing file.", right: "The problem was that a file was missing." },
    { en: "I checked the logs and found ...", ar: "بصيت في اللوجات ولقيت ...", use: "لتوري خطوة التشخيص.", trap: "[[logs]] جمع، والصح هنا [[the logs]] بالتعريف.", wrong: "I checked logs and found error.", right: "I checked the logs and found a timeout error." },
    { en: "So I changed ... and deployed ...", ar: "فغيرت ... وعملت deploy ...", use: "للإصلاح اللي عملته.", trap: "الاتنين ماضي.", wrong: "So I change the config and deploy it.", right: "So I changed the config and deployed it." },
    { en: "The root cause was ...", ar: "السبب الأساسي كان ...", use: "لتسمية السبب الحقيقي.", trap: "مش [[the reason of]].", wrong: "The root cause was the reason of the error.", right: "The root cause was a missing variable." },
    { en: "To prevent this, I ...", ar: "عشان أمنع تكرارها، أنا ...", use: "للخطوة الوقائية.", trap: "بعد [[To prevent this]] الفعل ماضي لو الحكاية ماضي.", wrong: "To prevent this, I add a test.", right: "To prevent this, I added a test." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 19 ---------- */
window.DAY_EXPLAIN[19] = {
  gram: {
    title: "الستاند أب: [[I'm waiting for ...]]",
    intro: "الستاند أب ٦٠ ثانية: امبارح، والنهاردة، والعائق. اللغة بتتبني على المضارع المستمر للحاجة الشغال عليها دلوقتي، والمضارع البسيط للوضع العام.",
    rules: [
      "[[I'm waiting for the test keys]] · [[wait for]] مش [[wait to]]، والاسم بعدها.",
      "[[The task is in progress]] · [[in progress]] تعبير جاهز معناه «شغال عليه».",
      "[[We are two days behind schedule]] · [[behind]] للـ تأخير، و[[ahead of]] للسبق.",
      "[[If I don't get it by noon, I'll ...]] · بعد [[if]] مضارع بسيط، والنتيجة بـ [[will]]."
    ],
    ex: [
      { en: "Yesterday I finished the login page.", ar: "امبارح خلصت صفحة الدخول." },
      { en: "Today I'm working on the export feature.", ar: "النهاردة بشتغل على خاصية التصدير." },
      { en: "I have one blocker: I'm waiting for the test keys.", ar: "عندي عائق واحد: مستني مفاتيح الاختبار." }
    ],
    trap: "[[I'm waiting the keys]] ناقصة [[for]]. و[[We are two days late schedule]] غلط؛ الصح [[behind schedule]]."
  },
  pron: {
    intro: "الستاند أب بيتقال سريع في فريق كله مستعجل. اللي مهم: العائق والموعد.",
    points: [
      { ar: "[[I'm working on]] بتطلع «أيم ووركينج أون»، وساعات بتاكل الـ g: «ووركن».", en: "I'm working on the export feature.", say: "I'm working on the export feature." },
      { ar: "[[ETA]] بيتقال حرف حرف: «إي تي إيه»، ومش كلمة واحدة.", en: "The ETA is noon.", say: "The ETA is noon." }
    ]
  },
  wordsIntro: "كلمات متابعة الشغل:",
  vocab: [
    { en: "blocker", ar: "عائق بيمنع الشغل", use: "حاجة واقفة قدامك ومحتاجة حد تاني: [[my only blocker is access]].", trap: "مش أي صعوبة صغيرة تقدر تعديها لوحدك.", wrong: "My blocker is that I am a bit tired.", right: "My blocker is that I don't have database access." },
    { en: "in progress", ar: "شغال عليه دلوقتي", use: "حالة المهمة: [[the task is in progress]].", trap: "مش معناها خلصت جزء.", wrong: "The task is in progress and finished.", right: "The task is in progress; I expect it today." },
    { en: "ETA", ar: "الوقت المتوقع للانتهاء", use: "اختصار Estimated Time of Arrival: [[the ETA is noon]].", trap: "مش موعد مؤكد.", wrong: "The ETA will be exactly at 12:00 for sure.", right: "The ETA is around noon." },
    { en: "on track", ar: "ماشي في الميعاد", use: "وضع المشروع: [[we are on track]].", trap: "مش معناها خلص.", wrong: "The project is on track and delivered.", right: "The project is on track for Thursday." },
    { en: "behind schedule", ar: "متأخر عن الجدول", use: "للتأخير: [[two days behind schedule]].", trap: "مش [[late schedule]].", wrong: "We are late schedule by two days.", right: "We are two days behind schedule." }
  ],
  chunksIntro: "جمل الستاند أب:",
  chunks: [
    { en: "Yesterday I ...", ar: "امبارح أنا ...", use: "أول جزء من التحديث.", trap: "الفعل ماضي.", wrong: "Yesterday I finish the login page.", right: "Yesterday I finished the login page." },
    { en: "Today I'm working on ...", ar: "النهاردة بشتغل على ...", use: "التاني جزء.", trap: "[[working on]] مش [[working in]].", wrong: "Today I'm working in the export feature.", right: "Today I'm working on the export feature." },
    { en: "I have one blocker: ...", ar: "عندي عائق واحد: ...", use: "التالت جزء، وأهمهم.", trap: "مش عائق لكل حاجة؛ واحد أو اتنين.", wrong: "I have blockers: slow laptop, bad wifi, no coffee.", right: "I have one blocker: I need database access." },
    { en: "I'm waiting for ...", ar: "مستني ...", use: "للعائق اللي معتمد على حد تاني.", trap: "[[waiting for]] مش [[waiting to]] + اسم.", wrong: "I'm waiting to the keys.", right: "I'm waiting for the keys." },
    { en: "If I don't get it by noon, I'll ...", ar: "لو مجاش قبل الضهر، هعمل ...", use: "لخطة بديلة.", trap: "بعد [[if]] مفيش [[will]]؛ [[I'll]] في الجزء التاني بس.", wrong: "If I won't get it by noon, I'll call the client.", right: "If I don't get it by noon, I'll call the client." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 20 ---------- */
window.DAY_EXPLAIN[20] = {
  gram: {
    title: "توزيع الكهرباء: [[steps down to]] و[[protects against]]",
    intro: "اليوم ده لغته تقنية أكتر من إنها قواعد. المطلوب منك جمل قصيرة صح، فيها الفعل وحرف الجر الصح · مش محاضرة.",
    rules: [
      "[[A transformer steps down the voltage]] / [[It steps down to 400 V]] · [[step down]] فعل مركب، والفاعل مفرد فبياخد [[s]].",
      "[[The breaker protects against overload]] · [[protect against]] للحماية من خطر، و[[protect from]] مقبولة كمان بس [[against]] هي الأشهر هنا.",
      "[[The cable must match the load]] · [[must]] + مصدر من غير [[to]].",
      "[[According to the code, ...]] · تعبير جاهز معناه «حسب الكود»، وبعده اسم مش جملة كاملة."
    ],
    ex: [
      { en: "The transformer steps down the voltage to 400 V.", ar: "المحوّل بيخفض الجهد لـ ٤٠٠ فولت." },
      { en: "The breaker protects the cable against overload.", ar: "القاطع بيحمي الكابل من التحميل الزائد." },
      { en: "According to the code, the voltage drop must be within limits.", ar: "حسب الكود، هبوط الجهد لازم يكون في الحدود." }
    ],
    trap: "[[The transformer step down]] ناقصة s. و[[protect for overload]] غلط؛ [[against]] أو [[from]]."
  },
  pron: {
    intro: "الاستماع فيه أرقام كهربية. امسك الرقم والوحدة، وسيب باقي الجملة.",
    points: [
      { ar: "الوحدات بتتقال قصيرة: [[400 V]] = «فور هاندرد فولت»، و[[kVA]] = «كيه في إيه».", en: "400 V, 11 kVA", say: "four hundred volts, eleven kVA" },
      { ar: "[[distribution board]] بتتقال كوحدة: «ديستريبيوشن بورد»، وفي الشغل المصري بيتقال لها «للوحة» بس بالإنجليزي لازم الاسم الكامل.", en: "distribution board", say: "The feeder goes to the distribution board." }
    ]
  },
  wordsIntro: "مصطلحات التوزيع · دي اللي بتتسأل في انترفيو الكهرباء:",
  vocab: [
    { en: "transformer", ar: "محوّل", use: "يغير مستوى الجهد: [[a 11 kV transformer]].", trap: "مش معناها موزّع الكهربا.", wrong: "The transformer sends the power to the flats directly.", right: "The transformer steps the voltage down to 400 V." },
    { en: "distribution board", ar: "لوحة توزيع", use: "اللوحة اللي بتوزع على الدوائر: [[the main distribution board]].", trap: "مش القاطع نفسه.", wrong: "The distribution board trips when there is a fault.", right: "The breakers in the distribution board trip when there is a fault." },
    { en: "circuit breaker", ar: "قاطع كهربائي", use: "يقطع التيار عند العطل: [[a 32 A circuit breaker]].", trap: "مش الفيوز، ومش المفتاح العادي.", wrong: "The circuit breaker makes the voltage higher.", right: "The circuit breaker trips on overload." },
    { en: "load schedule", ar: "جدول الأحمال", use: "جدول بالدوائر والأحمال: [[the load schedule shows 120 A]].", trap: "مش جدول المواعيد.", wrong: "The load schedule shows the site visit times.", right: "The load schedule lists every circuit and its load." },
    { en: "voltage drop", ar: "هبوط الجهد", use: "نقص الجهد على طول الكابل: [[the voltage drop is 3.2 percent]].", trap: "مش انقطاع الكهربا.", wrong: "The voltage drop cut the power for two hours.", right: "The voltage drop on this run is above the limit." }
  ],
  chunksIntro: "جمل الشرح التقني:",
  chunks: [
    { en: "It steps down to ...", ar: "بيخفض الجهد لـ ...", use: "لشرح المحوّل.", trap: "[[steps down]] مش [[steps down to]] بدون قيمة.", wrong: "The transformer steps down to.", right: "It steps down to 400 V." },
    { en: "The feeder goes to ...", ar: "المغذي بيروح لـ ...", use: "لمسار الكابل الرئيسي.", trap: "[[goes to]] مش [[goes in]].", wrong: "The feeder goes in the board.", right: "The feeder goes to the main board." },
    { en: "This protects against ...", ar: "ده بيحمي من ...", use: "لوظيفة جهاز حماية.", trap: "[[against]] مش [[for]].", wrong: "The RCD protects for earth leakage.", right: "The RCD protects against earth leakage." },
    { en: "The cable must match ...", ar: "الكابل لازم يناسب ...", use: "لربط الكابل بالحمل أو القاطع.", trap: "[[must]] + مصدر.", wrong: "The cable must matches the load.", right: "The cable must match the load." },
    { en: "According to the code, ...", ar: "حسب الكود ...", use: "لما تستند لمرجع رسمي.", trap: "مش [[According to me]] في الشغل؛ دي رأي شخصي.", wrong: "According to me, the cable is fine.", right: "According to the code, the cable is within limits." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 21 ---------- */
window.DAY_EXPLAIN[21] = {
  gram: {
    title: "المكتب الفني: [[This drawing shows ...]]",
    intro: "شغلك في المكتب الفني كله كلام عن مستندات: الرسمة بتوضح إيه، والكمية كام، وآخر إصدار رقم كام. الجمل قصيرة والفاعل غالبًا [[the drawing]] أو [[the quantity]].",
    rules: [
      "[[This drawing shows the lighting layout]] · [[drawing]] مفرد فبياخد [[shows]].",
      "[[We need to revise the drawing]] · [[need to]] + مصدر، و[[revise]] فعل.",
      "[[Please issue the latest revision]] · [[latest]] صفة قبل الاسم، و[[revision]] اسم.",
      "[[The quantity is ...]] للكميات في الحصر، و[[BOQ]] اختصار [[bill of quantities]]."
    ],
    ex: [
      { en: "This drawing shows the lighting layout.", ar: "الرسمة دي بتوضح توزيع الإنارة." },
      { en: "We need to revise the drawing before we issue it.", ar: "لازم نعدل الرسمة قبل ما نصدرها." },
      { en: "The BOQ is not final yet.", ar: "الحصر لسه مش نهائي." }
    ],
    trap: "[[We need revise]] ناقصة [[to]]. و[[the last revision]] مش دقيقة دايمًا لو تقصد الأحدث؛ [[the latest]] أوضح."
  },
  pron: {
    intro: "الاستماع هنا مراجعة مستندات. امسك رقم الإصدار والتاريخ.",
    points: [
      { ar: "[[revision]] بتتقال «ريفيجن» بضغط على [[vi]]، وساعات الفريق بيقول [[rev]] للاختصار.", en: "revision C", say: "This is revision C." },
      { ar: "[[as-built]] بتتقال «أز بيلت» كلمة واحدة.", en: "as-built drawings", say: "the as-built drawings" }
    ]
  },
  wordsIntro: "مستندات المكتب الفني:",
  vocab: [
    { en: "shop drawing", ar: "رسمة تنفيذية", use: "الرسمة اللي الموقع بيشتغل منها: [[the shop drawing for the panels]].", trap: "مش رسمة التصميم المبدئي.", wrong: "The shop drawing is the first concept design.", right: "The shop drawing is what the site team builds from." },
    { en: "bill of quantities", ar: "حصر الكميات", use: "جدول الكميات والأسعار: [[the BOQ was approved]].", trap: "مش فاتورة؛ دي كمية وتعاقد.", wrong: "The bill of quantities is the invoice we paid.", right: "The bill of quantities lists the quantities for pricing." },
    { en: "revision", ar: "تعديل / إصدار", use: "نسخة معدلة من مستند: [[revision C]].", trap: "مش معناها مراجعة بالمعنى «أراجع»، دي نسخة.", wrong: "I did a revision of the document with my eyes.", right: "This is revision C of the drawing." },
    { en: "conduit", ar: "مواسير الكهربا", use: "المسار اللي الكابل بيمشي فيه: [[conduit in the slab]].", trap: "مش الكابل نفسه.", wrong: "The conduit carries the current.", right: "The cable runs inside the conduit." },
    { en: "as-built", ar: "رسومات الواقع النهائي", use: "الرسومات اللي بتوضح اللي اتنفذ فعلًا: [[the as-built drawings]].", trap: "مش رسومات التصميم الأصلي.", wrong: "The as-built drawings are the original design.", right: "The as-built drawings show what was actually installed." }
  ],
  chunksIntro: "جمل المستندات:",
  chunks: [
    { en: "This drawing shows ...", ar: "الرسمة دي بتوضح ...", use: "لشرح مستند.", trap: "[[shows]] بالـ s لأن الفاعل مفرد.", wrong: "This drawing show the layout.", right: "This drawing shows the layout." },
    { en: "According to the drawing, ...", ar: "حسب الرسمة ...", use: "للاستناد للمستند.", trap: "مش [[According to the drawing says]].", wrong: "According to the drawing says the panel is here.", right: "According to the drawing, the panel is here." },
    { en: "We need to revise ...", ar: "لازم نعدل ...", use: "لطلب تعديل.", trap: "[[need to]] + مصدر.", wrong: "We need revise the drawing.", right: "We need to revise the drawing." },
    { en: "The quantity is ...", ar: "الكمية هي ...", use: "في الحصر والمراجعة.", trap: "مش [[The quantity are]].", wrong: "The quantity are 40 meters.", right: "The quantity is 40 meters." },
    { en: "Please issue the latest revision.", ar: "ابعت آخر تعديل لو سمحت.", use: "لطلب النسخة الأحدث.", trap: "[[latest]] مش [[last]] لو تقصد الأحدث.", wrong: "Please issue the last revision.", right: "Please issue the latest revision." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 22 ---------- */
window.DAY_EXPLAIN[22] = {
  gram: {
    title: "STAR: تحكي موقف في أربع خطوات",
    intro: "أسئلة «احكيلي عن مرة...» محتاجة هيكل، مش كلام مرسل. STAR هو الهيكل: Situation و Task و Action و Result. واللغة: ماضي بسيط في الحكاية، ومضارع في الدرس اللي اتعلمته.",
    rules: [
      "[[I was asked to take over the delivery]] · المبني للمجهول في الماضي: [[was asked]] + [[to]] + مصدر.",
      "[[We delivered the project on time]] · [[on time]] = في الميعاد بالظبط.",
      "[[So I decided to ...]] · [[decide to]] + مصدر، والماضي [[decided]].",
      "[[What I learned is ...]] · الدرس المستفاد في الحاضر، بعد الحكاية الماضية."
    ],
    ex: [
      { en: "We had a situation where the client changed the scope.", ar: "كان عندنا موقف إن العميل غيّر النطاق." },
      { en: "I was asked to take over the delivery.", ar: "طلبوا مني أستلم التسليم." },
      { en: "In the end, we delivered on time.", ar: "في الآخر سلمنا في الميعاد." }
    ],
    trap: "[[I was asked for take over]] غلط؛ [[asked to]]. و[[We delivered in time]] معناها «قبل الموعد بفترة»، مش «في الميعاد»."
  },
  pron: {
    intro: "الاستماع هنا إجابة سلوكية. امسك الأربع خطوات: الموقف، والمهمة، واللي عمله، والنتيجة.",
    points: [
      { ar: "[[I was asked to]] بتطلع سريعة: «أي ووز أسكت تو».", en: "I was asked to take over.", say: "I was asked to take over the delivery." },
      { ar: "[[on time]] بضغط على [[time]]، ومش بتتقال [[in time]] في نفس السياق.", en: "on time", say: "We delivered on time." }
    ]
  },
  wordsIntro: "كلمات الشغل تحت المسؤولية:",
  vocab: [
    { en: "ownership", ar: "تحمّل مسؤولية الشغل", use: "إنك مسؤول عن النتيجة: [[I took ownership of the module]].", trap: "مش معناها ملكية قانونية.", wrong: "I took the ownership of the company laptop.", right: "I took ownership of the reporting module." },
    { en: "take over", ar: "يستلم الشغل من حد تاني", use: "فعل مركب: [[I took over the delivery]].", trap: "مش معناها تسيطر على شركة في السياق اليومي.", wrong: "I took over from the delivery.", right: "I took over the delivery from a colleague." },
    { en: "under pressure", ar: "تحت ضغط", use: "ظرف: [[we worked under pressure]].", trap: "مش [[in pressure]].", wrong: "I work in pressure every week.", right: "I work well under pressure." },
    { en: "deliver", ar: "يسلّم الشغل", use: "فعل: [[we delivered the project]].", trap: "مش معناها توصيل طلبات بس.", wrong: "I delivered the report to my manager's email with a car.", right: "I delivered the report on Thursday." },
    { en: "outcome", ar: "النتيجة النهائية", use: "نتيجة مقصودة: [[the outcome was a two-day saving]].", trap: "مش معناها نتيجة مباراة في السياق ده.", wrong: "The outcome of the match was 2-1 in the project.", right: "The outcome was a two-day saving." }
  ],
  chunksIntro: "جمل STAR:",
  chunks: [
    { en: "We had a situation where ...", ar: "كان عندنا موقف ...", use: "لبداية الـ Situation.", trap: "مش [[We had a situation that]] + جملة ناقصة؛ [[where]] أوضح.", wrong: "We had a situation that the client changed the scope.", right: "We had a situation where the client changed the scope." },
    { en: "I was asked to ...", ar: "طلبوا مني ...", use: "للـ Task.", trap: "[[to]] + مصدر.", wrong: "I was asked for take over.", right: "I was asked to take over." },
    { en: "So I decided to ...", ar: "فقررت ...", use: "للـ Action.", trap: "[[decided]] ماضي.", wrong: "So I decide to split the work.", right: "So I decided to split the work." },
    { en: "In the end, ...", ar: "في الآخر ...", use: "للـ Result.", trap: "مش [[At the end]] لو بتتكلم عن النتيجة النهائية للحكاية.", wrong: "At the end, we delivered on time.", right: "In the end, we delivered on time." },
    { en: "What I learned is ...", ar: "اللي اتعلمته هو ...", use: "لقفل الحكاية بالدرس.", trap: "[[learned]] مش [[learnt]] في الأمريكي؛ الاتنين صح.", wrong: "What I learned it is to ask early.", right: "What I learned is to ask early." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 23 ---------- */
window.DAY_EXPLAIN[23] = {
  gram: {
    title: "لما مش فاهم: [[If I understand you correctly]]",
    intro: "مش فاهم مش كارثة، كارثة إنك تسكت وتنفذ حاجة غلط. الأدوات: جملة تعيد بيها الفهم، وجملة تطلب بيها توضيح.",
    rules: [
      "[[If I understand you correctly, ...]] · بعد [[if]] مضارع بسيط، مش [[will]]. وده شرط حقيقي مش تخمين.",
      "[[Could you say that a little slower?]] · [[a little]] = شوية، وبتعدل الصفة المقارنة [[slower]].",
      "[[Sorry, I didn't catch that]] · الماضي مع [[didn't]] والفعل مصدر.",
      "[[Do you mean X or Y?]] · للسؤال عن المعنى بالتحديد."
    ],
    ex: [
      { en: "If I understand you correctly, the role is design, not site.", ar: "لو فهمتك صح، الوظيفة تصميم مش موقع." },
      { en: "Could you say that a little slower?", ar: "ممكن تقولها أهدى شوية؟" },
      { en: "Sorry, I didn't catch that.", ar: "معلش، مسمعتش الجزء ده." }
    ],
    trap: "[[If I will understand you correctly]] غلط؛ بعد [[if]] مضارع. و[[little slower]] بدون [[a]] معناها «مش بطيء أصلًا»، مش «شوية أبطأ»."
  },
  pron: {
    intro: "ده يوم الاستماع الصعب: حد بيتكلم بسرعة. المتحدثين بيقاطعوا بأدب، مش بيسكتوا.",
    points: [
      { ar: "[[didn't catch]] بتطلع «ديدنت كاتش»، والـ t في الآخر بتختفي في الكلام السريع.", en: "I didn't catch that.", say: "Sorry, I didn't catch that." },
      { ar: "[[a little]] بتتقال «أ ليتل» سريعة، ولو قلتها «ليتل» بس ممكن تتفهم «قليل جدًا».", en: "a little slower", say: "Could you say that a little slower?" }
    ]
  },
  wordsIntro: "كلمات طلب التوضيح:",
  vocab: [
    { en: "clarification", ar: "توضيح", use: "اسم: [[could you give me some clarification?]]", trap: "مش [[clarify]] الاسم؛ دي الفعل.", wrong: "Can you give me a clarify?", right: "Could you give me some clarification?" },
    { en: "come again", ar: "تقول تاني؟ (عامية)", use: "تعبير عامي بين الزمايل: [[Come again?]]", trap: "مش مناسب في اجتماع رسمي.", wrong: "Come again, sir, in the board meeting.", right: "Sorry, could you repeat that? (formal)" },
    { en: "in other words", ar: "يعني بكلام تاني", use: "لإعادة صياغة المعنى.", trap: "مش معناها كلام مختلف.", wrong: "In other words, I will say something else.", right: "In other words, the deadline moves to Sunday." },
    { en: "make sense", ar: "يبقى مفهوم", use: "[[does that make sense?]] / [[it doesn't make sense to me]].", trap: "مش [[make a sense]].", wrong: "Does it make a sense?", right: "Does that make sense?" },
    { en: "the gist", ar: "المعنى العام", use: "الفكرة الأساسية: [[I got the gist]].", trap: "مش كل التفاصيل.", wrong: "I got the gist of every single word.", right: "I got the gist, but I missed the numbers." }
  ],
  chunksIntro: "جمل مش فاهم:",
  chunks: [
    { en: "Sorry, I didn't catch that.", ar: "معلش، مسمعتش الجزء ده", use: "لما تفوتك معلومة.", trap: "[[catch]] مش [[caught]] بعد [[didn't]].", wrong: "Sorry, I didn't caught that.", right: "Sorry, I didn't catch that." },
    { en: "Do you mean ... or ...?", ar: "تقصد ... ولا ...؟", use: "لتحديد المعنى بدقة.", trap: "مش [[Do you mean that]] + جملة ناقصة.", wrong: "Do you mean design? or site?", right: "Do you mean design or site work?" },
    { en: "If I understand you correctly, ...", ar: "لو فهمتك صح ...", use: "لإعادة الفهم قبل التنفيذ.", trap: "مفيش [[will]] بعد [[if]].", wrong: "If I will understand you correctly, the role is design.", right: "If I understand you correctly, the role is design." },
    { en: "Could you explain that a bit more?", ar: "ممكن توضح أكتر؟", use: "لطلب تفصيل.", trap: "[[a bit more]] مش [[a bit more of]].", wrong: "Could you explain a bit more of that point?", right: "Could you explain that a bit more?" },
    { en: "Let me make sure I've got this right.", ar: "خليني أتأكد إني فاهم صح", use: "لتأكيد الفهم قبل ما تمشي.", trap: "[[I've got]] مش [[I get]].", wrong: "Let me make sure I get this right yesterday.", right: "Let me make sure I've got this right." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 24 ---------- */
window.DAY_EXPLAIN[24] = {
  gram: {
    title: "الكلام المتصل: [[gonna]] و[[shoulda]]",
    intro: "المتحدث الأصلي مش بينطق الكلمات منفصلة. الاختصارات دي مش «لغة شوارع»، دي الكلام الطبيعي · بس مكانها الكلام، مش الإيميل.",
    rules: [
      "[[gonna]] = [[going to]]، للتخطيط المستقبلي: [[I'm gonna send it tonight]].",
      "[[wanna]] = [[want to]]، و[[lemme]] = [[let me]]، و[[kinda]] = [[kind of]] (نوعًا ما).",
      "[[shoulda]] = [[should have]]، وبيجي بعدها التصريف التالت: [[I shoulda told you]].",
      "دي اختصارات منطوقة. في الكتابة الرسمية اكتب الشكل الكامل، وفي الإيميل متكتبهاش خالص."
    ],
    ex: [
      { en: "I'm gonna send it tonight.", ar: "هبعتها الليلة." },
      { en: "Lemme check and get back to you.", ar: "خليني أشوف وأرد عليك." },
      { en: "I shoulda told you earlier.", ar: "كان المفروض أقولك بدري." }
    ],
    trap: "[[I gonna send]] ناقصة [[am]]؛ [[gonna]] مش فعل لوحدها. و[[I shoulda told]] لو قصدك الماضي الكامل: [[should have told]]."
  },
  pron: {
    intro: "ده أهم يوم للنطق في الكورس كله. الهدف: تسمع الشكل المختصر وتعرفه، مش تنطقه انت في الانترفيو.",
    points: [
      { ar: "[[going to]] بتتحول لـ [[gonna]] في الكلام السريع. لو سمعت «جونا» اعرف إنها [[going to]].", en: "I'm gonna check it.", say: "I'm gonna check it." },
      { ar: "[[let me]] بتتحول لـ [[lemme]]: «ليمي». و[[want to]] لـ [[wanna]]: «وانا».", en: "Lemme check. / Do you wanna join?", say: "Lemme check. Do you wanna join?" },
      { ar: "[[should have]] بتتحول لـ [[shoulda]]: «شودا». بعدها التصريف التالت دايمًا.", en: "You shoulda seen it.", say: "You shoulda seen it." }
    ]
  },
  wordsIntro: "كلمات فهم الكلام السريع:",
  vocab: [
    { en: "gist", ar: "الفكرة العامة", use: "المعنى الكلي: [[I got the gist]].", trap: "مش التفاصيل.", wrong: "I got the gist of the numbers exactly.", right: "I got the gist, but I missed the numbers." },
    { en: "mumble", ar: "يتكلم بغير وضوح", use: "فعل: [[he mumbled the name]].", trap: "مش معناها يتكلم بصوت واطي بس.", wrong: "He mumbled clearly and loudly.", right: "He mumbled, so I asked him to repeat." },
    { en: "accent", ar: "لكنة", use: "طريقة نطق بلد: [[an Egyptian accent]].", trap: "مش اللهجة كقواعد كلام (دي [[dialect]]).", wrong: "I speak English with Egyptian dialect.", right: "I speak English with an Egyptian accent." },
    { en: "pace", ar: "سرعة الكلام", use: "[[a fast pace]] / [[at your own pace]].", trap: "مش [[speed]] بالظبط؛ [[pace]] أهدى وأدق.", wrong: "Please reduce your speed of talking fast.", right: "Please slow the pace a little." },
    { en: "intonation", ar: "نغمة الصوت", use: "صعود وهبوط الصوت: [[English intonation falls at the end of statements]].", trap: "مش معناها اللهجة.", wrong: "My intonation is Egyptian Arabic.", right: "My intonation rises when I ask a yes-no question." }
  ],
  chunksIntro: "الاختصارات كجمل:",
  chunks: [
    { en: "gonna", ar: "هيعمل (اختصار going to)", use: "في الكلام السريع للتخطيط.", trap: "مش بتتكتب في إيميل رسمي.", wrong: "I am gonna to send it.", right: "I'm gonna send it." },
    { en: "wanna", ar: "عايز (اختصار want to)", use: "في الكلام العادي مع الزمايل.", trap: "مش [[want]] لوحدها؛ [[wanna]] = [[want to]].", wrong: "Do you wanna a coffee?", right: "Do you wanna get a coffee?" },
    { en: "lemme", ar: "خليني (اختصار let me)", use: "لما تطلب مهلة صغيرة.", trap: "مش [[let me]] في الكتابة.", wrong: "Lemme to check.", right: "Lemme check." },
    { en: "kinda", ar: "نوعًا ما (اختصار kind of)", use: "لتخفيف الحكم في الكلام.", trap: "مش معناها «نوع» بالمعنى الحرفي.", wrong: "This kinda of bug is hard.", right: "It's kinda hard to reproduce." },
    { en: "shoulda", ar: "كان المفروض (اختصار should have)", use: "للندم أو التصحيح في الكلام.", trap: "بعدها التصريف التالت.", wrong: "I shoulda tell you.", right: "I shoulda told you." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 25 ---------- */
window.DAY_EXPLAIN[25] = {
  gram: {
    title: "المرتب ومدة الإخطار",
    intro: "الكلام عن الفلوس محتاج أدب ودقة. الغلطة الشائعة مش لغوية، هي إنك تجاوب برقم من غير ما تسأل عن النطاق.",
    rules: [
      "[[My notice period is one week]] · وضع حالي، فمضارع بسيط مع [[is]].",
      "[[I'm looking for something around fifteen]] · [[around]] قبل الرقم معناها «حوالي»، وبتخفف الطلب.",
      "[[Could you share the range for this role?]] · [[Could you]] + مصدر، ألطف من [[How much do you pay?]]",
      "[[My current package is ...]] · [[package]] = المرتب مع البدلات."
    ],
    ex: [
      { en: "Could you share the range for this role?", ar: "ممكن تقولي نطاق المرتب للوظيفة دي؟" },
      { en: "My notice period is one week.", ar: "مدة الإخطار عندي أسبوع." },
      { en: "I'm looking for something around fifteen thousand.", ar: "بدور على حاجة حوالي ١٥ ألف." }
    ],
    trap: "[[How much you pay?]] ناقصة [[do]]: [[How much do you pay?]] · ومع كده ألطف تسأل عن النطاق بدل الرقم المباشر."
  },
  pron: {
    intro: "الاستماع هنا محادثة مرتب. امسك الرقم والوحدة (ألف/جنيه/دولار).",
    points: [
      { ar: "الأرقام المالية بتتقال مختصرة: [[fifteen K]] = ١٥ ألف. لو سمعت [[K]] بعد رقم، دي ألف.", en: "fifteen K", say: "I'm looking for around fifteen K." },
      { ar: "[[package]] بتتقال «باكدج» بضغط على الأول.", en: "my current package", say: "My current package is twelve K." }
    ]
  },
  wordsIntro: "كلمات العرض المالي:",
  vocab: [
    { en: "package", ar: "إجمالي العرض", use: "المرتب مع البدلات: [[a full package]].", trap: "مش الشنطة ولا الباكدج بتاع البرمجة.", wrong: "My package is twelve and the transport.", right: "My package is twelve thousand plus transport." },
    { en: "basic salary", ar: "المرتب الأساسي", use: "الجزء الثابت قبل البدلات.", trap: "مش إجمالي اللي بتقبضه.", wrong: "My basic salary is the total I get.", right: "My basic salary is ten thousand; the package is twelve." },
    { en: "allowance", ar: "بدل", use: "مبلغ إضافي لغرض: [[a transport allowance]].", trap: "مش مكافأة أداء.", wrong: "I got an allowance for finishing the project.", right: "I get a transport allowance every month." },
    { en: "gross / net", ar: "إجمالي / صافي", use: "قبل الضرايب / بعدها: [[gross salary]], [[net salary]].", trap: "مش مترادفين؛ الفرق ضرايب وتأمينات.", wrong: "My gross salary is what I receive in my bank.", right: "My net salary is what I receive; gross is before tax." },
    { en: "negotiate", ar: "يتفاوض", use: "فعل: [[we negotiated the package]].", trap: "مش معناها ترفض.", wrong: "I negotiated with the salary to be higher.", right: "I negotiated the package with HR." }
  ],
  chunksIntro: "جمل المرتب:",
  chunks: [
    { en: "Could you share the range for this role?", ar: "ممكن تقولي نطاق المرتب للوظيفة دي؟", use: "أفضل سؤال عن الفلوس في أول كلام.", trap: "مش [[Could you share me]].", wrong: "Could you share me the range?", right: "Could you share the range for this role?" },
    { en: "I'm looking for something around ...", ar: "بدور على حاجة حوالي ...", use: "لذكر رقمك بشكل مرن.", trap: "مش [[I look for]].", wrong: "I look for something around fifteen.", right: "I'm looking for something around fifteen." },
    { en: "My current package is ...", ar: "باكدج شغلي الحالي ...", use: "لمرجعك الحالي.", trap: "مش [[My current salary is package]].", wrong: "My current package it is twelve.", right: "My current package is twelve thousand." },
    { en: "I have a one-week notice period.", ar: "مدة الإخطار عندي أسبوع", use: "لمدة الإخطار.", trap: "مش [[notice period of one week]] في الكلام العادي؛ الاتنين مفهومين بس دي أوضح.", wrong: "My notice period have one week.", right: "I have a one-week notice period." },
    { en: "I'm flexible on ...", ar: "أنا مرن في ...", use: "للتخفيف والتفاوض.", trap: "[[flexible on]] مش [[flexible in]] في السياق ده.", wrong: "I'm flexible in the start date.", right: "I'm flexible on the start date." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 26 ---------- */
window.DAY_EXPLAIN[26] = {
  gram: {
    title: "تشرح عملية: [[Once that is done, ...]]",
    intro: "شرح العملية محتاج ترتيب مسموع: First، then، after that، once، finally. وفيه قاعدة مهمة: بعد [[once]] و[[when]] بنستخدم المضارع حتى لو بنتكلم عن المستقبل.",
    rules: [
      "[[Once that is done, we deploy]] · بعد [[once]] مضارع بسيط، مش [[will]]. نفس القاعدة مع [[when]] و[[before]] و[[as soon as]].",
      "[[This ensures that nothing breaks]] · [[ensure]] = يضمن، وبتاخد [[that]] + جملة. [[insure]] كلمة تانية خالص (تأمين).",
      "[[Finally, ...]] لآخر خطوة، و[[At the end]] للمكان أو الوقت مش للترتيب.",
      "[[The next step is ...]] · [[is]] + اسم، أو [[is to]] + مصدر."
    ],
    ex: [
      { en: "First we run the tests, then we build the image.", ar: "أول حاجة بنشغل التستات، بعدين بنبني الإيميج." },
      { en: "Once that is done, we deploy.", ar: "بمجرد ما ده يخلص، بنعمل deploy." },
      { en: "This ensures that nothing breaks.", ar: "ده بيضمن إن مفيش حاجة تبوظ." }
    ],
    trap: "[[Once that will be done]] غلط؛ بعد [[once]] مضارع. و[[This insures that nothing breaks]] معناها «بيأمّن»، مش «بيضمن»."
  },
  pron: {
    intro: "الاستماع هنا شرح عملية. امسك الترتيب: إيه اللي بيحصل الأول وإيه اللي بعده.",
    points: [
      { ar: "كلمات الترتيب بتتقال بضغط واضح: [[First]], [[Then]], [[Finally]] · دي اللي بتفهم منها الترتيب.", en: "First... then... finally...", say: "First we test, then we build, finally we deploy." },
      { ar: "[[Once that is done]] بتطلع كلمة واحدة سريعة: «وانس ذات إز دون».", en: "Once that is done, we deploy.", say: "Once that is done, we deploy." }
    ]
  },
  wordsIntro: "كلمات العمليات:",
  vocab: [
    { en: "pipeline", ar: "خط آلي للتشغيل والاختبار", use: "سلسلة خطوات أوتوماتيك: [[the CI pipeline]].", trap: "مش خط أنابيب حقيقي في السياق ده.", wrong: "The pipeline carries water to the site.", right: "The pipeline runs the tests automatically." },
    { en: "sign off", ar: "يعتمد نهائيًا", use: "فعل مركب: [[the client signed off the design]].", trap: "مش معناها تسجيل خروج.", wrong: "I signed off from the system at five.", right: "The client signed off the drawing." },
    { en: "step", ar: "خطوة", use: "جزء من العملية: [[the first step]].", trap: "مش [[step]] بمعنى درجة سلم في السياق ده.", wrong: "The first step is do the tests.", right: "The first step is to run the tests." },
    { en: "sequence", ar: "تسلسل", use: "الترتيب: [[the sequence is wrong]].", trap: "مش معناها سرعة.", wrong: "The sequence is very fast.", right: "The steps are in the wrong sequence." },
    { en: "verify", ar: "يتحقق", use: "فعل: [[verify the output]].", trap: "مش [[verify if]] دايمًا؛ [[verify that]] أو [[verify the result]].", wrong: "I verified if the numbers correct.", right: "I verified that the numbers were correct." }
  ],
  chunksIntro: "جمل شرح العملية:",
  chunks: [
    { en: "First ... then ... after that ...", ar: "أولًا ... بعدين ... بعد كده ...", use: "لتسلسل الخطوات.", trap: "مش [[At first]] لو بتسرد خطوات؛ [[at first]] معناها «في البداية» في حكاية.", wrong: "At first we test, then we build.", right: "First we test, then we build." },
    { en: "The next step is ...", ar: "الخطوة اللي بعدها ...", use: "للاستمرار في الشرح.", trap: "[[is to]] + مصدر أو اسم.", wrong: "The next step is deploy the app.", right: "The next step is to deploy the app." },
    { en: "Once that is done, ...", ar: "بمجرد ما ده يخلص ...", use: "لربط خطوتين.", trap: "مفيش [[will]] بعد [[once]].", wrong: "Once that will be done, we deploy.", right: "Once that is done, we deploy." },
    { en: "This ensures that ...", ar: "ده بيضمن إن ...", use: "لتفسير فايدة الخطوة.", trap: "[[ensure]] مش [[insure]].", wrong: "This insures that nothing breaks.", right: "This ensures that nothing breaks." },
    { en: "Finally, ...", ar: "وأخيرًا ...", use: "لآخر خطوة.", trap: "مش [[Endly]].", wrong: "Endly, we deploy.", right: "Finally, we deploy." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 27 ---------- */
window.DAY_EXPLAIN[27] = {
  gram: {
    title: "لما مش عارف: [[I haven't worked with that]]",
    intro: "«مش عارف» مش نهاية الإجابة. الإنجليزي بيسمحلك تقول إنك مش عارف وانت محترم، بشرط إنك تقول إزاي هتعرف.",
    rules: [
      "[[I haven't worked with that tool directly]] · المضارع التام مع [[haven't]] للخبرة لحد دلوقتي، من غير وقت محدد.",
      "[[I would start by reading the docs]] · [[start by]] + فعل بـ ing، و[[would]] بتخفف الاقتراح.",
      "[[Let me think for a second]] · طلب مهلة قصيرة بشكل محترم.",
      "[[I'd rather be honest: ...]] · [[would rather]] + مصدر من غير [[to]]."
    ],
    ex: [
      { en: "I haven't worked with that directly, but I've used something similar.", ar: "اشتغلتش على ده مباشرة، بس استخدمت حاجة شبهه." },
      { en: "I would start by reading the documentation.", ar: "كنت هبدأ بقراءة التوثيق." },
      { en: "I'd rather be honest: I don't know yet.", ar: "أفضل أكون صريح: لسه مش عارف." }
    ],
    trap: "[[I don't have worked with it]] غلط؛ [[I haven't worked]]. و[[I would start to read]] مقبولة بس [[start by reading]] أدق هنا."
  },
  pron: {
    intro: "الاستماع هنا إجابة صريحة. لاحظ إن المتحدث بيقول «مش عارف» وبعدها خطة.",
    points: [
      { ar: "[[I haven't]] بتطلع «أيفنت» كلمة واحدة.", en: "I haven't worked with it.", say: "I haven't worked with it directly." },
      { ar: "[[I'd rather]] بتطلع «أيد راذر» بضغط على [[rather]].", en: "I'd rather be honest.", say: "I'd rather be honest." }
    ]
  },
  wordsIntro: "كلمات التعلم السريع:",
  vocab: [
    { en: "approach", ar: "طريقة التعامل", use: "خطة أو أسلوب: [[my approach is to test first]].", trap: "مش معناها الاقتراب الحرفي.", wrong: "My approach to the office is from the north.", right: "My approach is to test first." },
    { en: "documentation", ar: "التوثيق", use: "الوثائق الرسمية للأداة: [[the official documentation]].", trap: "مش [[document]] مفرد؛ دي مجموع التوثيق.", wrong: "I read the documentations page one by one.", right: "I read the documentation first." },
    { en: "get up to speed", ar: "يلحق بالمستوى", use: "تعبير: [[I need a week to get up to speed]].", trap: "مش معناها السرعة الحرفية.", wrong: "I will get up to speed the server.", right: "I need a week to get up to speed on the codebase." },
    { en: "honest", ar: "صريح", use: "صفة: [[an honest answer]].", trap: "مش [[honesty]] الصفة؛ دي الاسم.", wrong: "I am honesty about it.", right: "I am honest about what I don't know." },
    { en: "guess", ar: "تخمين", use: "اسم وفعل: [[I don't want to guess]].", trap: "مش معناها تقدير مدروس.", wrong: "I guess with a clear method.", right: "I don't want to guess; I'll check the docs." }
  ],
  chunksIntro: "جمل «مش عارف»:",
  chunks: [
    { en: "That's a good question.", ar: "سؤال كويس", use: "لكسب ثانية تفكير.", trap: "مش بتتقال لكل سؤال؛ بتبان مصطنعة لو اتكررت.", wrong: "That's a good question, and I know everything.", right: "That's a good question. Let me think." },
    { en: "I haven't worked with that directly, but ...", ar: "اشتغلتش على ده مباشرة، بس ...", use: "لإجابة صادقة مع بديل.", trap: "[[haven't worked]] مش [[don't have worked]].", wrong: "I don't have worked with it.", right: "I haven't worked with it directly." },
    { en: "Let me think for a second.", ar: "خليني أفكر لحظة", use: "لطلب مهلة.", trap: "مش [[Let me thinking]].", wrong: "Let me thinking a second.", right: "Let me think for a second." },
    { en: "I would start by ...", ar: "كنت هبدأ بـ ...", use: "لخطة عملية.", trap: "[[start by]] + ing.", wrong: "I would start by read the docs.", right: "I would start by reading the docs." },
    { en: "I'd rather be honest: ...", ar: "أفضل أكون صريح ...", use: "لما الحقيقة أأمن من التخمين.", trap: "[[would rather]] + مصدر بدون [[to]].", wrong: "I'd rather to be honest.", right: "I'd rather be honest." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 28 ---------- */
window.DAY_EXPLAIN[28] = {
  gram: {
    title: "الانترفيو الجماعي والكلام الصغير",
    intro: "الانترفيو مع تلاتة أو أربعة مختلف عن واحد لواحد: لازم توزع نظرك، وتسمع الأسئلة المتقاطعة، وتقفل بشكل مؤدب. والكلام الصغير في الأول جزء من التقييم.",
    rules: [
      "[[How long have you been in Cairo?]] · [[How long]] + المضارع التام للسؤال عن مدة مستمرة لحد دلوقتي.",
      "[[Thanks for having me]] · [[thanks for]] + فعل بـ ing. مش [[thanks to have me]].",
      "[[It's a pleasure to be here]] · صيغة مجاملة جاهزة في أول اللقاء.",
      "[[I have a couple of questions at the end]] · [[a couple of]] = كام واحد، مش اتنين بالظبط دايمًا."
    ],
    ex: [
      { en: "How long have you been in Cairo?", ar: "بقالك قد إيه في القاهرة؟" },
      { en: "Thanks for having me.", ar: "شكرًا على استضافتكم." },
      { en: "I have a couple of questions at the end.", ar: "عندي كام سؤال في الآخر." }
    ],
    trap: "[[How long are you in Cairo?]] بيسأل عن مدة محددة، مش عن استمرار. و[[Thanks to have me]] غلط؛ [[for having]]."
  },
  pron: {
    intro: "الاستماع هنا لجنة بتتكلم. لاحظ مين بيسأل ومين بيكمل.",
    points: [
      { ar: "[[How long have you been]] بتطلع سريعة: «هاولونج هافيوبين».", en: "How long have you been here?", say: "How long have you been here?" },
      { ar: "[[Thanks for having me]] بتتقال كوحدة: «ثانكس فور هافينج مي».", en: "Thanks for having me.", say: "Thanks for having me." }
    ]
  },
  wordsIntro: "كلمات الانترفيو الجماعي:",
  vocab: [
    { en: "panel", ar: "لجنة الانترفيو", use: "أكتر من واحد بيسألوا: [[a panel interview]].", trap: "مش لوحة تحكم في السياق ده.", wrong: "I opened the admin panel interview.", right: "The panel had three interviewers." },
    { en: "small talk", ar: "كلام مجاملات قصير", use: "كلام قبل الانترفيو: [[we did some small talk]].", trap: "مش كلام تافه؛ ده جزء من التقييم.", wrong: "I made small talks about my salary.", right: "We had some small talk about the traffic." },
    { en: "firm handshake", ar: "مصافحة حازمة", use: "مصافحة واثقة: [[a firm handshake]].", trap: "مش قوية تؤذي.", wrong: "I gave him a strong handshake that hurt.", right: "I gave a firm handshake." },
    { en: "eye contact", ar: "التواصل بالعين", use: "[[keep eye contact]] في الانترفيو.", trap: "مش التحديق المستمر.", wrong: "I kept eye contact all the time without blinking.", right: "I kept good eye contact with each interviewer." },
    { en: "follow-up question", ar: "سؤال متابع", use: "سؤال بعد إجابة: [[a follow-up question]].", trap: "مش سؤال تاني منفصل.", wrong: "I asked a follow question.", right: "I asked a follow-up question." }
  ],
  chunksIntro: "جمل الانترفيو الجماعي:",
  chunks: [
    { en: "Thanks for having me.", ar: "شكرًا على استضافتكم", use: "أول ما تدخل.", trap: "[[for having]] مش [[to have]].", wrong: "Thanks to have me.", right: "Thanks for having me." },
    { en: "It's a pleasure to be here.", ar: "سعيد إني موجود", use: "بديل رسمي للشكر.", trap: "مش [[It's a pleasure being here today]] في أول دقيقة؛ الاتنين مفهومين بس دي أنسب.", wrong: "It's pleasure to be here.", right: "It's a pleasure to be here." },
    { en: "The traffic was fine, thank you.", ar: "الطريق كان كويس، شكرًا", use: "للكلام الصغير في الأول.", trap: "مش مكانها في وسط الانترفيو التقني.", wrong: "Traffic is fine yesterday.", right: "The traffic was fine, thank you." },
    { en: "Yes, that sounds good.", ar: "أيوه، ده مناسب", use: "للموافقة على ترتيب أو اقتراح.", trap: "مش [[sounds goodly]].", wrong: "That sounds goodly.", right: "That sounds good." },
    { en: "I have a couple of questions at the end.", ar: "عندي كام سؤال في الآخر", use: "لتعلن إن عندك أسئلة.", trap: "[[a couple of]] + جمع.", wrong: "I have a couple of question.", right: "I have a couple of questions." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 29 ---------- */
window.DAY_EXPLAIN[29] = {
  gram: {
    title: "انترفيو تقني: [[In simple terms, ...]]",
    intro: "التقييم التقني مش على الكود بس، على شرحك. الجمل اللي بتخلي شرحك مسموع: تبسيط، ومثال، وسبب، ومقايضة.",
    rules: [
      "[[In simple terms, it is a reusable block]] · [[in simple terms]] تعبير جاهز للتبسيط.",
      "[[It depends on the size of the team]] · [[depend on]]، والفاعل [[It]] مفرد فبياخد [[depends]].",
      "[[The reason we did that is ...]] · [[the reason]] + جملة + [[is]] + السبب.",
      "[[The trade-off is ...]] · [[trade-off]] = مقايضة: تكسب حاجة وتخسر حاجة."
    ],
    ex: [
      { en: "In simple terms, a component is a reusable block.", ar: "ببساطة، الكومبوننت بلوك بيتعاد استخدامه." },
      { en: "It depends on the size of the team.", ar: "ده بيعتمد على حجم الفريق." },
      { en: "The trade-off is speed against flexibility.", ar: "المقايضة هي السرعة مقابل المرونة." }
    ],
    trap: "[[It depend on]] ناقصة s. و[[In simple term]] ناقصة s؛ التعبير ثابت [[in simple terms]]."
  },
  pron: {
    intro: "الاستماع هنا شرح تقني من متحدث. امسك المفهوم والمثال.",
    points: [
      { ar: "[[component]] بضغط على [[po]]: «كومبوننت».", en: "component", say: "A component is a reusable block." },
      { ar: "[[trade-off]] بتتقال «تريد أوف» بضغط على الأول.", en: "the trade-off", say: "The trade-off is speed against flexibility." }
    ]
  },
  wordsIntro: "مصطلحات الفرونت إند:",
  vocab: [
    { en: "component", ar: "مكوّن واجهة", use: "بلوك مستقل في الواجهة: [[a reusable component]].", trap: "مش الملف كله ولا الصفحة.", wrong: "The whole page is one component file of 2000 lines.", right: "Each card is a separate component." },
    { en: "service", ar: "خدمة (كلاس مشترك)", use: "كلاس بيوفر وظائف مشتركة: [[an Angular service]].", trap: "مش السيرفر نفسه.", wrong: "The service is the Linux server.", right: "The component calls the service to get the data." },
    { en: "state", ar: "حالة التطبيق", use: "البيانات الحالية في الواجهة: [[the state is updated]].", trap: "مش الولاية الجغرافية.", wrong: "The app state is Cairo.", right: "The state holds the logged-in user." },
    { en: "render", ar: "يعرض على الشاشة", use: "فعل: [[the page renders fast]].", trap: "مش معناها تكتب الكود.", wrong: "I rendered the code in the file.", right: "The page renders in 200 ms." },
    { en: "trade-off", ar: "مقايضة", use: "اسم: [[a trade-off between speed and clarity]].", trap: "مش تنازل عن مبدأ.", wrong: "I made a trade-off to be late.", right: "There is a trade-off between speed and clarity." }
  ],
  chunksIntro: "جمل الشرح التقني:",
  chunks: [
    { en: "In simple terms, ...", ar: "ببساطة ...", use: "لتبسيط مفهوم.", trap: "[[terms]] بالجمع دايمًا في التعبير ده.", wrong: "In simple term, it is a block.", right: "In simple terms, it is a reusable block." },
    { en: "For example, in my last project ...", ar: "مثلًا، في آخر مشروع ...", use: "لتقديم مثال حقيقي.", trap: "مش [[For an example]] في الكلام العادي؛ [[For example]] كفاية.", wrong: "For an example, in my last project we used it.", right: "For example, in my last project we used Angular." },
    { en: "The reason we did that is ...", ar: "السبب إننا عملنا كده هو ...", use: "لتفسير قرار تقني.", trap: "مش [[The reason is because]] في الكتابة الرسمية؛ [[the reason ... is that]] أنضف.", wrong: "The reason is because we needed speed.", right: "The reason we did that is that we needed speed." },
    { en: "It depends on ...", ar: "ده بيعتمد على ...", use: "لما الإجابة مش واحدة.", trap: "[[depends]] بالـ s.", wrong: "It depend on the team size.", right: "It depends on the team size." },
    { en: "The trade-off is ...", ar: "المقايضة هي ...", use: "لتوري إنك بتفكر في التكلفة.", trap: "مش [[The trade of]].", wrong: "The trade of is speed.", right: "The trade-off is speed against flexibility." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 30 ---------- */
window.DAY_EXPLAIN[30] = {
  gram: {
    title: "قفل الانترفيو: [[What I bring is ...]]",
    intro: "آخر دقيقة في الانترفيو هي اللي بتفضل في دماغ اللجنة. محتاج جملة واحدة تقول فيها اللي بتقدمه، وجملة توضح إنك جاهز.",
    rules: [
      "[[What I bring is speed of learning]] · [[What]] + جملة + [[is]] + القيمة اللي بتقدمها.",
      "[[I am ready to start immediately]] · [[ready to]] + مصدر.",
      "[[Is there anything else you would like to know?]] · سؤال مؤدب بـ [[would like to]].",
      "[[Thank you for the question]] · شكر قصير قبل الإجابة الصعبة."
    ],
    ex: [
      { en: "What I bring is speed of learning and site discipline.", ar: "اللي بقدمه هو سرعة التعلم والالتزام في الموقع." },
      { en: "I am ready to start immediately.", ar: "أنا جاهز أبدأ فورًا." },
      { en: "Is there anything else you would like to know?", ar: "في حاجة تانية تحب تعرفها؟" }
    ],
    trap: "[[What I bring are speed]] غلط؛ الفعل [[is]] لأن اللي بعده مفرد. و[[I am ready for start]] غلط؛ [[ready to start]]."
  },
  pron: {
    intro: "الاستماع هنا مراجعة انترفيو كامل. لاحظ كيف بيقفل المتحدث إجاباته.",
    points: [
      { ar: "[[What I bring is]] بتتقال سريعة في أول الجملة، والتركيز على اللي بعد [[is]].", en: "What I bring is speed of learning.", say: "What I bring is speed of learning." },
      { ar: "[[would like to]] بتتقال «وود لايك تو»، وأسرع من [[want to]] وبنت أصول.", en: "Would you like to ask anything?", say: "Is there anything else you would like to know?" }
    ]
  },
  wordsIntro: "كلمات القفل:",
  vocab: [
    { en: "responsibility", ar: "مسؤولية", use: "اسم: [[I take responsibility for the delivery]].", trap: "مش [[responsible]] الاسم؛ دي الصفة.", wrong: "I take responsible for it.", right: "I take responsibility for it." },
    { en: "certificate", ar: "شهادة", use: "شهادة كورس أو تدريب.", trap: "مش شهادة الجامعة.", wrong: "My certificate of computer engineering is from Zagazig.", right: "My degree is in computer engineering; this is a BIM certificate." },
    { en: "end to end", ar: "من الأول للآخر", use: "[[an end-to-end project]].", trap: "مش [[end for end]].", wrong: "I worked end for end on the project.", right: "I worked on the project end to end." },
    { en: "opportunity", ar: "فرصة", use: "[[I would value the opportunity]].", trap: "مش [[chance]] في كل السياقات؛ [[opportunity]] أرقى في الانترفيو.", wrong: "Give me an occasion to work here.", right: "I would value the opportunity to work here." },
    { en: "available", ar: "متاح", use: "[[I am available from Sunday]].", trap: "مش معناها موجود في المكان بس.", wrong: "I am available in Sunday.", right: "I am available from Sunday." }
  ],
  chunksIntro: "جمل القفل:",
  chunks: [
    { en: "Thank you for the question.", ar: "شكرًا على السؤال", use: "قبل إجابة صعبة.", trap: "متكررهاش في كل سؤال؛ مرة أو اتنين كفاية.", wrong: "Thanks for the question and thanks again.", right: "Thank you for the question." },
    { en: "What I bring is ...", ar: "اللي بقدمه هو ...", use: "لقفل الانترفيو بقيمة واضحة.", trap: "[[is]] مش [[are]] مع المفرد.", wrong: "What I bring are reliability.", right: "What I bring is reliability." },
    { en: "I would like to grow here.", ar: "عايز أتطور هنا", use: "لتوري إنك بتفكر على المدى الطويل.", trap: "[[would like to]] + مصدر.", wrong: "I would like grow here.", right: "I would like to grow here." },
    { en: "I am ready to start immediately.", ar: "أنا جاهز أبدأ فورًا", use: "لو ده صحيح فعلًا.", trap: "مش [[ready for start]].", wrong: "I am ready for start immediately.", right: "I am ready to start immediately." },
    { en: "Is there anything else you would like to know?", ar: "في حاجة تانية تحب تعرفها؟", use: "لقفل اللقاء بشكل مهني.", trap: "مش [[anything more you want know]].", wrong: "Anything more you want know?", right: "Is there anything else you would like to know?" }
  ],
  video: { status: "coming" }
};

/* ---------- Day 31 ---------- */
window.DAY_EXPLAIN[31] = {
  gram: {
    title: "التفاوض: [[That deadline is not feasible]]",
    intro: "الرفض في الشغل مش كلمة واحدة، هو جملة فيها تلات حاجات: فهم وجهة النظر، والاعتراض، والبديل. اللغة: صفات مش أحوال، وأفعال ماضية للتجربة اللي فاتت.",
    rules: [
      "[[feasible]] صفة: [[that is not feasible]]. مش [[not feasibly]]، ومش [[not feasibility]].",
      "[[We reached a compromise]] · [[reach a compromise]] تعبير جاهز، والماضي [[reached]].",
      "[[I don't think we can do that by Sunday, but here is what we can do]] · الرفض مع بديل، والبديل هو اللي بيفتح التفاوض.",
      "[[What I would suggest is ...]] · اقتراح مؤدب بـ [[would]]."
    ],
    ex: [
      { en: "That deadline is not feasible.", ar: "الموعد النهائي ده مش قابل للتنفيذ." },
      { en: "We reached a compromise after two hours.", ar: "وصلنا لحل وسط بعد ساعتين." },
      { en: "I don't think we can do that by Sunday, but here is what we can do.", ar: "مش فاكر نقدر نعمل ده قبل الحد، بس ده اللي نقدر نعمله." }
    ],
    trap: "[[That deadline is not feasibly]] غلط؛ الصفة [[feasible]]. و[[No]] لوحدها في إيميل شغل بتقفل الباب، مش بتحل مشكلة."
  },
  pron: {
    intro: "الاستماع هنا مفاوضة. امسك الرقم اللي بيتكلموا عنه والبديل اللي بيقترحوه.",
    points: [
      { ar: "[[feasible]] بتتقال «فيزبل» بضغط على الأول.", en: "not feasible", say: "That deadline is not feasible." },
      { ar: "[[I see your point, but]] النغمة بترتفع عند [[but]] لأن الاعتراض جاي.", en: "I see your point, but...", say: "I see your point, but that is not feasible." }
    ]
  },
  wordsIntro: "كلمات التفاوض:",
  vocab: [
    { en: "trade-off", ar: "مقايضة", use: "اسم: [[a trade-off between time and scope]].", trap: "مش معناها خصم.", wrong: "We gave a trade-off of ten percent.", right: "There is a trade-off between time and scope." },
    { en: "feasible", ar: "قابل للتنفيذ", use: "صفة: [[is it feasible by Thursday?]]", trap: "مش [[possible]] بالظبط؛ [[feasible]] عن الجدوى العملية.", wrong: "Is it feasibility to finish by Thursday?", right: "Is it feasible to finish by Thursday?" },
    { en: "push back", ar: "يعترض / يقاوم", use: "فعل مركب: [[the client pushed back on the date]].", trap: "مش [[push back]] بمعنى يدفع لورا بالعافية.", wrong: "The client pushed back the table.", right: "The client pushed back on the deadline." },
    { en: "compromise", ar: "حل وسط", use: "اسم: [[we found a compromise]].", trap: "مش معناها تنازل كامل.", wrong: "We compromised all the requirements.", right: "We found a compromise on the date." },
    { en: "risk", ar: "مخاطرة", use: "اسم: [[that is a risk we can accept]].", trap: "مش [[risk]] فعل هنا.", wrong: "We risked that the plan is safe.", right: "There is a risk that the date slips." }
  ],
  chunksIntro: "جمل التفاوض:",
  chunks: [
    { en: "I see your point, but ...", ar: "فاهم وجهة نظرك، بس ...", use: "للاعتراض مع احترام.", trap: "[[but]] بعدها اعتراض مباشر، مش مجاملة.", wrong: "I see your point, but yes I agree.", right: "I see your point, but the date is not feasible." },
    { en: "What I would suggest is ...", ar: "اللي أنا أقترحه هو ...", use: "لاقتراح بديل.", trap: "[[suggest]] + اسم أو ing، مش مصدر بـ to.", wrong: "What I would suggest is to move the date.", right: "What I would suggest is moving the date to Thursday." },
    { en: "That way, ...", ar: "بالطريقة دي ...", use: "لشرح فايدة البديل.", trap: "مش [[This way that]].", wrong: "That way, that we finish on time.", right: "That way, we finish on time." },
    { en: "Would that work for you?", ar: "ده ينفع معاك؟", use: "لقفل الاقتراح بسؤال.", trap: "مش [[Would that works for you?]].", wrong: "Would that works for you?", right: "Would that work for you?" },
    { en: "I'm not convinced that ...", ar: "مش مقتنع إن ...", use: "للاختلاف الواضح والمحترم.", trap: "مش [[I'm not convince]].", wrong: "I'm not convince that the date is real.", right: "I'm not convinced that the date is realistic." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 32 ---------- */
window.DAY_EXPLAIN[32] = {
  gram: {
    title: "الاعتذار عن تأخير: [[I want to apologise for ...]]",
    intro: "الاعتذار الشغل مش «آسف» وبس. هو تلات حاجات: اعتذار واضح، وسبب مختصر، وخطة بالتاريخ. واللغة: [[for]] بعد [[apologise]]، وماضي في اللي حصل.",
    rules: [
      "[[I want to apologise for the delay]] · [[apologise for]] + اسم. مش [[apologise of]] ولا [[apologise about]] في السياق الرسمي.",
      "[[We mitigated the risk by splitting the work]] · [[mitigate]] = يخفف الأثر، وماضيها [[mitigated]].",
      "[[That pushes our submission to Wednesday]] · [[push ... to]] + تاريخ، والفاعل [[That]] مفرد فبياخد [[pushes]].",
      "[[The reason is that ...]] · بعد [[that]] جملة كاملة توضح السبب من غير تبرير طويل."
    ],
    ex: [
      { en: "I want to apologise for the delay in the submittal.", ar: "عايز أعتذر عن تأخير التسليم." },
      { en: "We mitigated the risk by splitting the work.", ar: "خففنا المخاطرة بتقسيم الشغل." },
      { en: "That pushes our submission to Wednesday.", ar: "ده بيأجل تسليمنا للأربع." }
    ],
    trap: "[[I apologise of the delay]] غلط؛ [[for]]. و[[That push our submission]] ناقصة s."
  },
  pron: {
    intro: "الاستماع هنا اعتذار في مكالمة. امسك التاريخ الجديد.",
    points: [
      { ar: "[[apologise]] بضغط على [[po]]: «أبولودجايز».", en: "I apologise for the delay.", say: "I want to apologise for the delay." },
      { ar: "[[That pushes it to]] بتتقال سريعة: «ذات بوشز إت تو».", en: "That pushes it to Wednesday.", say: "That pushes it to Wednesday." }
    ]
  },
  wordsIntro: "كلمات التسليم والتأخير:",
  vocab: [
    { en: "submittal", ar: "مستند للتسليم والاعتماد", use: "مستند بيروح للاستشاري أو العميل: [[the submittal is late]].", trap: "مش الاستسلام ([[submission]] في سياق تاني).", wrong: "The submittal of the project was my surrender.", right: "The submittal goes to the consultant for approval." },
    { en: "programme", ar: "الجدول الزمني للمشروع", use: "في الهندسة: [[the programme slipped by a week]].", trap: "مش البرنامج التلفزيوني ولا برنامج الكمبيوتر في السياق ده.", wrong: "I installed a programme on the laptop to fix the schedule.", right: "The programme slipped by one week." },
    { en: "delay", ar: "تأخير", use: "اسم وفعل: [[a two-day delay]].", trap: "مش [[late]] الاسم؛ دي الصفة.", wrong: "There is a late of two days.", right: "There is a two-day delay." },
    { en: "mitigate", ar: "يخفف الأثر", use: "فعل: [[we mitigated the risk]].", trap: "مش معناها يمنع الخطر تمامًا.", wrong: "We mitigated the risk and nothing happened at all.", right: "We mitigated the risk by splitting the work." },
    { en: "revise", ar: "يعدل", use: "فعل: [[we revised the drawing]].", trap: "مش [[review]]؛ [[revise]] تعديل فعلي.", wrong: "We reviewed the drawing and changed nothing but called it revised.", right: "We revised the drawing and issued revision B." }
  ],
  chunksIntro: "جمل الاعتذار:",
  chunks: [
    { en: "I want to apologise for ...", ar: "عايز أعتذر عن ...", use: "لبداية اعتذار مهني.", trap: "[[for]] مش [[of]].", wrong: "I want to apologise of the delay.", right: "I want to apologise for the delay." },
    { en: "The reason is that ...", ar: "السبب إن ...", use: "لتفسير مختصر.", trap: "مش [[The reason is because]].", wrong: "The reason is because the client changed the design.", right: "The reason is that the client changed the design." },
    { en: "That pushes it to ...", ar: "ده بيأجلها لـ ...", use: "لأثر التأخير على التاريخ.", trap: "[[pushes]] بالـ s.", wrong: "That push it to Wednesday.", right: "That pushes it to Wednesday." },
    { en: "To protect the programme, I ...", ar: "عشان أحافظ على الجدول، أنا ...", use: "لتوري إنك بتدير الأثر.", trap: "مش [[for protect]].", wrong: "For protect the programme, I split the work.", right: "To protect the programme, I split the work." },
    { en: "I'll confirm by tomorrow morning.", ar: "هأكد بكرة الصبح", use: "لوعد محدد بدل كلام عام.", trap: "[[by]] معناها قبل الموعد ده، مش فيه بالظبط.", wrong: "I'll confirm in tomorrow morning.", right: "I'll confirm by tomorrow morning." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 33 ---------- */
window.DAY_EXPLAIN[33] = {
  gram: {
    title: "تقديم شغل تقني: [[The board is rated at 250 amps]]",
    intro: "لما تعرض شغلك على مديرين، محتاج رقم ومعناه. اللغة هنا: [[is rated at]] للتصنيف، و[[within limits]] للحدود، و[[To summarise]] للقفل.",
    rules: [
      "[[The board is rated at 250 amps]] · [[be rated at]] + قيمة، للمعدات المصممة لقيمة معينة.",
      "[[The drop is within limits]] · [[within]] + الحدود، مش [[inside of]].",
      "[[To summarise, the design is safe]] · [[to summarise]] في أول الجملة الأخيرة، والفعل بعدها كامل.",
      "[[That gives us a margin of 12 percent]] · [[margin]] = الهامش الآمن."
    ],
    ex: [
      { en: "The board is rated at 250 amps.", ar: "اللوحة مقننة على ٢٥٠ أمبير." },
      { en: "The voltage drop is within limits.", ar: "هبوط الجهد في الحدود المسموحة." },
      { en: "To summarise, the design is safe.", ar: "خلاصة الكلام، التصميم آمن." }
    ],
    trap: "[[rated for 250 amps]] مش غلط، بس [[rated at]] هي الأوضح مع القيمة. و[[inside of limits]] غلط؛ [[within limits]]."
  },
  pron: {
    intro: "الاستماع هنا عرض تقني. امسك الأرقام والوحدات.",
    points: [
      { ar: "[[rated at]] بتتقال كوحدة: «ريتد آت».", en: "rated at 250 amps", say: "The board is rated at 250 amps." },
      { ar: "[[within limits]] بضغط على [[limits]]: «ويذِن ليمتس».", en: "within limits", say: "The drop is within limits." }
    ]
  },
  wordsIntro: "كلمات العرض الهندسي:",
  vocab: [
    { en: "connected load", ar: "الأحمال الموصلة", use: "مجموع الأحمال على اللوحة: [[the connected load is 180 kW]].", trap: "مش الحمل الفعلي في كل لحظة.", wrong: "The connected load is what we use now exactly.", right: "The connected load is 180 kW; the actual demand is lower." },
    { en: "diversity factor", ar: "معامل التباين", use: "نسبة بتقلل الحمل لأن مش كل الأحمال بتشتغل مع بعض.", trap: "مش معناها تنوع المعدات.", wrong: "The diversity factor means we have different brands.", right: "We applied a diversity factor of 0.8." },
    { en: "margin", ar: "هامش", use: "مساحة أمان: [[a margin of 12 percent]].", trap: "مش الربح في السياق الهندسي.", wrong: "Our margin is twelve thousand pounds of profit.", right: "We have a margin of 12 percent on the cable size." },
    { en: "rated", ar: "مقنن / مصمم لـ", use: "صفة: [[a rated current of 32 A]].", trap: "مش معناها «مُقيَّم» بالتقييم.", wrong: "The cable is rated by the client as good.", right: "The cable is rated at 32 A." },
    { en: "within limits", ar: "داخل الحدود المسموحة", use: "تعبير: [[the drop is within limits]].", trap: "مش [[under of limits]].", wrong: "The drop is under of limits.", right: "The drop is within limits." }
  ],
  chunksIntro: "جمل العرض:",
  chunks: [
    { en: "This slide shows ...", ar: "الشريحة دي بتوضح ...", use: "لبداية شرح شريحة.", trap: "[[shows]] بالـ s.", wrong: "This slide show the layout.", right: "This slide shows the layout." },
    { en: "As you can see, ...", ar: "زي ما حضرتك شايف ...", use: "لتوجيه النظر لرقم أو رسم.", trap: "مش [[As you see it]] في السياق ده.", wrong: "As you see, the drop is 3.2 percent.", right: "As you can see, the drop is 3.2 percent." },
    { en: "That gives us a margin of ...", ar: "ده بيدينا هامش ...", use: "لتوضيح الأمان.", trap: "[[gives us]] مش [[gives to us]].", wrong: "That gives to us a margin of 12 percent.", right: "That gives us a margin of 12 percent." },
    { en: "This is within limits.", ar: "ده في الحدود المسموحة", use: "لقفل نقطة فنية.", trap: "مش [[inside of limits]].", wrong: "This is inside of limits.", right: "This is within limits." },
    { en: "To summarise, ...", ar: "خلاصة الكلام ...", use: "لقفل العرض.", trap: "مش [[To summary]].", wrong: "To summary, the design is safe.", right: "To summarise, the design is safe." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 34 ---------- */
window.DAY_EXPLAIN[34] = {
  gram: {
    title: "تغيير المجال: [[It comes down to ...]]",
    intro: "سؤال تغيير المجال هو أصعب سؤال في الانترفيو لو حاولت تدور عليه. الإجابة القوية بتعترف بالبداية الأقل، وتوري المهارة المنقولة.",
    rules: [
      "[[It comes down to what I want to build]] · [[come down to]] = يرجع في الآخر لـ، وبتاخد [[to]].",
      "[[My background is not wasted]] · المبني للمجهول: [[is]] + التصريف التالت [[wasted]].",
      "[[I'm starting lower and I accept that]] · [[start]] هنا فعل عادي، و[[lower]] صفة مقارنة.",
      "[[The ceiling is higher for me here]] · [[ceiling]] مجازيًا = سقف التطور."
    ],
    ex: [
      { en: "It comes down to what I want to build.", ar: "الموضوع في الآخر بيرجع للي أنا عايز أبنيه." },
      { en: "My background is not wasted.", ar: "خلفيتي مش ضايعة." },
      { en: "I'm starting lower and I accept that.", ar: "بدأت من مستوى أقل وأنا متقبل ده." }
    ],
    trap: "[[It comes down for]] غلط؛ [[to]]. و[[My background is not waste]] غلط؛ [[wasted]]."
  },
  pron: {
    intro: "الاستماع هنا إجابة صعبة. لاحظ الصدق في أولها والقوة في آخرها.",
    points: [
      { ar: "[[comes down to]] بتتقال كوحدة: «كامز داون تو».", en: "It comes down to the work.", say: "It comes down to what I want to build." },
      { ar: "[[transferable]] بضغط على [[fer]]: «ترانسفيربل».", en: "transferable skills", say: "I have transferable skills." }
    ]
  },
  wordsIntro: "كلمات تغيير المسار:",
  vocab: [
    { en: "career change", ar: "تغيير المسار المهني", use: "[[a career change at 26]].", trap: "مش تغيير شركة [[job change]].", wrong: "I made a job change to another company in the same field, so it is a career change.", right: "Moving from software to electrical design is a career change." },
    { en: "transferable skills", ar: "مهارات قابلة للنقل", use: "مهارات تنفع في مجال تاني: [[documentation is a transferable skill]].", trap: "مش معناها مهارات بتنقل ملفات.", wrong: "I transferred the skills file to the new laptop.", right: "Documentation is a transferable skill." },
    { en: "ceiling", ar: "سقف التطور", use: "مجازيًا: [[the ceiling is higher here]].", trap: "مش سقف الأوضة في السياق ده.", wrong: "The ceiling of the room is three meters, so I want this job.", right: "The ceiling for growth is higher in this field." },
    { en: "starting point", ar: "نقطة البداية", use: "[[my starting point is junior level]].", trap: "مش أول خطوة في عملية.", wrong: "My starting point is to open the file.", right: "My starting point in this field is junior level." },
    { en: "commitment", ar: "التزام", use: "[[a long-term commitment]].", trap: "مش الموعد النهائي.", wrong: "The commitment of the project is Thursday.", right: "This is a long-term commitment for me." }
  ],
  chunksIntro: "جمل تغيير المجال:",
  chunks: [
    { en: "The honest answer is ...", ar: "الإجابة الصريحة هي ...", use: "لبداية صادقة.", trap: "مش [[The honest answer it is]].", wrong: "The honest answer it is that I like it.", right: "The honest answer is that I want to build physical systems." },
    { en: "My background is not wasted.", ar: "خلفيتي مش ضايعة", use: "لتحويل النقاش لقوة.", trap: "مش [[is not waste]].", wrong: "My background is not waste.", right: "My background is not wasted." },
    { en: "I'm starting lower and I accept that.", ar: "بدأت من مستوى أقل وأنا متقبل ده", use: "للاعتراف بالبداية الأقل بثقة.", trap: "مش [[I accept it that]].", wrong: "I'm starting lower and I accept it that.", right: "I'm starting lower and I accept that." },
    { en: "The ceiling is higher for me here.", ar: "السقف أعلى ليا هنا", use: "لتفسير لماذا التغيير.", trap: "مش [[more high]].", wrong: "The ceiling is more high for me here.", right: "The ceiling is higher for me here." },
    { en: "It comes down to ...", ar: "الموضوع بيرجع لـ ...", use: "لقفل الإجابة بالسبب الجوهري.", trap: "مش [[comes down for]].", wrong: "It comes down for what I want.", right: "It comes down to what I want to build." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 35 ---------- */
window.DAY_EXPLAIN[35] = {
  gram: {
    title: "الأفعال المركبة في الشغل",
    intro: "الأفعال المركبة فعل + حرف جر، ومعناها مش دايماً مجموع الكلمتين. المهم تعرف معناها ومكان المفعول، لأن ترتيب الكلمات بيتغير مع الضمير.",
    rules: [
      "[[follow up on]] = يتابع: [[I'll follow up on the quote]] · لاحظ [[on]] بعد [[up]].",
      "[[put off]] = يأجل، و[[sort out]] = يحل، و[[look into]] = يبحث في.",
      "لو الفعل بياخد مفعول ومعه حرف ([[put off the meeting]])، ينفع [[put the meeting off]]. لكن لو المفعول ضمير، لازم ييجي قبل الحرف: [[put it off]]، مش [[put off it]].",
      "[[get back to you]] = أرد عليك، وبتاخد [[to]]."
    ],
    ex: [
      { en: "I will follow up on the quote.", ar: "هتابع عرض السعر." },
      { en: "They put off the delivery again.", ar: "أجلوا التسليم تاني." },
      { en: "Can you sort it out today?", ar: "تقدر تحلها النهاردة؟" }
    ],
    trap: "[[put off it]] غلط؛ الضمير بييجي قبل الحرف: [[put it off]]. و[[follow up the quote]] ناقصة [[on]] في المعنى ده."
  },
  pron: {
    intro: "الاستماع هنا كلام شغل مليان أفعال مركبة. الحرف بيلتصق بالفعل في النطق.",
    points: [
      { ar: "[[follow up on]] بتتقال كلمة واحدة: «فولو أب أون».", en: "follow up on the quote", say: "I'll follow up on the quote." },
      { ar: "[[sort it out]] الحروف بتختفي: «سورتِت أون».", en: "sort it out", say: "Can you sort it out?" }
    ]
  },
  wordsIntro: "أفعال مركبة بتتكرر كل يوم:",
  vocab: [
    { en: "pin down", ar: "يحدد بدقة", use: "[[we pinned down the scope]].", trap: "مش معناها يمسك بالعافية.", wrong: "We pinned down the scope and it became bigger.", right: "We pinned down the scope to three screens." },
    { en: "drag on", ar: "يتطول", use: "[[the meeting dragged on]].", trap: "مش معناها يسحب حاجة.", wrong: "He dragged on the file to the folder.", right: "The meeting dragged on for two hours." },
    { en: "show up", ar: "يحضر", use: "[[he showed up late]].", trap: "مش معناها يظهر في صورة.", wrong: "He showed up in the photo.", right: "He showed up ten minutes late." },
    { en: "run through", ar: "يستعرض سريعًا", use: "[[let me run through the steps]].", trap: "مش الجري الفعلي.", wrong: "I ran through the corridor quickly.", right: "Let me run through the steps." },
    { en: "wrap up", ar: "ينهي", use: "[[let's wrap up the call]].", trap: "مش معناها يلف هدية في سياق الاجتماع.", wrong: "We wrapped up the gift before the meeting.", right: "Let's wrap up the call in five minutes." }
  ],
  chunksIntro: "جمل الأفعال المركبة:",
  chunks: [
    { en: "follow up on ...", ar: "يتابع ...", use: "لمتابعة إيميل أو عرض.", trap: "[[on]] مش [[with]] في السياق ده.", wrong: "I'll follow up with the quote.", right: "I'll follow up on the quote." },
    { en: "put off", ar: "يأجل", use: "لتأجيل اجتماع أو تسليم.", trap: "الضمير قبل الحرف.", wrong: "They put off it again.", right: "They put it off again." },
    { en: "sort out", ar: "يحل / يرتب", use: "لحل مشكلة صغيرة: [[I'll sort it out]].", trap: "مش [[sort]] بس.", wrong: "I'll sort it the problem.", right: "I'll sort out the problem." },
    { en: "look into", ar: "يبحث في", use: "لما تحتاج تحقيق: [[I'll look into it]].", trap: "مش [[look for]].", wrong: "I'll look for it and reply today.", right: "I'll look into it and reply today." },
    { en: "get back to you", ar: "أرد عليك", use: "لوعد بالرد بعد بحث.", trap: "مش [[get back you]].", wrong: "I'll get back you tomorrow.", right: "I'll get back to you tomorrow." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 36 ---------- */
window.DAY_EXPLAIN[36] = {
  gram: {
    title: "الرأي المتوازن: [[On balance, ...]]",
    intro: "في مستوى أعلى، الجملة المطلقة بتضعف موقفك. اللي بيقوّيه إنك تحدد وتوازن: في الغالب، وإلى حد ما، ومع ذلك.",
    rules: [
      "[[On balance, it was the right call]] · [[on balance]] = في المحصلة بعد وزن الحجج.",
      "[[whereas]] بتربط تناقض بين جملتين: [[He prefers design, whereas she prefers site work]]. مش [[while that]].",
      "التحفظ (hedging) بمعنى التخفيف: [[in most cases]], [[tends to]], [[arguably]] · بدل [[always]] و[[never]].",
      "[[That said, ...]] = ومع ذلك، لتقديم الاعتراض بعد قبول جزئي."
    ],
    ex: [
      { en: "On balance, it was the right call.", ar: "في المحصلة، كان القرار الصح." },
      { en: "He prefers design, whereas she prefers site work.", ar: "هو بيفضل التصميم، في حين إنها بتفضل الموقع." },
      { en: "In most cases, this approach works.", ar: "في أغلب الحالات، الطريقة دي بتنجح." }
    ],
    trap: "[[This always works]] جملة مطلقة وبتتقرأ كعدم خبرة. و[[whereas that]] مش موجودة؛ [[whereas]] لوحدها كفاية."
  },
  pron: {
    intro: "الاستماع هنا رأي متوازن. لاحظ كلمات التخفيف اللي بتسبق الحكم.",
    points: [
      { ar: "[[On balance]] بتتقال بوقفة صغيرة بعدها: «أون بالانس،».", en: "On balance, it was right.", say: "On balance, it was the right call." },
      { ar: "[[whereas]] بضغط على [[where]]: «ويراز».", en: "whereas", say: "He prefers design, whereas she prefers site work." }
    ]
  },
  wordsIntro: "كلمات التحفظ والموازنة:",
  vocab: [
    { en: "arguably", ar: "يمكن القول إن", use: "[[arguably the best option]].", trap: "مش معناها «بجدال»؛ دي تحفظ بمعنى «يمكن القول».", wrong: "Arguably, I was arguing with him.", right: "This is arguably the safest option." },
    { en: "tends to", ar: "يميل إلى", use: "[[costs tend to rise]].", trap: "مش معناها دايماً.", wrong: "Costs tends to rise every time.", right: "Costs tend to rise in December." },
    { en: "uneven", ar: "غير متساوٍ", use: "[[the results are uneven]].", trap: "مش معناها غريب.", wrong: "The results are uneven and strange.", right: "The results are uneven across the two sites." },
    { en: "whereas", ar: "في حين أن", use: "للتناقض بين جملتين.", trap: "مش [[whereas that]].", wrong: "He likes design, whereas that she likes site.", right: "He likes design, whereas she likes site work." },
    { en: "on balance", ar: "في المحصلة", use: "لقفل رأي متوازن.", trap: "مش [[in balance]] في السياق ده.", wrong: "In balance, it was right.", right: "On balance, it was the right call." }
  ],
  chunksIntro: "جمل الرأي المتوازن:",
  chunks: [
    { en: "I would argue that ...", ar: "أنا أميل للقول إن ...", use: "لتقديم رأي بتحفظ.", trap: "مش [[I argue that]] في السياق المهني.", wrong: "I argue that the design is wrong.", right: "I would argue that the design is too tight." },
    { en: "That said, ...", ar: "ومع ذلك ...", use: "لتقديم اعتراض بعد قبول.", trap: "مش [[That says]].", wrong: "That says, the cost is high.", right: "That said, the cost is high." },
    { en: "To some extent ...", ar: "إلى حد ما ...", use: "لتخفيف الحكم.", trap: "مش [[To some extends]].", wrong: "To some extends, I agree.", right: "To some extent, I agree." },
    { en: "It depends on how you look at it.", ar: "ده بيعتمد على زاوية النظر", use: "لما الإجابة مش واحدة.", trap: "[[depends]] بالـ s.", wrong: "It depend how you look at it.", right: "It depends on how you look at it." },
    { en: "On balance, ...", ar: "في المحصلة ...", use: "لقفل رأي.", trap: "مش [[In balance]].", wrong: "In balance, we should wait.", right: "On balance, we should wait." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 37 ---------- */
window.DAY_EXPLAIN[37] = {
  gram: {
    title: "إدارة اجتماع: [[We agreed to ...]]",
    intro: "إدارة الاجتماع مش كلام كتير، هي تلات أفعال: تلخيص، وتوزيع، وتأجيل. اللغة بسيطة ومباشرة.",
    rules: [
      "[[We agreed to keep the date]] · [[agree to]] + مصدر (موافقة على فعل). و[[agree on]] + اسم (اتفاق على موضوع): [[we agreed on the date]].",
      "[[Let's take that offline]] · [[take it offline]] = نناقشها بره الاجتماع.",
      "[[The open question is the budget]] · [[open]] صفة قبل الاسم معناها «لسه مفتوح».",
      "[[I'll circulate the minutes]] · [[circulate]] = يوزع، و[[minutes]] = محضر الاجتماع (جمع دايمًا في المعنى ده)."
    ],
    ex: [
      { en: "We agreed to keep the date.", ar: "اتفقنا على الحفاظ على الموعد." },
      { en: "Let's take that offline.", ar: "خلينا نناقش ده بره الاجتماع." },
      { en: "The open question is the budget.", ar: "السؤال المفتوح هو الميزانية." }
    ],
    trap: "[[We agreed keep the date]] ناقصة [[to]]. و[[the opened question]] غلط؛ [[open question]] تعبير جاهز."
  },
  pron: {
    intro: "الاستماع هنا اجتماع طويل. امسك: القرار، والمسؤول، والموعد.",
    points: [
      { ar: "[[minutes]] في سياق الاجتماع بتتنطق «مينتس» عادي، ومش معناها دقايق هنا.", en: "the minutes", say: "I'll circulate the minutes." },
      { ar: "[[take it offline]] بتتقال كوحدة: «تيكِت أوفلاين».", en: "take it offline", say: "Let's take that offline." }
    ]
  },
  wordsIntro: "كلمات إدارة الاجتماع:",
  vocab: [
    { en: "minutes", ar: "محضر الاجتماع", use: "سجل القرارات: [[the minutes are ready]].", trap: "مش الدقايق في السياق ده.", wrong: "The meeting took forty minutes, so I sent the minutes of forty minutes.", right: "I sent the minutes after the meeting." },
    { en: "circulate", ar: "يوزع", use: "[[I'll circulate the draft]].", trap: "مش معناها يدور في مكان.", wrong: "I circulated in the office looking for him.", right: "I'll circulate the draft tomorrow." },
    { en: "action item", ar: "بند تنفيذي", use: "مهمة مع مسؤول وموعد: [[three action items]].", trap: "مش أي بند للنقاش.", wrong: "We discussed the budget as an action item for an hour.", right: "The action item is: Sara sends the BOQ by Thursday." },
    { en: "park it", ar: "يأجله لوقت آخر", use: "لتأجيل بند في الاجتماع: [[let's park it]].", trap: "مش معناها إلغاء.", wrong: "We parked the project and cancelled it.", right: "Let's park it and come back after lunch." },
    { en: "take it offline", ar: "يناقشه خارج الاجتماع", use: "لتفصيل مش مكانه الاجتماع.", trap: "مش معناها إنترنت.", wrong: "We took it offline and the wifi stopped.", right: "Let's take the details offline." }
  ],
  chunksIntro: "جمل إدارة الاجتماع:",
  chunks: [
    { en: "Let's bring it together.", ar: "خلينا نلخص", use: "لبداية التلخيص.", trap: "مش [[Let's bring together it]].", wrong: "Let's bring together it.", right: "Let's bring it together." },
    { en: "We agreed to ...", ar: "اتفقنا على ...", use: "لقرار اتاخد في الاجتماع.", trap: "[[agree to]] + مصدر، [[agree on]] + اسم.", wrong: "We agreed keep the date.", right: "We agreed to keep the date." },
    { en: "The open question is ...", ar: "السؤال المفتوح هو ...", use: "لما فيه نقطة لسه معلقة.", trap: "مش [[the opened question]].", wrong: "The opened question is the budget.", right: "The open question is the budget." },
    { en: "I'll circulate the minutes.", ar: "هوزع محضر الاجتماع", use: "لوعد بعد الاجتماع.", trap: "[[minutes]] هنا محضر.", wrong: "I'll send the minutes in ten minutes.", right: "I'll circulate the minutes this afternoon." },
    { en: "If I've missed anything, reply on the thread.", ar: "لو فاتني حاجة، رد على الإيميل", use: "لقفل المحضر بشكل مفتوح.", trap: "مش [[If I missed anything, reply in the thread]] في السياق الرسمي؛ الاتنين مفهومين بس دي أوضح.", wrong: "If I miss anything, reply me.", right: "If I've missed anything, reply on the thread." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 38 ---------- */
window.DAY_EXPLAIN[38] = {
  gram: {
    title: "استماع سريع: [[What they are not doing is ...]]",
    intro: "المونولوج السريع بيستخدم تراكيب مركزة: جملة كاملة في مكان الفاعل. الشكل ده بيسموه جملة مشقوقة، وبيخلي التركيز على الجزء الأخير.",
    rules: [
      "[[What they are not doing is taking responsibility]] · الجملة اللي بعد [[What]] فاعل، والفعل بعديها [[is]] مفرد دايمًا.",
      "[[The skill that appreciates fastest is judgement]] · [[appreciate]] هنا معناها «تزيد قيمتها»، وبتاخد [[s]] مع [[skill]].",
      "[[Somebody still has to sign the drawing]] · [[has to]] + مصدر، للالتزام.",
      "[[liability]] = المسؤولية القانونية، مختلفة عن [[responsibility]] العامة."
    ],
    ex: [
      { en: "What they are not doing is taking responsibility.", ar: "اللي مش بيعملوه هو تحمل المسؤولية." },
      { en: "The skill that appreciates fastest is judgement.", ar: "أسرع مهارة بتزيد قيمتها هي الحكم المهني." },
      { en: "Somebody still has to sign the drawing.", ar: "لازم حد لسه يوقع على الرسمة." }
    ],
    trap: "[[What they are not doing are taking responsibility]] غلط؛ [[is]] مفرد. و[[appreciate]] بدون s مع [[skill]] غلط."
  },
  pron: {
    intro: "أصعب استماع في الكورس: سرعة طبيعية وموضوع مجرد. امسك الفكرة العامة مش كل كلمة.",
    points: [
      { ar: "في الكلام السريع [[what they are]] بتتحول لـ «وات ذير»، و[[what we are]] لـ «وات وي».", en: "What they are not doing is...", say: "What they are not doing is taking responsibility." },
      { ar: "[[appreciates]] بضغط على [[pre]]: «أبريشيتس».", en: "appreciates", say: "The skill that appreciates fastest is judgement." }
    ]
  },
  wordsIntro: "كلمات الأتمتة والمسؤولية:",
  vocab: [
    { en: "clash detection", ar: "كشف التعارضات", use: "أداة بتلاقي تعارض بين التخصصات: [[clash detection in the model]].", trap: "مش معناها خناقة.", wrong: "There was a clash detection between the two engineers in the meeting.", right: "Clash detection found two ducts in the same space." },
    { en: "drafting", ar: "الرسم والإعداد", use: "شغل الرسم: [[drafting is faster now]].", trap: "مش معناها كتابة مسودة نص بس.", wrong: "I am drafting an email to the client, so I do drafting all day.", right: "Drafting takes less time than it did." },
    { en: "judgement", ar: "الحكم المهني", use: "قرار مبني على خبرة: [[engineering judgement]].", trap: "مش [[judgment]] في الأمريكي؛ الاتنين صح.", wrong: "I used my judgement to measure the cable length exactly.", right: "Cable sizing still needs engineering judgement." },
    { en: "liability", ar: "المسؤولية القانونية", use: "[[who carries the liability?]]", trap: "مش [[reliability]] (الاعتمادية).", wrong: "The software has good liability, so we trust it.", right: "The engineer carries the liability, not the software." },
    { en: "appreciate", ar: "تزيد قيمته", use: "في المال والأصول: [[the asset appreciated]].", trap: "مش معناها «أقدّر» في السياق ده.", wrong: "I appreciate your help, so the house appreciated.", right: "The value of judgement has appreciated." }
  ],
  chunksIntro: "جمل المونولوج:",
  chunks: [
    { en: "What is actually happening is ...", ar: "اللي بيحصل فعلًا هو ...", use: "لتصحيح صورة مغلوطة.", trap: "[[is]] مفرد بعد [[What]].", wrong: "What is actually happening are slower than the headlines.", right: "What is actually happening is slower than the headlines suggest." },
    { en: "Less dramatic than the headlines suggest", ar: "أقل درامية من العناوين", use: "لتخفيف المبالغة.", trap: "مش [[less dramatic that]].", wrong: "It is less dramatic that the headlines say.", right: "It is less dramatic than the headlines suggest." },
    { en: "What they are not doing is ...", ar: "اللي مش بيعملوه هو ...", use: "لتحديد النقطة بالظبط.", trap: "الفعل بعد [[is]] بـ ing في الشكل ده.", wrong: "What they are not doing is take responsibility.", right: "What they are not doing is taking responsibility." },
    { en: "The skill that appreciates fastest is ...", ar: "أسرع مهارة بتزيد قيمتها هي ...", use: "لرأي عن السوق.", trap: "[[appreciates]] بالـ s.", wrong: "The skill that appreciate fastest is judgement.", right: "The skill that appreciates fastest is judgement." },
    { en: "Somebody still has to ...", ar: "لازم حد لسه ...", use: "للنقطة اللي الأتمتة مش هتعملها.", trap: "[[has to]] مش [[have to]] مع [[Somebody]].", wrong: "Somebody still have to sign.", right: "Somebody still has to sign." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 39 ---------- */
window.DAY_EXPLAIN[39] = {
  gram: {
    title: "الإقناع: [[You are right that ...]]",
    intro: "أقوى إقناع بيبدأ بموافقة جزئية. بعدها بتقدم اللي عندك فعلًا. وفيه أداة هنا: [[do]] للتأكيد.",
    rules: [
      "[[You are right that I am early in my career]] · [[right that]] + جملة كاملة، للاعتراف بجزء من الاعتراض.",
      "[[What I do have is delivery experience]] · [[do]] هنا للتأكيد (توكيد الفعل)، مش للسؤال ولا النفي.",
      "[[That is a fair objection]] · [[fair]] صفة، مش [[fairly]].",
      "[[If your concern is X, ...]] · بعد [[if]] مضارع، والنتيجة في الجزء التاني."
    ],
    ex: [
      { en: "You are right that I am early in my career.", ar: "معاك حق إني في بداية مسيرتي." },
      { en: "What I do have is delivery experience.", ar: "اللي عندي فعلًا هو خبرة تسليم." },
      { en: "That is a fair objection.", ar: "ده اعتراض منطقي." }
    ],
    trap: "[[What I have is delivery experience]] صح، بس [[What I do have]] بتأكد أكثر. و[[That is a fairly objection]] غلط؛ الصفة [[fair]]."
  },
  pron: {
    intro: "الاستماع هنا إقناع تحت ضغط. لاحظ إن المتحدث بيعترف قبل ما يعترض.",
    points: [
      { ar: "[[What I do have]] الضغط على [[do]]: «وات أي دو هاف».", en: "What I do have is experience.", say: "What I do have is delivery experience." },
      { ar: "[[fair objection]] بتتقال كوحدة: «فير أوبجكشن».", en: "a fair objection", say: "That is a fair objection." }
    ]
  },
  wordsIntro: "كلمات الإقناع:",
  vocab: [
    { en: "objection", ar: "اعتراض", use: "[[I have one objection]].", trap: "مش معناها رفض نهائي.", wrong: "My objection is that I refuse everything.", right: "My objection is about the timeline." },
    { en: "concede", ar: "يعترف بصحة نقطة", use: "[[I concede that point]].", trap: "مش معناها استسلام كامل.", wrong: "I conceded and cancelled the project.", right: "I concede that point, but the cost remains." },
    { en: "reframe", ar: "يعيد صياغة الإطار", use: "[[let me reframe the question]].", trap: "مش معناها تغيير الموضوع.", wrong: "I reframed the question to avoid answering it.", right: "Let me reframe the question around risk." },
    { en: "trial period", ar: "فترة تجربة", use: "[[a three-month trial period]].", trap: "مش فترة الاختبار في الجامعة.", wrong: "I passed the trial period exam at university.", right: "I offered a three-month trial period." },
    { en: "low risk", ar: "مخاطرة منخفضة", use: "[[a low-risk option]].", trap: "مش [[low risky]].", wrong: "It is a low risky option.", right: "It is a low-risk option for you." }
  ],
  chunksIntro: "جمل الإقناع:",
  chunks: [
    { en: "You are right that ...", ar: "معاك حق إن ...", use: "للاعتراف بجزء من الاعتراض.", trap: "[[that]] + جملة كاملة.", wrong: "You are right that my early career.", right: "You are right that I am early in my career." },
    { en: "What I do have is ...", ar: "اللي عندي فعلًا هو ...", use: "لتحويل النقاش لقوتك.", trap: "[[do]] للتأكيد مش للسؤال.", wrong: "What I do have are delivery experience.", right: "What I do have is delivery experience." },
    { en: "If your concern is ..., ...", ar: "لو قلقك هو ...، ...", use: "للرد على اعتراض محدد.", trap: "بعد [[if]] مضارع.", wrong: "If your concern will be the cost, we can split it.", right: "If your concern is the cost, we can split it." },
    { en: "If I don't hit them, you have lost three months.", ar: "لو محققتهمش، هتكون خسرت ٣ شهور", use: "لتوري المخاطرة الحقيقية برقم.", trap: "مش [[If I will not hit]].", wrong: "If I will not hit them, you lost three months.", right: "If I don't hit them, you have lost three months." },
    { en: "That is a fair objection.", ar: "ده اعتراض منطقي", use: "لاحترام الاعتراض قبل الرد.", trap: "مش [[fairly objection]].", wrong: "That is a fairly objection.", right: "That is a fair objection." }
  ],
  video: { status: "coming" }
};

/* ---------- Day 40 ---------- */
window.DAY_EXPLAIN[40] = {
  gram: {
    title: "الختام: [[What I would bring is ...]]",
    intro: "آخر يوم في الكورس: انترفيو كامل بمستوى C1. اللغة هنا مش تراكيب جديدة، هي تراكيب اتعلمتها بتتقال بثقة وبترتيب: القيمة، والخطة، والاتجاه.",
    rules: [
      "[[What I would bring is reliability]] · [[What]] + جملة + [[is]] + القيمة، والفعل مفرد.",
      "[[I am not there yet, but that is the direction]] · [[not yet]] = لسه، وبتيجي في آخر الجملة.",
      "[[That is where I see myself in two years]] · [[where]] بتربط الزمن بالمكان المجازي.",
      "[[In the first six months, I would want to own a small package end to end]] · [[would want to]] + مصدر، للخطة المؤدبة."
    ],
    ex: [
      { en: "What I would bring is reliability.", ar: "اللي هقدمه هو الاعتمادية." },
      { en: "In the first six months, I would want to own a small package.", ar: "في أول ست شهور، هكون عايز أتولى حزمة صغيرة." },
      { en: "I am not there yet, but that is the direction.", ar: "لسه مش وصلت، بس ده الاتجاه." }
    ],
    trap: "[[I am not there still]] مش طبيعية؛ [[not yet]]. و[[What I would bring are reliability]] غلط؛ [[is]]."
  },
  pron: {
    intro: "آخر استماع: انترفيو كامل بسرعة طبيعية. الهدف تسمع الخطة والاتجاه، مش كل كلمة.",
    points: [
      { ar: "[[What I would bring]] بتتقال سريعة: «وات آيد برينج».", en: "What I would bring is reliability.", say: "What I would bring is reliability." },
      { ar: "[[not there yet]] بتتقال كوحدة بضغط على [[yet]]: «نوت ذير يت».", en: "not there yet", say: "I am not there yet." }
    ]
  },
  wordsIntro: "كلمات الخطة والمسؤولية:",
  vocab: [
    { en: "own a package", ar: "يتولى حزمة عمل كاملة", use: "[[I want to own a package end to end]].", trap: "مش معناها يملك ملكية قانونية.", wrong: "I own the package legally as a shareholder.", right: "I want to own the lighting package end to end." },
    { en: "reliable", ar: "يُعتمد عليه", use: "صفة: [[a reliable engineer]].", trap: "مش [[reliant]] (معتمد على غيره).", wrong: "I am reliant, so you can trust my dates.", right: "I am reliable with dates and drawings." },
    { en: "direction", ar: "اتجاه", use: "[[that is the direction]].", trap: "مش [[direct]] الاسم.", wrong: "That is the direct I want.", right: "That is the direction I want." },
    { en: "end to end", ar: "من البداية للنهاية", use: "[[an end-to-end owner]].", trap: "مش [[end for end]].", wrong: "I worked end for end on the package.", right: "I want to own a package end to end." },
    { en: "scope", ar: "نطاق العمل", use: "[[a clear scope]].", trap: "مش معناها الحجم.", wrong: "The scope of the drawing is A1.", right: "I want to come back with a clear scope." }
  ],
  chunksIntro: "جمل الختام:",
  chunks: [
    { en: "What I would bring is ...", ar: "اللي هقدمه هو ...", use: "لقفل الانترفيو بقيمة.", trap: "[[is]] مع المفرد.", wrong: "What I would bring are reliability.", right: "What I would bring is reliability." },
    { en: "In the first six months, ...", ar: "في أول ست شهور ...", use: "لخطة واضحة.", trap: "مش [[In the six first months]].", wrong: "In the six first months, I will learn.", right: "In the first six months, I would own one package." },
    { en: "I would want to own ...", ar: "هكون عايز أتولى ...", use: "لطموح مؤدب.", trap: "[[would want to]] + مصدر.", wrong: "I would want own a package.", right: "I would want to own a package." },
    { en: "I am not there yet, but that is the direction.", ar: "لسه مش وصلت، بس ده الاتجاه", use: "للصدق مع الطموح.", trap: "[[not yet]] مش [[not still]].", wrong: "I am not there still, but that is the direction.", right: "I am not there yet, but that is the direction." },
    { en: "That is where I see myself.", ar: "ده المكان اللي بشوف نفسي فيه", use: "لقفل الحكاية بالهدف.", trap: "مش [[That is when I see myself]] لو بتتكلم عن دور مش وقت.", wrong: "That is when I see myself in this role.", right: "That is where I see myself in two years." }
  ],
  video: { status: "coming" }
};
