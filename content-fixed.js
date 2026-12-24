window.COURSE_DAYS = (window.COURSE_DAYS || []).concat([
{
  d: 1, lvl: "A1.1", theme: "التعريف بنفسك", themeEn: "Introducing yourself",
  listen: {
    title: "First day at the office",
    note: "الجمل قصيرة وسريعة. اسمع مرة من غير نص، وركّز على الاسم والأرقام بس.",
    text: "Hi, my name is Omar. I work as an engineer in Cairo. I get up at six thirty, and I start work at eight. I like my job, but the traffic is really bad. In the evening, I study English for about thirty minutes. Nice to meet you."
  },
  shadow: [
    "Hi, my name is Omar.",
    "I work as an engineer in Cairo.",
    "Nice to meet you."
  ],
  chunks: [
    { en: "Nice to meet you.", ar: "تشرّفت بمعرفتك.", ex: "Nice to meet you, Mr Hassan." },
    { en: "My name is ...", ar: "اسمي ...", ex: "My name is Mohamed." },
    { en: "I work as a ...", ar: "أنا بشتغل ...", ex: "I work as a developer." },
    { en: "I'm from ...", ar: "أنا من ...", ex: "I'm from Sharqia." },
    { en: "How are you doing?", ar: "إزيك؟ / إيه الأخبار؟", ex: "Hey Ahmed, how are you doing?" }
  ],
  speak: { en: "Introduce yourself for one minute: your name, where you live, and what you do.", ar: "عرّف نفسك في دقيقة: اسمك، انت ساكن فين، وبتشتغل إيه.", sec: 60 },
  vocab: [
    { en: "engineer", ar: "مهندس", ex: "She is an electrical engineer." },
    { en: "developer", ar: "مطوّر برمجيات", ex: "He is a front-end developer." },
    { en: "team", ar: "فريق", ex: "I work with a small team." },
    { en: "project", ar: "مشروع", ex: "This project starts in March." },
    { en: "deadline", ar: "آخر موعد للتسليم", ex: "The deadline is on Thursday." }
  ],
  read: {
    title: "A short introduction",
    text: "Hello. My name is Sara. I am twenty-four years old and I live in Alexandria. I work as a junior developer in a small company. There are six people in my team. I start work at nine in the morning and finish at five. After work, I go to the gym, then I study English for half an hour. I want to work abroad one day.",
    qs: [
      { q: "Where does Sara live?", o: ["Cairo", "Alexandria", "Giza"], a: 1 },
      { q: "How many people are in her team?", o: ["Six", "Four", "Ten"], a: 0 },
      { q: "Why does she study English?", o: ["For school", "To work abroad one day", "For a test"], a: 1 }
    ]
  },
  quiz: [
    { q: "I work ___ a developer. (my job)", o: ["as", "like", "how"], a: 0 },
    { q: "The meeting is ___ Thursday.", o: ["in", "on", "at"], a: 1 },
    { q: "You meet someone for the first time. You say:", o: ["See you later", "Nice to meet you", "How old are you"], a: 1 }
  ]
},
{
  d: 2, lvl: "A1.1", theme: "ساكن فين وبتروح الشغل إزاي", themeEn: "Where you live and how you get to work",
  listen: {
    title: "The commute",
    note: "ركّز على الأرقام والمسافات. مرة من غير نص، ومرة بالنص.",
    text: "I live in Belbeis. It is a small city in Sharqia, about eighty kilometers from Cairo. I take the bus to work, and it takes around an hour. My office is in the city center. There are five people in my team. Some days I work from home."
  },
  shadow: [
    "I live in a small city in Sharqia.",
    "It takes around an hour.",
    "Some days I work from home."
  ],
  chunks: [
    { en: "I live in ...", ar: "أنا ساكن في ...", ex: "I live in Belbeis." },
    { en: "It's about ... from here.", ar: "على بعد حوالي ... من هنا.", ex: "It's about eighty kilometers from here." },
    { en: "It takes around an hour.", ar: "بتاخد حوالي ساعة.", ex: "It takes around an hour by bus." },
    { en: "How long does it take?", ar: "بتاخد وقت قد إيه؟", ex: "How long does it take to get to Cairo?" },
    { en: "I work from home.", ar: "بشتغل من البيت.", ex: "I work from home on Sundays." }
  ],
  speak: { en: "Where do you live, how do you get to work, and how long does it take?", ar: "انت ساكن فين، بتروح الشغل إزاي، وبتاخد وقت قد إيه؟ اتكلم دقيقة.", sec: 60 },
  vocab: [
    { en: "office", ar: "مكتب", ex: "My office is in the city center." },
    { en: "commute", ar: "رحلة الذهاب والعودة للعمل", ex: "My commute takes one hour." },
    { en: "remote work", ar: "شغل عن بُعد", ex: "Remote work saves me two hours a day." },
    { en: "head office", ar: "المقر الرئيسي", ex: "The head office is in Cairo." },
    { en: "site", ar: "موقع العمل / الموقع الهندسي", ex: "I visit the site twice a week." }
  ],
  read: {
    title: "Working in the city",
    text: "Many engineers in Egypt live outside the big cities and travel to work every day. Ahmed lives in Zagazig and works in Cairo. His bus leaves at six in the morning, so he wakes up at five. He says the trip is long, but the rent in Cairo is too expensive. His company gives him two days of remote work every week, so he only travels three days.",
    qs: [
      { q: "Where does Ahmed work?", o: ["Zagazig", "Cairo", "Alexandria"], a: 1 },
      { q: "Why does he travel every day?", o: ["Rent in Cairo is expensive", "He likes buses", "His company has no office"], a: 0 },
      { q: "How many days does he work remotely?", o: ["Three", "Two", "Five"], a: 1 }
    ]
  },
  quiz: [
    { q: "It ___ around an hour to get there.", o: ["takes", "take", "taking"], a: 0 },
    { q: "I live ___ Belbeis.", o: ["at", "in", "on"], a: 1 },
    { q: "Ask about travel time:", o: ["How long does it take?", "How far you go?", "What time it is?"], a: 0 }
  ]
},
{
  d: 3, lvl: "A1.1", theme: "الأرقام والتواريخ والتليفون", themeEn: "Numbers, dates and phone numbers",
  listen: {
    title: "Dates and numbers",
    note: "الأرقام أصعب حاجة في الاستماع. اسمع مرتين وانت بتكتب اللي تسمعه.",
    text: "My phone number is zero one zero, two three four five, six seven eight nine. I was born on the twenty-fifth of August. My last project started on the third of March and finished in June. The interview is on Sunday at ten thirty in the morning."
  },
  shadow: [
    "The interview is on Sunday at ten thirty.",
    "I was born on the twenty-fifth of August.",
    "Can you repeat that, please?"
  ],
  chunks: [
    { en: "Can you repeat that, please?", ar: "ممكن تعيد تاني، لو سمحت؟", ex: "Sorry, can you repeat that, please?" },
    { en: "Was that fifteen or fifty?", ar: "كانت خمسة عشر ولا خمسين؟", ex: "Was that fifteen or fifty thousand?" },
    { en: "My birthday is on ...", ar: "عيد ميلادي في ...", ex: "My birthday is on the twenty-fifth of August." },
    { en: "The deadline is on ...", ar: "آخر موعد التسليم يوم ...", ex: "The deadline is on the third of March." },
    { en: "Let me write that down.", ar: "خليني أكتبها.", ex: "Let me write that down before I forget." }
  ],
  speak: { en: "Say your phone number, your birthday and today's date out loud. Then say when you started your current job.", ar: "قول رقم تليفونك وعيد ميلادك وتاريخ النهاردة بصوت عالي، وبعدين قول امتى بدأت شغلك الحالي.", sec: 60 },
  vocab: [
    { en: "schedule", ar: "جدول المواعيد", ex: "The schedule is tight this week." },
    { en: "deadline", ar: "آخر موعد", ex: "We have a hard deadline on Sunday." },
    { en: "shift", ar: "وردية عمل", ex: "He works the night shift." },
    { en: "overtime", ar: "ساعات إضافية", ex: "I worked overtime last week." },
    { en: "annual leave", ar: "إجازة سنوية", ex: "I have twenty-one days of annual leave." }
  ],
  read: {
    title: "A phone call about an interview",
    text: "Hello, this is Nadia from the HR office. I am calling about your interview. It is on Tuesday, the ninth of December, at nine fifteen in the morning. Please arrive ten minutes early and bring your national ID and a copy of your CV. If you cannot come, call me on zero one two, three four five six, seven eight nine zero.",
    qs: [
      { q: "What time is the interview?", o: ["Nine fifteen", "Nine fifty", "Ten fifteen"], a: 0 },
      { q: "What should he bring?", o: ["A laptop", "His national ID and CV", "A photo"], a: 1 },
      { q: "The interview is on:", o: ["Tuesday", "Thursday", "Sunday"], a: 0 }
    ]
  },
  quiz: [
    { q: "We say the date 3 March as:", o: ["the third of March", "the three of March", "March three"], a: 0 },
    { q: "You did not hear a number. Say:", o: ["Can you repeat that, please?", "What?", "Say again now."], a: 0 },
    { q: "10:30 in the morning is:", o: ["ten thirty", "thirty ten", "ten thirteen"], a: 0 }
  ]
},
{
  d: 4, lvl: "A1.1", theme: "شغلك الحالي (المضارع البسيط)", themeEn: "Your job - present simple",
  listen: {
    title: "What I do at work",
    note: "دي جمل قصيرة بسرعة طبيعية. اسمع وانت بتحاول تمسك الفعل في كل جملة.",
    text: "I work as a full-stack developer. I build web applications with Angular and Node.js. My team has four developers and one designer. Every morning we have a short meeting at ten. I usually finish at six, but sometimes I work late. I like the work, but I want to improve my English."
  },
  shadow: [
    "I work as a full-stack developer.",
    "My team has four developers and one designer.",
    "Every morning we have a short meeting at ten."
  ],
  chunks: [
    { en: "I work as a ...", ar: "أنا بشتغل ...", ex: "I work as a full-stack developer." },
    { en: "I'm responsible for ...", ar: "أنا مسؤول عن ...", ex: "I'm responsible for the front end." },
    { en: "My team has ...", ar: "فريقي فيه ...", ex: "My team has four developers." },
    { en: "We have a short meeting every morning.", ar: "عندنا اجتماع قصير كل صباح.", ex: "We have a short meeting every morning at ten." },
    { en: "I usually finish at ...", ar: "عادةً بخلص ...", ex: "I usually finish at six." }
  ],
  speak: { en: "Describe your job in one minute: what you do, who you work with, and what your day looks like.", ar: "اوصف شغلك في دقيقة: بتعمل إيه، بتشتغل مع مين، ويومك شكله إيه.", sec: 60 },
  vocab: [
    { en: "full-stack", ar: "فول ستاك (فرونت وباك إند)", ex: "He is a full-stack developer." },
    { en: "frontend", ar: "الواجهة الأمامية", ex: "The frontend is built with Angular." },
    { en: "backend", ar: "الخلفية / السيرفر", ex: "The backend uses Node.js and PostgreSQL." },
    { en: "API", ar: "واجهة برمجية بين الأنظمة", ex: "The app calls an API to get the data." },
    { en: "database", ar: "قاعدة بيانات", ex: "We store the users in a database." }
  ],
  read: {
    title: "A junior developer's week",
    text: "Youssef is a junior developer in a software company in Cairo. He works on the front end, mostly with Angular. On Monday his team plans the week. Every morning they have a fifteen-minute meeting where each person says what they did and what they will do next. Youssef writes code, tests it, and sends it for review. On Thursday he fixes the bugs that the testers find.",
    qs: [
      { q: "What does Youssef work on?", o: ["The front end", "The database", "Design"], a: 0 },
      { q: "How long is the morning meeting?", o: ["Fifteen minutes", "One hour", "Five minutes"], a: 0 },
      { q: "What does he do on Thursday?", o: ["Plans the week", "Fixes bugs", "Takes leave"], a: 1 }
    ]
  },
  quiz: [
    { q: "She ___ at nine every day.", o: ["start", "starts", "starting"], a: 1 },
    { q: "This project ___ four phases.", o: ["have", "has", "having"], a: 1 },
    { q: "Choose the correct question.", o: ["What you do?", "What do you do?", "What does you do?"], a: 1 }
  ]
},
{
  d: 5, lvl: "A1.2", theme: "الروتين اليومي", themeEn: "Your daily routine",
  listen: {
    title: "A normal day",
    note: "اسمع وحدد الأفعال اللي بتتكرر. دي أهم كلمات الروتين.",
    text: "On a normal day I wake up at seven. I check my email before breakfast. I start work at nine and take a break at one. In the afternoon I answer messages and fix bugs. I finish around six, then I go to the gym. I go to bed around midnight, and I read for ten minutes before I sleep."
  },
  shadow: [
    "On a normal day I wake up at seven.",
    "I check my email before breakfast.",
    "I go to bed around midnight."
  ],
  chunks: [
    { en: "On a normal day ...", ar: "في اليوم العادي ...", ex: "On a normal day I start at nine." },
    { en: "before / after", ar: "قبل / بعد", ex: "I check my email before breakfast." },
    { en: "I take a break at ...", ar: "باخد بريك ...", ex: "I take a break at one." },
    { en: "I usually ...", ar: "أنا عادةً ...", ex: "I usually finish around six." },
    { en: "around midnight", ar: "حوالي نص الليل", ex: "I go to bed around midnight." }
  ],
  speak: { en: "Walk me through your normal day, from waking up to going to bed.", ar: "احكيلي يومك الطبيعي من الصحيان لحد النوم. دقيقة كاملة.", sec: 60 },
  vocab: [
    { en: "stand-up meeting", ar: "اجتماع يومي قصير للفريق", ex: "We have a stand-up meeting at ten." },
    { en: "sprint", ar: "دورة عمل قصيرة (أسبوعين عادة)", ex: "This sprint ends on Thursday." },
    { en: "task", ar: "مهمة", ex: "I have three tasks today." },
    { en: "bug", ar: "خطأ برمجي", ex: "We found a bug in the login page." },
    { en: "code review", ar: "مراجعة الكود", ex: "My code review is tomorrow." }
  ],
  read: {
    title: "Why routines help",
    text: "Engineers who plan their day finish more work. A simple routine helps: check your messages once, not ten times. Do the hardest task first, when your mind is fresh. Take a short break every ninety minutes. At the end of the day, write three lines about what you finished and what is next. This takes five minutes and saves an hour tomorrow.",
    qs: [
      { q: "When should you do the hardest task?", o: ["At the end of the day", "When your mind is fresh", "After lunch"], a: 1 },
      { q: "How often should you take a break?", o: ["Every ninety minutes", "Every ten minutes", "Never"], a: 0 },
      { q: "What should you write at the end of the day?", o: ["An email to your manager", "Three lines about your work", "A full report"], a: 1 }
    ]
  },
  quiz: [
    { q: "I ___ work at nine.", o: ["start", "starts", "am start"], a: 0 },
    { q: "I check email ___ breakfast.", o: ["before", "after of", "ago"], a: 0 },
    { q: "He ___ to bed late.", o: ["go", "goes", "going"], a: 1 }
  ]
}
]);
window.COURSE_DAYS = (window.COURSE_DAYS || []).concat([
{
  d: 6, lvl: "A1.2", theme: "الوقت والمواعيد", themeEn: "Time and appointments",
  listen: {
    title: "Rescheduling a meeting",
    note: "دي محادثة شغل حقيقية. اسمع مين بيتكلم ومين بيأجل الاجتماع.",
    text: "Hi Karim, it is Mohamed. I am sorry, but I cannot make the meeting at two. Can we move it to four? I have a site visit at one and it usually takes two hours. Four is fine for me, and I will send you the agenda before the call. Thanks, and sorry for the change."
  },
  shadow: [
    "Can we move it to four?",
    "Four is fine for me.",
    "I will send you the agenda before the call."
  ],
  chunks: [
    { en: "Can we move it to ...?", ar: "ممكن نأجلها لـ ...؟", ex: "Can we move it to four?" },
    { en: "That works for me.", ar: "ده ينفع معايا.", ex: "Tuesday at ten works for me." },
    { en: "I'm sorry, I can't make it.", ar: "معلش، مش هقدر أجي.", ex: "I'm sorry, I can't make it at two." },
    { en: "I'll send it before the call.", ar: "هبعتها قبل المكالمة.", ex: "I'll send the file before the call." },
    { en: "Does that still work for you?", ar: "لسه ده مناسب ليك؟", ex: "We moved it to four. Does that still work for you?" }
  ],
  speak: { en: "You cannot attend a meeting at 2 PM. Call your manager and ask to move it, then explain why.", ar: "مش هتقدر تحضر اجتماع الساعة ٢. اتصل بمديرك، اطلب تأجيله، واشرح السبب. دقيقة.", sec: 60 },
  vocab: [
    { en: "agenda", ar: "جدول أعمال الاجتماع", ex: "I sent the agenda this morning." },
    { en: "attend", ar: "يحضر", ex: "I can't attend the meeting." },
    { en: "postpone", ar: "يأجل", ex: "We postponed the meeting to Sunday." },
    { en: "on time", ar: "في الميعاد", ex: "Please be on time." },
    { en: "reschedule", ar: "يعيد تحديد الموعد", ex: "Can we reschedule to Thursday?" }
  ],
  read: {
    title: "Meeting rules that save time",
    text: "Most meetings are longer than they need to be. Three rules help. First, send the agenda one day before, so people come ready. Second, start on time even if someone is late. Third, finish with clear actions: who does what, and by when. If there is no agenda, ask for one. If there is no clear action, the meeting was probably an email.",
    qs: [
      { q: "When should you send the agenda?", o: ["One day before", "One hour before", "After the meeting"], a: 0 },
      { q: "What should a meeting finish with?", o: ["A coffee break", "Clear actions and owners", "A long summary"], a: 1 },
      { q: "If there is no clear action, the meeting was probably:", o: ["useful", "an email", "too short"], a: 1 }
    ]
  },
  quiz: [
    { q: "The meeting is ___ 2 PM.", o: ["in", "at", "on"], a: 1 },
    { q: "We need to ___ the meeting to Sunday.", o: ["postpone", "attend", "agenda"], a: 0 },
    { q: "Polite way to say no to a time:", o: ["I can't make it at two.", "No, two is bad.", "Two impossible."], a: 0 }
  ]
},
{
  d: 7, lvl: "A1.2", theme: "أقدر أعمل إيه (Can / Can't)", themeEn: "Skills - can and can't",
  listen: {
    title: "Talking about skills",
    note: "ركّز على can و can't. النفي أسرع في الكلام، فخد بالك.",
    text: "I can build a full web application on my own, from the database to the interface. I can also read electrical drawings and design lighting layouts in DIALux. I can't speak English fluently yet, and I can't work with Revit, but I am learning. I learn fast when I have a real project."
  },
  shadow: [
    "I can build a full web application on my own.",
    "I can't speak English fluently yet.",
    "I learn fast when I have a real project."
  ],
  chunks: [
    { en: "I can ... / I can't ...", ar: "أنا أقدر ... / مش أقدر ...", ex: "I can read drawings, but I can't use Revit yet." },
    { en: "I'm good at ...", ar: "أنا شاطر في ...", ex: "I'm good at solving problems." },
    { en: "I'm learning ...", ar: "بتعلم ...", ex: "I'm learning Revit at the moment." },
    { en: "I have experience in ...", ar: "عندي خبرة في ...", ex: "I have experience in Angular and Node.js." },
    { en: "not yet", ar: "لسه (مش بعد)", ex: "I can't speak fluently yet." }
  ],
  speak: { en: "Say three things you can do well, one thing you cannot do yet, and how you are fixing it.", ar: "قول ٣ حاجات بتعرف تعملهم كويس، وحاجة واحدة لسه مش بتعرفها، وبتصلحها إزاي. دقيقة.", sec: 60 },
  vocab: [
    { en: "skill", ar: "مهارة", ex: "Communication is a skill." },
    { en: "experience", ar: "خبرة", ex: "I have two years of experience." },
    { en: "familiar with", ar: "على معرفة بـ", ex: "I'm familiar with Git and Docker." },
    { en: "proficient", ar: "متقن", ex: "I'm proficient in Angular." },
    { en: "willing to learn", ar: "مستعد أتعلم", ex: "I'm willing to learn Revit." }
  ],
  read: {
    title: "Skills employers check",
    text: "When a company hires a junior engineer, they do not expect everything. They check three things: can you do the basic work, can you learn, and can you communicate. A candidate who says I do not know this yet, but I learned something similar in two weeks is stronger than one who pretends to know everything. Honesty plus a fast learning story wins interviews.",
    qs: [
      { q: "What do employers check?", o: ["Basic work, learning, communication", "Only grades", "Only English"], a: 0 },
      { q: "Which answer is stronger?", o: ["I know everything", "I don't know this yet, but I learned something similar fast", "I never tried"], a: 1 },
      { q: "What wins interviews?", o: ["Honesty plus a learning story", "Long answers", "Big words"], a: 0 }
    ]
  },
  quiz: [
    { q: "I ___ use Revit yet.", o: ["can't", "don't can", "not can"], a: 0 },
    { q: "She ___ speak three languages.", o: ["can", "cans", "can to"], a: 0 },
    { q: "Choose the natural sentence:", o: ["I have experience in Angular.", "I have experience for Angular.", "I experience Angular."], a: 0 }
  ]
},
{
  d: 8, lvl: "A1.2", theme: "الماضي: شغلي اللي فات", themeEn: "Past simple - your last job",
  listen: {
    title: "My last job",
    note: "دي أسرع شوية. الأفعال في الماضي هي المفتاح.",
    text: "Before this job, I worked in a small company for two years. I started as a junior developer and I learned Angular there. I built three internal systems and I fixed hundreds of bugs. The team was small, so I did everything: the interface, the API, and the database. It was hard, but I learned a lot, and I met some very good engineers."
  },
  shadow: [
    "I worked in a small company for two years.",
    "The team was small, so I did everything.",
    "It was hard, but I learned a lot."
  ],
  chunks: [
    { en: "Before this job, I worked ...", ar: "قبل الشغل ده، اشتغلت ...", ex: "Before this job, I worked in a startup." },
    { en: "I started as a ...", ar: "بدأت كـ ...", ex: "I started as a junior developer." },
    { en: "I was responsible for ...", ar: "كنت مسؤول عن ...", ex: "I was responsible for the front end." },
    { en: "It was hard, but I learned a lot.", ar: "كان صعب، بس اتعلمت كتير.", ex: "The first year was hard, but I learned a lot." },
    { en: "I left because ...", ar: "سِبت الشغل عشان ...", ex: "I left because I wanted a bigger team." }
  ],
  speak: { en: "Tell me about your last job: what you did, what you learned, and why you are leaving.", ar: "احكي عن شغلك اللي فات: عملت إيه، اتعلمت إيه، وليه بتسيبه. دقيقة.", sec: 60 },
  vocab: [
    { en: "joined", ar: "انضممت", ex: "I joined the company in 2024." },
    { en: "resigned", ar: "استقلت", ex: "He resigned last month." },
    { en: "notice period", ar: "مدة الإخطار قبل ترك العمل", ex: "My notice period is one week." },
    { en: "handover", ar: "تسليم الشغل", ex: "I finished the handover yesterday." },
    { en: "team lead", ar: "قائد الفريق", ex: "My team lead helped me a lot." }
  ],
  read: {
    title: "Why people leave jobs",
    text: "A survey of junior engineers found three common reasons for leaving a job: no learning, low pay, and a manager who does not explain decisions. Most people said they would stay for less money if they were learning. When you answer why did you leave in an interview, keep it short and positive. Talk about what you want next, not what was wrong before.",
    qs: [
      { q: "What are common reasons for leaving?", o: ["No learning, low pay, a bad manager", "Long holidays", "Big teams"], a: 0 },
      { q: "What would many people accept for learning?", o: ["Less money", "Longer hours only", "Nothing"], a: 0 },
      { q: "In an interview, talk about:", o: ["What was wrong before", "What you want next", "Your old manager"], a: 1 }
    ]
  },
  quiz: [
    { q: "I ___ three systems last year.", o: ["build", "built", "building"], a: 1 },
    { q: "The team ___ small last year.", o: ["was", "were", "is"], a: 0 },
    { q: "My notice period ___ one week.", o: ["is", "are", "have"], a: 0 }
  ]
},
{
  d: 9, lvl: "A2.1", theme: "التعليم والجامعة", themeEn: "Education and university",
  listen: {
    title: "My degree",
    note: "اسمع للمرة الأولى وبعدين اكتب اللي فهمته في سطر.",
    text: "I studied computer and information engineering at Zagazig University. I graduated in 2025 with a good grade. My graduation project was a mobile application for managing maintenance requests. I also took courses outside the university: a BIM course, a lighting design course, and a distribution training at the electricity company."
  },
  shadow: [
    "I studied computer and information engineering.",
    "I graduated in 2025.",
    "I also took courses outside the university."
  ],
  chunks: [
    { en: "I studied ... at ...", ar: "درست ... في ...", ex: "I studied engineering at Zagazig University." },
    { en: "I graduated in ...", ar: "اتخرجت في ...", ex: "I graduated in 2025." },
    { en: "My graduation project was ...", ar: "مشروع التخرج بتاعي كان ...", ex: "My graduation project was a mobile app." },
    { en: "I also took courses in ...", ar: "خدت كمان كورسات في ...", ex: "I also took courses in BIM and lighting." },
    { en: "That gave me a good base in ...", ar: "ده أداني أساس كويس في ...", ex: "That gave me a good base in programming." }
  ],
  speak: { en: "Describe your education and training in one minute: your degree, your project, and the courses that matter for this job.", ar: "احكي عن تعليمك وتدريبك في دقيقة: شهادتك، مشروعك، والكورسات المهمة للوظيفة.", sec: 60 },
  vocab: [
    { en: "degree", ar: "شهادة جامعية", ex: "I have a degree in engineering." },
    { en: "graduated", ar: "تخرّج", ex: "I graduated in 2025." },
    { en: "major", ar: "التخصص", ex: "My major is computer engineering." },
    { en: "training", ar: "تدريب", ex: "I did a training at the electricity company." },
    { en: "certificate", ar: "شهادة إتمام", ex: "I have a BIM certificate." }
  ],
  read: {
    title: "Courses vs degrees",
    text: "In engineering, a degree opens the door, but courses decide the job. A fresh graduate with a Revit course and one real drawing gets interviews faster than one with only a high grade. Employers look for proof: a drawing, a project, a small application. Keep a folder with your best three pieces of work and bring a link to it in every application.",
    qs: [
      { q: "What opens the door?", o: ["A degree", "A course", "A reference"], a: 0 },
      { q: "What decides the job?", o: ["Courses and proof of work", "The grade only", "The university name"], a: 0 },
      { q: "What should you keep?", o: ["Three pieces of your best work", "All your exams", "A long CV"], a: 0 }
    ]
  },
  quiz: [
    { q: "I ___ from Zagazig University in 2025.", o: ["graduate", "graduated", "graduating"], a: 1 },
    { q: "My degree is ___ computer engineering.", o: ["in", "on", "at"], a: 0 },
    { q: "Which is correct?", o: ["I taked a BIM course last year.", "I took a BIM course last year.", "I took a course of BIM last year."], a: 1 }
  ]
},
{
  d: 10, lvl: "A2.1", theme: "الـ Tech stack بتاعك", themeEn: "Your tech stack",
  listen: {
    title: "Explaining a stack",
    note: "كلمات تقنية كتير. متحاولش تفهم كل كلمة، امسك الشكل العام.",
    text: "Our stack is simple. The front end is Angular with TypeScript. The backend is Node.js with Express, and we use PostgreSQL for the database. We use Directus as a headless CMS when the client needs content management. Everything runs in Docker, and we deploy to a server with Git and a CI pipeline. Authentication is JWT."
  },
  shadow: [
    "The front end is Angular with TypeScript.",
    "We use PostgreSQL for the database.",
    "Everything runs in Docker."
  ],
  chunks: [
    { en: "We use ... for ...", ar: "بنستخدم ... في ...", ex: "We use PostgreSQL for the database." },
    { en: "The front end is built with ...", ar: "الواجهة مبنية بـ ...", ex: "The front end is built with Angular." },
    { en: "It runs on ...", ar: "بيشتغل على ...", ex: "It runs on a Linux server." },
    { en: "I'm comfortable with ...", ar: "أنا مرتاح في استخدام ...", ex: "I'm comfortable with Git and Docker." },
    { en: "We deploy to ...", ar: "بنعمل deploy على ...", ex: "We deploy to a staging server first." }
  ],
  speak: { en: "Explain your stack to a non-technical manager in one minute: what each part does and why you chose it.", ar: "اشرح الـ stack بتاعك لمدير مش تقني في دقيقة: كل جزء بيعمل إيه وليه اخترتوه.", sec: 60 },
  vocab: [
    { en: "deploy", ar: "ينشر التطبيق على السيرفر", ex: "We deploy every Thursday." },
    { en: "repository", ar: "مستودع الكود", ex: "Push your branch to the repository." },
    { en: "endpoint", ar: "نقطة نهاية في الـ API", ex: "This endpoint returns the user list." },
    { en: "authentication", ar: "التحقق من هوية المستخدم", ex: "Authentication uses JWT tokens." },
    { en: "staging", ar: "بيئة اختبار قبل الإنتاج", ex: "Test it on staging first." }
  ],
  read: {
    title: "What a stack interview sounds like",
    text: "Interviewer: What do you use for the front end? Candidate: Angular with TypeScript. Interviewer: Why Angular and not React? Candidate: The team already used Angular, and it gives us structure for large forms, which is most of our work. Interviewer: And the backend? Candidate: Node.js with PostgreSQL. We keep the API simple and document every endpoint.",
    qs: [
      { q: "What does the candidate use for the front end?", o: ["React", "Angular with TypeScript", "Vue"], a: 1 },
      { q: "Why Angular?", o: ["Team used it and it structures large forms", "It is faster", "It is new"], a: 0 },
      { q: "What database do they use?", o: ["MongoDB", "MySQL", "PostgreSQL"], a: 2 }
    ]
  },
  quiz: [
    { q: "We use Docker ___ deployment.", o: ["for", "to", "at"], a: 0 },
    { q: "The app ___ on a Linux server.", o: ["runs", "run", "running"], a: 0 },
    { q: "The opposite of front end is:", o: ["backend", "database", "design"], a: 0 }
  ]
}
]);
window.COURSE_DAYS = (window.COURSE_DAYS || []).concat([
{
  d: 11, lvl: "A2.1", theme: "تسأل أسئلة", themeEn: "Asking questions",
  listen: {
    title: "Questions in a meeting",
    note: "الأسئلة اللي إجابتها بـ yes أو no الصوت بيرتفع في آخرها، وأسئلة wh زي اللي في النص ده الصوت بينزل في الآخر. اسمع اللحن مش الكلمات بس.",
    text: "Sorry, I have a few questions. When do we need this finished? Who is checking the drawings? What happens if the client changes the plan? And how much time do we have for testing? I want to be clear before I start, so I do not build the wrong thing."
  },
  shadow: [
    "When do we need this finished?",
    "Who is checking the drawings?",
    "I want to be clear before I start."
  ],
  chunks: [
    { en: "Sorry, I have a question.", ar: "معلش، عندي سؤال.", ex: "Sorry, I have a question about the deadline." },
    { en: "When do we need this finished?", ar: "لازم ده يخلص امتى؟", ex: "When do we need this finished?" },
    { en: "Who is responsible for ...?", ar: "مين المسؤول عن ...؟", ex: "Who is responsible for testing?" },
    { en: "What happens if ...?", ar: "بيحصل إيه لو ...؟", ex: "What happens if the client changes the plan?" },
    { en: "Just to be clear, ...", ar: "عشان أكون فاهم صح ...", ex: "Just to be clear, the deadline is Thursday, right?" }
  ],
  speak: { en: "Ask three questions about a new project you just received: the deadline, who owns each part, and what happens if something changes.", ar: "اسأل ٣ أسئلة عن مشروع جديد: الموعد، مين مسؤول عن كل جزء، وبيحصل إيه لو حاجة اتغيرت. دقيقة.", sec: 60 },
  vocab: [
    { en: "requirement", ar: "متطلب", ex: "The client added a new requirement." },
    { en: "clarify", ar: "يوضح", ex: "Can you clarify this point?" },
    { en: "assumption", ar: "افتراض", ex: "That is a wrong assumption." },
    { en: "scope", ar: "نطاق العمل", ex: "This is outside the scope." },
    { en: "approval", ar: "موافقة", ex: "We need the client's approval." }
  ],
  read: {
    title: "Ask early, not late",
    text: "Most project problems start with a question nobody asked in the first week. If you are not sure what the client wants, ask on day one. Write the answer in an email so everyone sees the same words. A five-minute question on Monday saves two weeks of rework in April. Asking is not weakness. It is the cheapest form of risk management.",
    qs: [
      { q: "When should you ask unclear questions?", o: ["In the first week", "At the end", "After the client complains"], a: 0 },
      { q: "Why write the answer in an email?", o: ["So everyone sees the same words", "To look busy", "Because email is fast"], a: 0 },
      { q: "Asking questions is:", o: ["weakness", "risk management", "a waste of time"], a: 1 }
    ]
  },
  quiz: [
    { q: "___ is responsible for testing?", o: ["Who", "Whom", "What"], a: 0 },
    { q: "___ do we need this finished?", o: ["When", "Who", "Which"], a: 0 },
    { q: "Polite question opener:", o: ["Sorry, I have a question.", "Hey, answer me.", "You did not explain."], a: 0 }
  ]
},
{
  d: 12, lvl: "A2.1", theme: "على التليفون", themeEn: "On the phone",
  listen: {
    title: "A bad phone line",
    note: "المكالمات أصعب من الفيديو. اسمع مرة واحدة بس وحاول تجمع المعنى.",
    text: "Hello? Hi, can you hear me? Sorry, the line is not very good. Could you speak a little slower, please? And could you repeat the address? Was it number fifteen or fifty? Okay, got it. Sorry, one more time, how do you spell your name? M-A-H-M-O-U-D. Thank you. I will send you an email after this call."
  },
  shadow: [
    "Could you speak a little slower, please?",
    "Sorry, could you repeat that?",
    "I will send you an email after this call."
  ],
  chunks: [
    { en: "Can you hear me?", ar: "بتسمعني؟", ex: "Hello, can you hear me now?" },
    { en: "Could you speak a little slower, please?", ar: "ممكن تتكلم أهدى شوية؟", ex: "Sorry, could you speak a little slower, please?" },
    { en: "Could you repeat that?", ar: "ممكن تعيد تاني؟", ex: "Sorry, could you repeat the last part?" },
    { en: "How do you spell that?", ar: "بتتهجى إزاي؟", ex: "How do you spell your family name?" },
    { en: "Let me confirm: ...", ar: "خليني أتأكد: ...", ex: "Let me confirm: Sunday at ten, right?" }
  ],
  speak: { en: "Role-play a bad phone call: introduce yourself, say you cannot hear well, ask for the address again, and confirm it.", ar: "مثّل مكالمة وحشة: عرّف نفسك، قول مش سامع كويس، اطلب العنوان تاني، وأكده. دقيقة.", sec: 60 },
  vocab: [
    { en: "line", ar: "خط التليفون", ex: "The line is bad." },
    { en: "spell", ar: "يتهجى", ex: "Could you spell that?" },
    { en: "hold on", ar: "استنى لحظة", ex: "Hold on, let me check." },
    { en: "call back", ar: "يعاود الاتصال", ex: "I will call you back in five minutes." },
    { en: "voicemail", ar: "رسالة صوتية", ex: "I left a voicemail." }
  ],
  read: {
    title: "Phone English for engineers",
    text: "On the phone you lose faces and lips, so you lose half the information. Native speakers reduce words: could you becomes couldja, what are you becomes watcha. Do not try to catch every word. Catch the numbers, names and actions. If you miss something, say so immediately, not at the end of the call. Then send a short email with the points you understood, so the other person can correct you in writing.",
    qs: [
      { q: "Why is phone English harder?", o: ["You lose faces and lips", "People speak quietly", "Lines are always bad"], a: 0 },
      { q: "What should you catch first?", o: ["Every word", "Numbers, names and actions", "The grammar"], a: 1 },
      { q: "If you miss something, say so:", o: ["At the end of the call", "Immediately", "Never"], a: 1 }
    ]
  },
  quiz: [
    { q: "___ you repeat that, please?", o: ["Could", "Are", "Do"], a: 0 },
    { q: "The line ___ not very good.", o: ["is", "are", "be"], a: 0 },
    { q: "You did not understand. Say:", o: ["Sorry, I did not catch that.", "What you said?", "Repeat."], a: 0 }
  ]
},
{
  d: 13, lvl: "A2.2", theme: "الإيميل واللباقة", themeEn: "Email and polite phrases",
  listen: {
    title: "A short professional email",
    note: "ده إيميل بيتقري بصوت عالي. اسمع ترتيب الجمل.",
    text: "Dear Mr Hassan, thank you for your time yesterday. I am writing to confirm that I will start on the first of January. I have attached my documents and the signed contract. Please let me know if you need anything else from me. I look forward to working with your team. Best regards, Mohamed Nashat."
  },
  shadow: [
    "Thank you for your time yesterday.",
    "Please let me know if you need anything else.",
    "I look forward to working with your team."
  ],
  chunks: [
    { en: "I am writing to ...", ar: "بكتبلك بخصوص ...", ex: "I am writing to confirm the meeting." },
    { en: "Please find attached ...", ar: "مرفق ليك ...", ex: "Please find attached my CV." },
    { en: "Let me know if you need anything else.", ar: "قولي لو محتاج أي حاجة تانية.", ex: "Let me know if you need anything else." },
    { en: "I look forward to hearing from you.", ar: "في انتظار ردك.", ex: "I look forward to hearing from you." },
    { en: "Best regards,", ar: "مع أطيب التحيات،", ex: "Best regards, Mohamed." }
  ],
  speak: { en: "Say an email out loud: thank someone for an interview, confirm one detail, and ask for the next step.", ar: "قول إيميل بصوت عالي: اشكر حد على انترفيو، أكد تفصيلة، واسأل عن الخطوة الجاية. دقيقة.", sec: 60 },
  vocab: [
    { en: "attached", ar: "مرفق", ex: "The file is attached." },
    { en: "confirm", ar: "يؤكد", ex: "Please confirm the time." },
    { en: "follow up", ar: "يتابع", ex: "I will follow up next week." },
    { en: "regards", ar: "تحياتي", ex: "Best regards, Ahmed." },
    { en: "available", ar: "متاح", ex: "I am available on Sunday." }
  ],
  read: {
    title: "The follow-up email that works",
    text: "After an interview, send one short email within twenty-four hours. Thank them for the time, mention one thing you discussed, and repeat one reason you fit the role. Keep it under five lines. Do not ask about salary. If they said they would reply in a week, wait a week, then send one polite follow-up. Two messages are professional. Five are a problem.",
    qs: [
      { q: "When should you send the thank-you email?", o: ["Within 24 hours", "After two weeks", "Never"], a: 0 },
      { q: "How long should it be?", o: ["Under five lines", "One page", "Three paragraphs"], a: 0 },
      { q: "How many follow-ups are professional?", o: ["One after the promised time", "Five", "Every day"], a: 0 }
    ]
  },
  quiz: [
    { q: "Please find the file ___.", o: ["attached", "attach", "attaching"], a: 0 },
    { q: "I look forward ___ hearing from you.", o: ["to", "for", "at"], a: 0 },
    { q: "Best way to close a work email:", o: ["Best regards", "Bye", "Thanks a lot man"], a: 0 }
  ]
},
{
  d: 14, lvl: "A2.2", theme: "تحكي عن مهمة عملتها", themeEn: "Describing a task you did",
  listen: {
    title: "A feature I built",
    note: "دي إجابة انترفيو نموذجية. لاحظ الترتيب: المشكلة، الحل، النتيجة.",
    text: "Last month I built a dashboard for the operations team. The problem was simple: they were checking five spreadsheets every morning. I built one page that pulls the data from our API and shows the numbers in one table. It took me about two weeks. Now they check one screen, and the report that took an hour takes two minutes."
  },
  shadow: [
    "The problem was simple.",
    "It took me about two weeks.",
    "Now they check one screen.",
    "The report that took an hour takes two minutes."
  ],
  chunks: [
    { en: "The problem was ...", ar: "المشكلة كانت ...", ex: "The problem was simple." },
    { en: "So I built ...", ar: "فبنيت ...", ex: "So I built one page that shows everything." },
    { en: "It took me about two weeks.", ar: "خدت مني حوالي أسبوعين.", ex: "It took me about two weeks to finish." },
    { en: "As a result, ...", ar: "ونتيجة لكده ...", ex: "As a result, the report takes two minutes." },
    { en: "The result was ...", ar: "النتيجة كانت ...", ex: "The result was a faster morning check." }
  ],
  speak: { en: "Describe one task you finished: the problem, what you did, how long it took, and the result.", ar: "احكي عن مهمة خلصتها: المشكلة، عملت إيه، خدت وقت قد إيه، والنتيجة. دقيقة.", sec: 60 },
  vocab: [
    { en: "dashboard", ar: "لوحة معلومات", ex: "The dashboard shows sales by day." },
    { en: "workflow", ar: "سير العمل", ex: "We changed the approval workflow." },
    { en: "manual", ar: "يدوي", ex: "This process was manual before." },
    { en: "automate", ar: "يأتمت", ex: "We automated the report." },
    { en: "save time", ar: "يوفر وقت", ex: "The tool saves two hours a day." }
  ],
  read: {
    title: "How to tell a work story",
    text: "A good work story has four parts and takes ninety seconds. Situation: where you worked and what the problem was. Task: what you were asked to do. Action: the steps you took, with the tools you used. Result: what changed, with a number if you have one. Do not start with your whole history. Start with the problem. Interviewers remember problems and numbers, not job titles.",
    qs: [
      { q: "How many parts does a good work story have?", o: ["Four", "Two", "Six"], a: 0 },
      { q: "What should you start with?", o: ["The problem", "Your whole history", "Your job title"], a: 0 },
      { q: "What do interviewers remember?", o: ["Problems and numbers", "Long descriptions", "Your university"], a: 0 }
    ]
  },
  quiz: [
    { q: "It ___ me two weeks to finish.", o: ["took", "take", "taked"], a: 0 },
    { q: "___ a result, the report is faster.", o: ["As", "For", "In"], a: 0 },
    { q: "The process was ___ before, now it is automatic.", o: ["manual", "manualy", "manually"], a: 0 }
  ]
},
{
  d: 15, lvl: "A2.2", theme: "عرّفني بنفسك (الإجابة الكبيرة)", themeEn: "Tell me about yourself",
  listen: {
    title: "A strong 90-second answer",
    note: "دي أطول شوية. اسمع مرة، وبعدين حاول تقولها بأسلوبك.",
    text: "I am a computer engineering graduate from Zagazig University. For the last two years I have worked as a full-stack developer, mostly with Angular and Node.js. I have built internal systems for operations teams, and I have handled everything from the database design to the user interface. I am now moving toward electrical design, because I want to work on buildings and power systems, and I have trained in BIM and lighting design. I am looking for a role where I can use both sides: the software discipline and the electrical knowledge."
  },
  shadow: [
    "I am a computer engineering graduate from Zagazig University.",
    "For the last two years I have worked as a full-stack developer.",
    "I am looking for a role where I can use both sides."
  ],
  chunks: [
    { en: "I am a ... graduate from ...", ar: "أنا خريج ... من ...", ex: "I am an engineering graduate from Zagazig University." },
    { en: "For the last two years I have worked as ...", ar: "في آخر سنتين اشتغلت ...", ex: "For the last two years I have worked as a developer." },
    { en: "I have built ...", ar: "أنا بنيت ...", ex: "I have built three internal systems." },
    { en: "I am now moving toward ...", ar: "أنا دلوقتي بتجه لـ ...", ex: "I am now moving toward electrical design." },
    { en: "I am looking for a role where ...", ar: "بدور على وظيفة أقدر فيها ...", ex: "I am looking for a role where I can grow." }
  ],
  speak: { en: "Answer tell me about yourself in 90 seconds using four parts: who you are, what you have done, why this field, what you want next.", ar: "جاوب على عرّفني بنفسك في ٩٠ ثانية بأربع أجزاء: مين انت، عملت إيه، ليه المجال ده، وعايز إيه بعد كده.", sec: 90 },
  vocab: [
    { en: "background", ar: "الخلفية", ex: "My background is in software." },
    { en: "transition", ar: "انتقال", ex: "I am making a transition to electrical design." },
    { en: "hands-on", ar: "عملي ومباشر", ex: "I have hands-on experience with DIALux." },
    { en: "relevant", ar: "ذو صلة", ex: "My experience is relevant to this role." },
    { en: "role", ar: "وظيفة / دور", ex: "I am looking for a junior role." }
  ],
  read: {
    title: "What they are really asking",
    text: "When an interviewer says tell me about yourself, they are not asking for your life story. They want three things: can you do this job, will you stay, and are you easy to work with. So answer in that order. Keep it to ninety seconds. End with why you are sitting in that chair, for that job. If you talk for five minutes, they stop listening after one.",
    qs: [
      { q: "What are they really asking?", o: ["Your life story", "Can you do the job, will you stay, are you easy to work with", "Your grades"], a: 1 },
      { q: "How long should the answer be?", o: ["Ninety seconds", "Five minutes", "Ten seconds"], a: 0 },
      { q: "How should you end?", o: ["With why you want this job", "With your salary", "With a joke"], a: 0 }
    ]
  },
  quiz: [
    { q: "For the last two years I ___ as a developer.", o: ["have worked", "work", "worked already"], a: 0 },
    { q: "I am looking ___ a role in design.", o: ["for", "to", "after"], a: 0 },
    { q: "Best opening for tell me about yourself:", o: ["I am a computer engineering graduate from Zagazig University.", "I was born in 2000.", "My name is Mohamed and I have two brothers."], a: 0 }
  ]
}
]);
window.COURSE_DAYS = (window.COURSE_DAYS || []).concat([
{
  d: 16, lvl: "A2.2", theme: "ليه الشركة دي؟", themeEn: "Why this company?",
  listen: {
    title: "Researching the company",
    note: "لاحظ الكلمات اللي بتوصف الشركة. دي اللي هتستخدمها في إجابتك.",
    text: "Before my interview, I read the company website and two of their projects. They work on commercial buildings and hospitals, and they have an in-house design team. That matters to me, because I want to grow as a designer, not only as a site engineer. I also saw that they use BIM in most projects, and I finished a BIM course last year. That is why this role fits me."
  },
  shadow: [
    "Before my interview, I read the company website.",
    "That matters to me, because I want to grow as a designer.",
    "That is why this role fits me."
  ],
  chunks: [
    { en: "What attracted me to your company is ...", ar: "اللي جذبني لشركتكم هو ...", ex: "What attracted me to your company is the design team." },
    { en: "I read that you ...", ar: "قريت إن حضرتكم ...", ex: "I read that you work on hospitals." },
    { en: "That matters to me because ...", ar: "ده مهم ليا عشان ...", ex: "That matters to me because I want to grow." },
    { en: "This role fits me because ...", ar: "الوظيفة دي مناسبة ليا عشان ...", ex: "This role fits me because I use both skills." },
    { en: "I want to grow in ...", ar: "عايز أتطور في ...", ex: "I want to grow in power distribution design." }
  ],
  speak: { en: "Answer why do you want to work here in 60 seconds. Name one real thing about the company and connect it to your skills.", ar: "جاوب ليه عايز تشتغل هنا في دقيقة. اذكر حاجة حقيقية عن الشركة واربطها بمهاراتك.", sec: 60 },
  vocab: [
    { en: "in-house", ar: "داخلي في الشركة", ex: "They have an in-house design team." },
    { en: "consultancy", ar: "شركة استشارات هندسية", ex: "I applied to a design consultancy." },
    { en: "contractor", ar: "شركة مقاولات", ex: "Contractors build what consultants design." },
    { en: "turnkey", ar: "مشروع تسليم مفتاح", ex: "It is a turnkey project." },
    { en: "portfolio", ar: "أعمال سابقة", ex: "Their portfolio includes three hospitals." }
  ],
  read: {
    title: "The answer they want to hear",
    text: "Nobody expects you to love a company logo. They want evidence that you did ten minutes of homework. Say what the company does, pick one thing that connects to your skills, and stop. Avoid answers about salary, location or stability. If you honestly do not know the company, say what you know about the role and ask one good question about the team. A good question sounds like homework too.",
    qs: [
      { q: "What do they want evidence of?", o: ["That you did homework on the company", "That you know the CEO", "That you live nearby"], a: 0 },
      { q: "What should you avoid mentioning?", o: ["Salary and location", "Your skills", "Their projects"], a: 0 },
      { q: "If you do not know the company, what can you do?", o: ["Ask a good question about the team", "Change the subject", "Guess"], a: 0 }
    ]
  },
  quiz: [
    { q: "What attracted me ___ your company is the design team.", o: ["to", "for", "at"], a: 0 },
    { q: "I want to ___ as a designer.", o: ["grow", "increase", "rise up"], a: 0 },
    { q: "They ___ an in-house team.", o: ["have", "has", "having"], a: 0 }
  ]
},
{
  d: 17, lvl: "B1.1", theme: "نقاط قوتك وضعفك", themeEn: "Strengths and weaknesses",
  listen: {
    title: "A real weakness answer",
    note: "ده سؤال بيتكرر. اسمع إزاي الشخص اعترف بحاجة وحقيقية وإزاي بيحلها.",
    text: "My strength is that I finish what I start. When I take a task, I do not leave it half done, and I ask for help early if I am stuck. My weakness is speaking in front of a group. I get nervous and I speak too fast. So I started recording myself before meetings, and I practise the first two minutes out loud. It is getting better, but it is still the part I work on most."
  },
  shadow: [
    "My strength is that I finish what I start.",
    "My weakness is speaking in front of a group.",
    "It is getting better, but it is still the part I work on most."
  ],
  chunks: [
    { en: "My strength is ...", ar: "نقطة قوتي هي ...", ex: "My strength is that I finish what I start." },
    { en: "I'm good at ... because ...", ar: "أنا شاطر في ... لأن ...", ex: "I'm good at debugging because I am patient." },
    { en: "My weakness is ...", ar: "نقطة ضعفي هي ...", ex: "My weakness is public speaking." },
    { en: "So I started ...", ar: "فبدأت ...", ex: "So I started recording myself." },
    { en: "I'm working on it.", ar: "بشتغل على الموضوع ده.", ex: "It is still hard, but I'm working on it." }
  ],
  speak: { en: "Answer both questions: your biggest strength with an example, and a real weakness with what you are doing about it.", ar: "جاوب على السؤالين: أقوى نقطة عندك بمثال، وضعف حقيقي وبتعمل فيه إيه. ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "strength", ar: "نقطة قوة", ex: "Patience is my strength." },
    { en: "weakness", ar: "نقطة ضعف", ex: "Speaking fast is my weakness." },
    { en: "improve", ar: "يحسّن", ex: "I want to improve my English." },
    { en: "practise", ar: "يتدرب", ex: "I practise every morning." },
    { en: "confident", ar: "واثق", ex: "I feel more confident now." }
  ],
  read: {
    title: "The weakness trap",
    text: "Two answers fail every time. The fake weakness, like I work too hard, tells the interviewer you are not honest. The real disaster, like I forget deadlines, tells them you are a risk. The answer that works is real but not fatal, and it comes with a system: what you noticed, what you changed, and what improved. Interviewers are not checking if you are perfect. They are checking if you can see yourself clearly.",
    qs: [
      { q: "Why does the fake weakness fail?", o: ["It sounds dishonest", "It is too long", "It is too specific"], a: 0 },
      { q: "What should a good weakness answer include?", o: ["What you noticed and changed", "An excuse", "A joke"], a: 0 },
      { q: "What are interviewers checking?", o: ["If you can see yourself clearly", "If you are perfect", "If you never fail"], a: 0 }
    ]
  },
  quiz: [
    { q: "I'm working ___ my English.", o: ["on", "in", "at"], a: 0 },
    { q: "My strength is that I ___ what I start.", o: ["finish", "finishes", "finishing"], a: 0 },
    { q: "Which weakness answer is best?", o: ["I speak too fast, so I record myself before meetings.", "I work too hard.", "I have no weaknesses."], a: 0 }
  ]
},
{
  d: 18, lvl: "B1.1", theme: "مشكلة وحل (Bug)", themeEn: "Explaining a problem and a fix",
  listen: {
    title: "Debugging out loud",
    note: "اسمع ترتيب الكلام: الأعراض، السبب، الحل، والدرس.",
    text: "Last week the login page stopped working for some users. The page loaded, but the request failed. I checked the logs and found that the token expired after five minutes instead of one hour. A configuration value was wrong in production. I changed it, deployed the fix, and added a test so it cannot happen again. The lesson: check the configuration before you check the code."
  },
  shadow: [
    "The page loaded, but the request failed.",
    "I checked the logs and found the problem.",
    "I added a test so it cannot happen again."
  ],
  chunks: [
    { en: "The problem was that ...", ar: "المشكلة كانت إن ...", ex: "The problem was that the token expired early." },
    { en: "I checked the logs and found ...", ar: "بصيت في اللوجات ولقيت ...", ex: "I checked the logs and found an error." },
    { en: "So I changed ... and deployed ...", ar: "فغيرت ... وعملت deploy ...", ex: "So I changed the value and deployed the fix." },
    { en: "The root cause was ...", ar: "السبب الأساسي كان ...", ex: "The root cause was a wrong configuration." },
    { en: "To prevent this, I ...", ar: "عشان أمنع تكرارها، أنا ...", ex: "To prevent this, I added a test." }
  ],
  speak: { en: "Describe a technical problem you solved: the symptom, how you found the cause, the fix, and how you prevented it.", ar: "احكي عن مشكلة تقنية حليتها: العَرَض، إزاي لقيت السبب، الحل، وإزاي منعت تكرارها. ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "symptom", ar: "عَرَض المشكلة", ex: "The symptom was a blank page." },
    { en: "root cause", ar: "السبب الجذري", ex: "The root cause was a wrong config." },
    { en: "fix", ar: "إصلاح", ex: "The fix took ten minutes." },
    { en: "roll back", ar: "الرجوع لنسخة سابقة", ex: "We rolled back the release." },
    { en: "troubleshoot", ar: "تشخيص المشكلة", ex: "I spent an hour troubleshooting." }
  ],
  read: {
    title: "How to explain a bug in an interview",
    text: "Interviewers love this question because it shows how you think. Use four steps: what the user saw, how you found the cause, what you changed, and what you added so it does not come back. Avoid blaming people. Say the system, not the person. If the fix was small, say so: a small fix found by good method is a better story than a heroic three-day rewrite.",
    qs: [
      { q: "How many steps does the answer have?", o: ["Four", "Two", "Five"], a: 0 },
      { q: "What should you not do?", o: ["Blame people", "Explain the cause", "Mention the test"], a: 0 },
      { q: "What is a better story?", o: ["A small fix found by good method", "A three-day heroic rewrite", "A bug you never fixed"], a: 0 }
    ]
  },
  quiz: [
    { q: "The root ___ was a wrong configuration.", o: ["cause", "reason of", "problem"], a: 0 },
    { q: "We ___ the release when it broke.", o: ["rolled back", "roll backed", "rollbacked"], a: 0 },
    { q: "To prevent this, I ___ a test.", o: ["added", "add", "adding"], a: 0 }
  ]
},
{
  d: 19, lvl: "B1.1", theme: "تحديث الفريق (Standup)", themeEn: "The daily stand-up",
  listen: {
    title: "A 45-second update",
    note: "ده أسرع نص لحد دلوقتي. اسمع مرة واحدة وحاول تلخص في ٣ نقط.",
    text: "Yesterday I finished the invoice screen and fixed two bugs from the review. Today I am working on the payment integration, and I expect to finish the first part by three. I have one blocker: I am waiting for the test API keys from the finance team. If I do not get them by noon, I will start the export feature instead."
  },
  shadow: [
    "Yesterday I finished the invoice screen.",
    "Today I am working on the payment integration.",
    "I have one blocker.",
    "If I do not get them by noon, I will start the export feature."
  ],
  chunks: [
    { en: "Yesterday I ...", ar: "امبارح أنا ...", ex: "Yesterday I finished the invoice screen." },
    { en: "Today I'm working on ...", ar: "النهاردة بشتغل على ...", ex: "Today I'm working on the payment page." },
    { en: "I have one blocker: ...", ar: "عندي عائق واحد: ...", ex: "I have one blocker: the API keys." },
    { en: "I'm waiting for ...", ar: "مستني ...", ex: "I'm waiting for the client's approval." },
    { en: "If I don't get it by noon, I'll ...", ar: "لو مجاش قبل الضهر، هعمل ...", ex: "If I don't get it by noon, I'll start something else." }
  ],
  speak: { en: "Give a stand-up update about your current work: yesterday, today, blockers. Keep it under 60 seconds.", ar: "اعمل تحديث يومي عن شغلك الحالي: امبارح، النهاردة، والعوائق. في أقل من دقيقة.", sec: 60 },
  vocab: [
    { en: "blocker", ar: "عائق بيمنع الشغل", ex: "I have a blocker with the server access." },
    { en: "in progress", ar: "شغال عليه دلوقتي", ex: "The task is in progress." },
    { en: "ETA", ar: "الوقت المتوقع للانتهاء", ex: "What is the ETA for this task?" },
    { en: "on track", ar: "ماشي في الميعاد", ex: "The project is on track." },
    { en: "behind schedule", ar: "متأخر عن الجدول", ex: "We are two days behind schedule." }
  ],
  read: {
    title: "Why stand-ups exist",
    text: "A stand-up is not a status report to the manager. It is a coordination tool. When you say your blocker out loud, three people can help you in the next minute instead of the next week. Keep it short: what you finished, what you will do, what is in your way. If you need a long discussion, take it after the meeting with the two people who care.",
    qs: [
      { q: "A stand-up is mainly:", o: ["A coordination tool", "A status report", "A performance review"], a: 0 },
      { q: "Why say your blocker out loud?", o: ["So people can help immediately", "To look busy", "To complain"], a: 0 },
      { q: "Long discussions should happen:", o: ["After the meeting with the right people", "During the stand-up", "In email"], a: 0 }
    ]
  },
  quiz: [
    { q: "I'm waiting ___ the test keys.", o: ["for", "at", "of"], a: 0 },
    { q: "The task is ___ progress.", o: ["in", "on", "at"], a: 0 },
    { q: "We are two days ___ schedule.", o: ["behind", "after", "late"], a: 0 }
  ]
},
{
  d: 20, lvl: "B1.1", theme: "كهربا: أساسيات التوزيع", themeEn: "Electrical: power distribution basics",
  listen: {
    title: "From the transformer to the socket",
    note: "ده نص تقني في مجالك. اسمع مرة، وبعدين افتح النص واقرأ بصوت عالي.",
    text: "Power comes from the medium voltage network to a transformer, which steps it down to four hundred volts. From the main distribution board, feeders go to sub-distribution boards on each floor. Each circuit has a miniature circuit breaker for overload and short circuit, and an RCD for earth leakage. The load schedule tells you the demand of every circuit, and the cable size must match the current and the voltage drop."
  },
  shadow: [
    "The transformer steps it down to four hundred volts.",
    "Each circuit has a circuit breaker.",
    "The cable size must match the current.",
    "The cable size must match the current and the voltage drop."
  ],
  chunks: [
    { en: "It steps down to ...", ar: "بيخفض الجهد لـ ...", ex: "The transformer steps it down to 400 volts." },
    { en: "The feeder goes to ...", ar: "المغذي بيروح لـ ...", ex: "The feeder goes to the sub-board." },
    { en: "This protects against ...", ar: "ده بيحمي من ...", ex: "The breaker protects against overload." },
    { en: "The cable must match ...", ar: "الكابل لازم يناسب ...", ex: "The cable must match the load current." },
    { en: "According to the code, ...", ar: "حسب الكود ...", ex: "According to the code, we need an RCD here." }
  ],
  speak: { en: "Explain the path of electricity in a building, from the transformer to a socket, in 60 seconds.", ar: "اشرح مسار الكهربا في مبنى من المحول لحد البرايز في دقيقة.", sec: 60 },
  vocab: [
    { en: "transformer", ar: "محوّل", ex: "The transformer is rated 1000 kVA." },
    { en: "distribution board", ar: "لوحة توزيع", ex: "The main distribution board is in the basement." },
    { en: "circuit breaker", ar: "قاطع كهربائي", ex: "The circuit breaker tripped." },
    { en: "load schedule", ar: "جدول الأحمال", ex: "Update the load schedule before you size the cable." },
    { en: "voltage drop", ar: "هبوط الجهد", ex: "The voltage drop must stay under five percent." }
  ],
  read: {
    title: "Sizing a cable",
    text: "Cable sizing is not only about current. You start with the load current from the load schedule, then choose a cable that carries it with a safety margin. Then you check the voltage drop over the actual length: a long run can fail even when the current is fine. Finally you check the breaker setting so the cable is protected. If any of the three fails, you go up one size.",
    qs: [
      { q: "What do you start with?", o: ["The load current", "The cable colour", "The panel size"], a: 0 },
      { q: "Why check voltage drop?", o: ["A long run can fail even with correct current", "It changes the colour", "It is optional"], a: 0 },
      { q: "If any check fails, you:", o: ["go up one cable size", "reduce the breaker", "ignore it"], a: 0 }
    ]
  },
  quiz: [
    { q: "A transformer steps voltage ___ .", o: ["down", "off", "out"], a: 0 },
    { q: "The breaker protects ___ overload.", o: ["against", "from of", "for"], a: 0 },
    { q: "An RCD protects against:", o: ["earth leakage", "overvoltage only", "low power factor"], a: 0 }
  ]
}
]);
window.COURSE_DAYS = (window.COURSE_DAYS || []).concat([
{
  d: 21, lvl: "B1.2", theme: "كهربا: المكتب الفني والمستندات", themeEn: "Electrical: technical office and drawings",
  listen: {
    title: "What the technical office does",
    note: "نص تقني تاني. ركّز على أسماء المستندات.",
    text: "The technical office turns the design into documents the site can build from. We prepare shop drawings, which show exactly where every conduit and every panel goes. We prepare the bill of quantities, so the client knows how much cable and how many fittings the job needs. We also review the consultant's comments and issue a revised drawing. Every revision has a number, and the site must build from the latest one."
  },
  shadow: [
    "The technical office turns the design into documents.",
    "We prepare the bill of quantities.",
    "The site must build from the latest revision."
  ],
  chunks: [
    { en: "This drawing shows ...", ar: "الرسمة دي بتوضح ...", ex: "This drawing shows the lighting layout." },
    { en: "According to the drawing, ...", ar: "حسب الرسمة ...", ex: "According to the drawing, the panel is on level two." },
    { en: "We need to revise ...", ar: "لازم نعدل ...", ex: "We need to revise the layout." },
    { en: "The quantity is ...", ar: "الكمية هي ...", ex: "The quantity is forty luminaires." },
    { en: "Please issue the latest revision.", ar: "ابعت آخر تعديل لو سمحت.", ex: "Please issue the latest revision to the site." }
  ],
  speak: { en: "Explain to a site engineer what a shop drawing is and why the latest revision matters, in 60 seconds.", ar: "اشرح لمهندس موقع يعني إيه shop drawing وليه آخر revision مهم، في دقيقة.", sec: 60 },
  vocab: [
    { en: "shop drawing", ar: "رسمة تنفيذية", ex: "The shop drawing shows the conduit routes." },
    { en: "bill of quantities", ar: "حصر الكميات", ex: "Send me the bill of quantities." },
    { en: "revision", ar: "تعديل / إصدار", ex: "This is revision three." },
    { en: "conduit", ar: "مواسير الكهربا", ex: "The conduits are hidden in the ceiling." },
    { en: "as-built", ar: "رسومات الواقع النهائي", ex: "We need as-built drawings after handover." }
  ],
  read: {
    title: "One revision number, one truth",
    text: "Most site mistakes are not engineering mistakes. They are version mistakes. Two teams build from two different revisions, and the wall goes up in the wrong place. The rule is simple: one drawing, one revision number, one date, one source. If you are not sure which revision is current, stop and ask before you build. A ten-minute question is cheaper than a demolished wall.",
    qs: [
      { q: "Most site mistakes are:", o: ["Version mistakes", "Engineering mistakes", "Material mistakes"], a: 0 },
      { q: "What is the rule?", o: ["One drawing, one revision", "Two copies for safety", "No revisions"], a: 0 },
      { q: "If unsure which revision is current:", o: ["Stop and ask", "Build anyway", "Guess"], a: 0 }
    ]
  },
  quiz: [
    { q: "The drawing shows the lighting ___ .", o: ["layout", "lay", "laying"], a: 0 },
    { q: "We need to ___ the drawing.", o: ["revise", "revise it again", "revision"], a: 0 },
    { q: "BOQ means:", o: ["bill of quantities", "board of quality", "basic order quantity"], a: 0 }
  ]
},
{
  d: 22, lvl: "B1.2", theme: "طريقة STAR للأسئلة السلوكية", themeEn: "STAR answers",
  listen: {
    title: "A STAR answer in action",
    note: "لاحظ الأربع أجزاء: الموقف، المهمة، الفعل، النتيجة.",
    text: "In my last job we had a deadline problem. The client wanted a feature in two weeks, and my team lead was on leave. I was asked to take over the delivery. I split the work into three parts, gave each part to one developer, and set a short check every morning. We delivered one day early, and the client used the same plan for the next release. That taught me that clear ownership beats long hours."
  },
  shadow: [
    "We had a deadline problem.",
    "I was asked to take over the delivery.",
    "We delivered one day early.",
    "Clear ownership beats long hours."
  ],
  chunks: [
    { en: "We had a situation where ...", ar: "كان عندنا موقف ...", ex: "We had a situation where the client changed the plan." },
    { en: "I was asked to ...", ar: "طلبوا مني ...", ex: "I was asked to take over the delivery." },
    { en: "So I decided to ...", ar: "فقررت ...", ex: "So I decided to split the work." },
    { en: "In the end, ...", ar: "في الآخر ...", ex: "In the end, we delivered early." },
    { en: "What I learned is ...", ar: "اللي اتعلمته هو ...", ex: "What I learned is that clarity saves time." }
  ],
  speak: { en: "Answer a behavioural question with STAR: tell me about a time you handled a deadline under pressure.", ar: "جاوب بطريقة STAR: احكي عن مرة اتعاملت مع موعد نهائي تحت ضغط. ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "ownership", ar: "ملكية الشغل / تحمّل مسؤوليته", ex: "She takes ownership of the whole module." },
    { en: "take over", ar: "يستلم الشغل من حد تاني", ex: "He took over the project in March." },
    { en: "under pressure", ar: "تحت ضغط", ex: "We worked under pressure for a week." },
    { en: "deliver", ar: "يسلّم الشغل", ex: "We delivered the first version on time." },
    { en: "outcome", ar: "النتيجة النهائية", ex: "The outcome was better than expected." }
  ],
  read: {
    title: "Why STAR works",
    text: "Behavioural questions predict behaviour, not knowledge. The interviewer has heard a hundred general answers, so they ask for one real story. STAR gives your story a shape: situation, task, action, result. Most candidates spend ninety percent of the time on the situation and forget the result. Flip it. Two sentences of situation, then what you did, then the number that proves it worked.",
    qs: [
      { q: "Behavioural questions predict:", o: ["Behaviour", "Knowledge", "Grades"], a: 0 },
      { q: "What do most candidates overdo?", o: ["The situation", "The result", "The action"], a: 0 },
      { q: "What proves it worked?", o: ["A number", "A long story", "A feeling"], a: 0 }
    ]
  },
  quiz: [
    { q: "I was asked ___ take over the delivery.", o: ["to", "for", "at"], a: 0 },
    { q: "We delivered the project ___ time.", o: ["on", "in", "at"], a: 0 },
    { q: "STAR stands for:", o: ["Situation, Task, Action, Result", "Story, Time, Answer, Reply", "Skill, Team, Aim, Role"], a: 0 }
  ]
},
{
  d: 23, lvl: "B1.2", theme: "لما مش فاهم", themeEn: "When you don't understand",
  listen: {
    title: "Slowing the interviewer down",
    note: "ده أهم تمرين عملي. اسمع الجمل دي واحفظها زي ما هي.",
    text: "Sorry, I did not catch the last part. Could you say it again, a little slower? Do you mean the design side or the site side? Okay, so if I understand you correctly, the role is mostly design, with one site visit per week. Is that right? Great. And could you explain what the team looks like? I want to be sure I understand the structure."
  },
  shadow: [
    "Sorry, I did not catch the last part.",
    "Could you say it again, a little slower?",
    "If I understand you correctly, ...",
    "Do you mean the design side or the site side?"
  ],
  chunks: [
    { en: "Sorry, I didn't catch that.", ar: "معلش، مسمعتش الجزء ده.", ex: "Sorry, I didn't catch that last word." },
    { en: "Do you mean ... or ...?", ar: "تقصد ... ولا ...؟", ex: "Do you mean design or site work?" },
    { en: "If I understand you correctly, ...", ar: "لو فهمتك صح ...", ex: "If I understand you correctly, the role is design." },
    { en: "Could you explain that a bit more?", ar: "ممكن توضح أكتر؟", ex: "Could you explain that a bit more?" },
    { en: "Let me make sure I've got this right.", ar: "خليني أتأكد إني فاهم صح.", ex: "Let me make sure I've got this right: one site visit a week." }
  ],
  speak: { en: "Practise the recovery phrases: pretend the interviewer said something you missed, and ask three different ways.", ar: "اتدرب على جمل الاستفسار: تخيل إن الانترفيو قال حاجة مفهمتهاش، واسأل بثلاث طرق مختلفة. دقيقة.", sec: 60 },
  vocab: [
    { en: "clarification", ar: "توضيح", ex: "Thanks for the clarification." },
    { en: "come again", ar: "تقول تاني؟ (عامية)", ex: "Come again? I missed that." },
    { en: "in other words", ar: "يعني بكلام تاني", ex: "In other words, the deadline is fixed." },
    { en: "make sense", ar: "يبقى مفهوم", ex: "Does that make sense?" },
    { en: "the gist", ar: "المعنى العام", ex: "I got the gist of the question." }
  ],
  read: {
    title: "Asking is a skill",
    text: "In an interview, silence is worse than a question. If you guess and answer the wrong question, you lose points twice. If you ask for clarification, you lose nothing and you look careful. Native speakers expect it: interviews are noisy, accents differ, and lines break. Learn four phrases and use them without apologising three times. One sorry, then the question, then the answer.",
    qs: [
      { q: "According to the text, what is worse than asking a question?", o: ["Silence", "A small mistake", "A slow answer"], a: 0 },
      { q: "How many times should you apologise?", o: ["Once", "Three times", "Never"], a: 0 },
      { q: "Asking for clarification makes you look:", o: ["careful", "weak", "slow"], a: 0 }
    ]
  },
  quiz: [
    { q: "If I ___ you correctly, the role is design.", o: ["understand", "understanding", "understood you"], a: 0 },
    { q: "Could you say that ___ slower?", o: ["a little", "little", "some"], a: 0 },
    { q: "You missed a word. Say:", o: ["Sorry, I didn't catch that.", "What?", "Speak clearly."], a: 0 }
  ]
},
{
  d: 24, lvl: "B1.2", theme: "الكلام المتصل والاختصارات", themeEn: "Connected speech and reductions",
  listen: {
    title: "How natives really speak",
    note: "ده أصعب نص. الكلمات بتلتصق. اسمع مرة عادي، ومرة بطيء، وبعدين شوف النص.",
    text: "What are you working on right now? I'm gonna finish it by Friday. Have you got the keys? Yeah, I've got them. Whaddaya mean by that? Sorry, I didn't get it. We shoulda checked it earlier. Kinda busy today, but I'll call you back. Lemme know when you're ready. It's not a big deal, don't worry about it."
  },
  shadow: [
    "What are you working on right now?",
    "I'm gonna finish it by Friday.",
    "Lemme know when you're ready.",
    "Whaddaya mean by that?"
  ],
  chunks: [
    { en: "gonna = going to", ar: "هيعمل (اختصار)", ex: "I'm gonna send it tonight." },
    { en: "wanna = want to", ar: "عايز (اختصار)", ex: "Do you wanna join the call?" },
    { en: "lemme = let me", ar: "خليني (اختصار)", ex: "Lemme check and call you back." },
    { en: "kinda = kind of", ar: "نوعًا ما (اختصار)", ex: "It's kinda hard to explain." },
    { en: "shoulda = should have", ar: "كان المفروض (اختصار)", ex: "We shoulda tested it earlier." }
  ],
  speak: { en: "Say these five sentences fast, the way a native speaker would: what are you doing, I am going to, let me see, kind of, should have.", ar: "قول الجمل دي بسرعة زي الناطق الأصلي: what are you doing / I am going to / let me see / kind of / should have. دقيقة.", sec: 60 },
  vocab: [
    { en: "gist", ar: "الفكرة العامة", ex: "I understood the gist." },
    { en: "mumble", ar: "يتكلم بغير وضوح", ex: "He mumbled the number." },
    { en: "accent", ar: "لكنة", ex: "She has a British accent." },
    { en: "pace", ar: "سرعة الكلام", ex: "Try to match his pace." },
    { en: "intonation", ar: "نغمة الصوت", ex: "Yes/no questions usually go up at the end." }
  ],
  read: {
    title: "Why fast English sounds like one word",
    text: "English does not pronounce every word separately. Final consonants join the next word, and common words get shorter: going to becomes gonna, want to becomes wanna. Your ear is not failing; it is looking for spaces that are not there. The fix is shadowing: copy the whole sound shape, not the letters. After two weeks of daily shadowing, the shape becomes familiar and the words appear.",
    qs: [
      { q: "Why does fast English sound like one word?", o: ["Sounds join across words", "People whisper", "Recording quality"], a: 0 },
      { q: "What is the fix?", o: ["Shadowing", "Reading more", "Learning grammar"], a: 0 },
      { q: "How long until the shape becomes familiar?", o: ["About two weeks of daily practice", "One year", "One day"], a: 0 }
    ]
  },
  quiz: [
    { q: "gonna means:", o: ["going to", "got to", "going for"], a: 0 },
    { q: "lemme means:", o: ["let me", "leave me", "let him"], a: 0 },
    { q: "shoulda means:", o: ["should have", "should be", "shall do"], a: 0 }
  ]
},
{
  d: 25, lvl: "B1.3", theme: "المرتب ومدة الإخطار", themeEn: "Salary and notice period",
  listen: {
    title: "A salary conversation",
    note: "اسمع الأرقام والصيغة المؤدبة. متتكلمش عن رقم قبل ما تسأل عن النطاق.",
    text: "Before we talk numbers, could you tell me the range for this role? My current package is twelve thousand a month, plus medical insurance. I am looking for something in the fifteen to eighteen range, depending on the responsibilities. I have a one-week notice period, so I can start quickly. If the range is different, I am happy to discuss the whole package, not only the basic salary."
  },
  shadow: [
    "Could you tell me the range for this role?",
    "I am looking for something in the fifteen to eighteen range.",
    "I have a one-week notice period.",
    "I am happy to discuss the whole package."
  ],
  chunks: [
    { en: "Could you share the range for this role?", ar: "ممكن تقولي نطاق المرتب للوظيفة دي؟", ex: "Could you share the range for this role?" },
    { en: "I'm looking for something around ...", ar: "بدور على حاجة حوالي ...", ex: "I'm looking for something around fifteen." },
    { en: "My current package is ...", ar: "باكدج شغلي الحالي ...", ex: "My current package is twelve thousand." },
    { en: "I have a one-week notice period.", ar: "مدة الإخطار عندي أسبوع.", ex: "I have a one-week notice period." },
    { en: "I'm flexible on ...", ar: "أنا مرن في ...", ex: "I'm flexible on the title if the work is right." }
  ],
  speak: { en: "Answer the salary question: ask for the range, state your expectation, and mention your notice period politely.", ar: "جاوب على سؤال المرتب: اسأل عن النطاق، قول توقعك، واذكر مدة الإخطار بأدب. دقيقة.", sec: 60 },
  vocab: [
    { en: "package", ar: "إجمالي العرض (مرتب + بدلات)", ex: "The package includes housing." },
    { en: "basic salary", ar: "المرتب الأساسي", ex: "The basic salary is ten thousand." },
    { en: "allowance", ar: "بدل", ex: "There is a transport allowance." },
    { en: "gross / net", ar: "إجمالي / صافي", ex: "Is that gross or net?" },
    { en: "negotiate", ar: "يتفاوض", ex: "We can negotiate the start date." }
  ],
  read: {
    title: "Talking about money without losing the offer",
    text: "The safest order is: they name a range first. If they ask for your number, give a range, not a single figure, and say it is negotiable. Compare packages, not salaries: medical insurance, transport, housing and annual leave can be worth two thousand a month. Never invent a current salary. Companies check, and a lie discovered after the offer ends the offer.",
    qs: [
      { q: "Who should name a range first?", o: ["The company", "You", "Nobody"], a: 0 },
      { q: "If asked for your number, give:", o: ["A range", "A single figure", "Nothing"], a: 0 },
      { q: "What should you never do?", o: ["Invent a current salary", "Ask about insurance", "Say it is negotiable"], a: 0 }
    ]
  },
  quiz: [
    { q: "My notice period ___ one week.", o: ["is", "are", "have"], a: 0 },
    { q: "I'm looking ___ something around fifteen.", o: ["for", "to", "at"], a: 0 },
    { q: "Which is more polite?", o: ["Could you share the range for this role?", "How much you pay?", "Give me the number."], a: 0 }
  ]
}
]);
window.COURSE_DAYS = (window.COURSE_DAYS || []).concat([
{
  d: 26, lvl: "B1.3", theme: "تشرح عملية خطوة بخطوة", themeEn: "Describing a process",
  listen: {
    title: "How we release a version",
    note: "نص فيه ترتيب. اسمع واكتب الخطوات بالأرقام.",
    text: "First, the developer pushes the code to a branch and opens a pull request. Second, another developer reviews it and either approves it or asks for changes. Third, the pipeline runs the tests automatically. If the tests pass, we deploy to staging, and the tester checks the main flows. Finally, after the product owner signs off, we release to production, usually on a Thursday morning when support is available."
  },
  shadow: [
    "First, the developer pushes the code to a branch.",
    "Another developer reviews it.",
    "If the tests pass, we deploy to staging.",
    "We release to production on Thursday morning."
  ],
  chunks: [
    { en: "First ... then ... after that ...", ar: "أولًا ... بعدين ... بعد كده ...", ex: "First we plan, then we build, after that we test." },
    { en: "The next step is ...", ar: "الخطوة اللي بعدها ...", ex: "The next step is the review." },
    { en: "Once that is done, ...", ar: "بمجرد ما ده يخلص ...", ex: "Once that is done, we deploy." },
    { en: "This ensures that ...", ar: "ده بيضمن إن ...", ex: "This ensures that nothing breaks." },
    { en: "Finally, ...", ar: "وأخيرًا ...", ex: "Finally, we release to production." }
  ],
  speak: { en: "Explain a process you know well, step by step, in 90 seconds: from the first step to the final result.", ar: "اشرح عملية تعرفها كويس خطوة بخطوة في ٩٠ ثانية: من أول خطوة لآخر نتيجة.", sec: 90 },
  vocab: [
    { en: "pipeline", ar: "خط آلي للتشغيل والاختبار", ex: "The pipeline runs on every push." },
    { en: "sign off", ar: "يعتمد نهائيًا", ex: "The client signed off the design." },
    { en: "step", ar: "خطوة", ex: "Repeat the last step." },
    { en: "sequence", ar: "تسلسل", ex: "Follow the sequence exactly." },
    { en: "verify", ar: "يتحقق", ex: "Verify the values before you submit." }
  ],
  read: {
    title: "Explain like a manual",
    text: "When you explain a process, the listener is building a picture. Give them the map first: there are four steps. Then walk them through one step at a time, and say what triggers the next one. Use sequence words so they never wonder where you are. Finish with the result, because that is what they will remember. Short sentences beat long ones here.",
    qs: [
      { q: "What should you give first?", o: ["The map: how many steps", "All the details", "The result"], a: 0 },
      { q: "What do sequence words do?", o: ["Show where you are in the process", "Make it longer", "Sound formal"], a: 0 },
      { q: "What do listeners remember?", o: ["The result", "Every step", "Your grammar"], a: 0 }
    ]
  },
  quiz: [
    { q: "___ that is done, we deploy.", o: ["Once", "When done", "After of"], a: 0 },
    { q: "This ___ that nothing breaks.", o: ["ensures", "insure", "insures"], a: 0 },
    { q: "The correct order word:", o: ["Finally", "Endly", "At final"], a: 0 }
  ]
},
{
  d: 27, lvl: "B1.3", theme: "لما مش عارف الإجابة", themeEn: "When you don't know the answer",
  listen: {
    title: "Thinking out loud",
    note: "اسمع إزاي الشخص كسب وقت من غير ما يكذب.",
    text: "That is a good question, and I have not worked with that tool directly. Let me think about how I would approach it. I would start by reading the documentation, then build a small test project, because that is how I learned Angular. I could get productive in two or three weeks. If you need someone who is already an expert, I am not that person yet, but I learn fast and I have done it before."
  },
  shadow: [
    "That is a good question.",
    "I have not worked with that tool directly.",
    "Let me think about how I would approach it.",
    "I learn fast and I have done it before."
  ],
  chunks: [
    { en: "That's a good question.", ar: "سؤال كويس.", ex: "That's a good question. Let me think." },
    { en: "I haven't worked with that directly, but ...", ar: "اشتغلتش على ده مباشرة، بس ...", ex: "I haven't worked with that directly, but I know something similar." },
    { en: "Let me think for a second.", ar: "خليني أفكر لحظة.", ex: "Let me think for a second before I answer." },
    { en: "I would start by ...", ar: "كنت هبدأ بـ ...", ex: "I would start by reading the docs." },
    { en: "I'd rather be honest: ...", ar: "أفضل أكون صريح: ...", ex: "I'd rather be honest: I don't know that one." }
  ],
  speak: { en: "Answer a question you genuinely do not know the answer to, without inventing anything, in 60 seconds.", ar: "جاوب على سؤال انت فعلًا مش عارف إجابته، من غير ما تألف، في دقيقة.", sec: 60 },
  vocab: [
    { en: "approach", ar: "طريقة التعامل", ex: "That is a reasonable approach." },
    { en: "documentation", ar: "التوثيق", ex: "Read the documentation first." },
    { en: "get up to speed", ar: "يلحق بالمستوى", ex: "I can get up to speed in two weeks." },
    { en: "honest", ar: "صريح", ex: "I would rather be honest." },
    { en: "guess", ar: "تخمين", ex: "I don't want to guess." }
  ],
  read: {
    title: "The three-part honest answer",
    text: "Saying I do not know is fine. Saying only that is a lost opportunity. Use three parts: what you do not know, how you would find out, and proof you have learned something hard before. That shows method instead of memory. Interviewers hire method. If the role truly needs an expert today, they will tell you, and you have lost nothing by being clear.",
    qs: [
      { q: "How many parts does the honest answer have?", o: ["Three", "One", "Five"], a: 0 },
      { q: "What should you add to I do not know?", o: ["How you would find out", "An excuse", "A different topic"], a: 0 },
      { q: "What do interviewers hire?", o: ["Method", "Memory", "Luck"], a: 0 }
    ]
  },
  quiz: [
    { q: "I ___ worked with that tool directly.", o: ["haven't", "don't have", "not have"], a: 0 },
    { q: "I would start ___ reading the docs.", o: ["by", "with to", "for"], a: 0 },
    { q: "Best response when you don't know:", o: ["I don't know yet, but here is how I would find out.", "I know everything.", "Silence."], a: 0 }
  ]
},
{
  d: 28, lvl: "B1.3", theme: "الانترفيو الجماعي والكلام الصغير", themeEn: "Panel interviews and small talk",
  listen: {
    title: "Small talk before the interview",
    note: "الكلام الصغير بيبدأ الانترفيو. اسمع الأسئلة القصيرة.",
    text: "Hi, thanks for coming. Did you find us easily? Traffic was not too bad, I hope. Can I get you some water? So, tell me a little about your journey here. How long have you been in Cairo? Nice. We will start with a short introduction from each of us, then we will ask you some questions, and at the end you can ask us anything. Does that sound okay?"
  },
  shadow: [
    "Did you find us easily?",
    "Can I get you some water?",
    "How long have you been in Cairo?",
    "At the end you can ask us anything."
  ],
  chunks: [
    { en: "Thanks for having me.", ar: "شكرًا على استضافتكم.", ex: "Thanks for having me today." },
    { en: "It's a pleasure to be here.", ar: "سعيد إني موجود.", ex: "It's a pleasure to be here." },
    { en: "The traffic was fine, thank you.", ar: "الطريق كان كويس، شكرًا.", ex: "The traffic was fine, thank you." },
    { en: "Yes, that sounds good.", ar: "أيوه، ده مناسب.", ex: "Yes, that sounds good." },
    { en: "I have a couple of questions at the end.", ar: "عندي كام سؤال في الآخر.", ex: "I have a couple of questions at the end." }
  ],
  speak: { en: "Practise the first 30 seconds: greet the panel, answer a small-talk question, and say you are ready.", ar: "اتدرب على أول ٣٠ ثانية: سلّم على اللجنة، جاوب على سؤال كلام صغير، وقول إنك جاهز. دقيقة.", sec: 60 },
  vocab: [
    { en: "panel", ar: "لجنة الانترفيو", ex: "The panel had three people." },
    { en: "small talk", ar: "كلام عادي مجاملات", ex: "We made small talk first." },
    { en: "firm handshake", ar: "مصافحة حازمة", ex: "A firm handshake and eye contact." },
    { en: "eye contact", ar: "التواصل بالعين", ex: "Keep eye contact when you answer." },
    { en: "follow-up question", ar: "سؤال متابع", ex: "They asked a follow-up question." }
  ],
  read: {
    title: "The questions you ask them",
    text: "At the end they say: do you have any questions for us? Never say no. Ask two questions that show you are thinking about the work: what does a normal week look like in this role, and how is the team organised? Avoid salary, holidays and working hours in the first interview. Save those for HR, and ask them politely.",
    qs: [
      { q: "What should you never say at the end?", o: ["No, I have no questions", "I have two questions", "Thank you"], a: 0 },
      { q: "Which is a good question?", o: ["What does a normal week look like?", "How many holidays do I get?", "Can I leave early?"], a: 0 },
      { q: "Salary questions belong:", o: ["With HR, politely", "In the first minute", "Nowhere"], a: 0 }
    ]
  },
  quiz: [
    { q: "How long ___ you been in Cairo?", o: ["have", "has", "are"], a: 0 },
    { q: "Thanks ___ having me.", o: ["for", "to", "of"], a: 0 },
    { q: "The interview ends. You say:", o: ["Thank you, I really enjoyed the conversation.", "Okay, bye.", "I will wait for your call."], a: 0 }
  ]
},
{
  d: 29, lvl: "B2.1", theme: "انترفيو تقني: فرونت إند", themeEn: "Technical interview: front end",
  listen: {
    title: "A technical answer with structure",
    note: "ده انترفيو تقني حقيقي. لاحظ إن الإجابة بتبدأ بالتعريف وبعدين مثال.",
    text: "A component in Angular is a small piece of the interface with its own template and logic. In my last project, the invoice page had three components: a list, a filter bar, and a total box. Each one gets its data from a service, so the components stay simple and testable. When the data changes, Angular updates only the part that changed, which keeps the page fast even with a thousand rows."
  },
  shadow: [
    "A component is a small piece of the interface.",
    "Each component gets its data from a service.",
    "This keeps the page fast.",
    "The components stay simple and testable."
  ],
  chunks: [
    { en: "In simple terms, ...", ar: "ببساطة ...", ex: "In simple terms, it is a reusable block." },
    { en: "For example, in my last project ...", ar: "مثلًا، في آخر مشروع ...", ex: "For example, in my last project we used a shared service." },
    { en: "The reason we did that is ...", ar: "السبب إننا عملنا كده هو ...", ex: "The reason we did that is performance." },
    { en: "It depends on ...", ar: "ده بيعتمد على ...", ex: "It depends on the size of the team." },
    { en: "The trade-off is ...", ar: "المقايضة هي ...", ex: "The trade-off is speed versus flexibility." }
  ],
  speak: { en: "Explain one technical concept from your field to a non-technical person, with an example, in 60 seconds.", ar: "اشرح مفهوم تقني من مجالك لشخص غير تقني، مع مثال، في دقيقة.", sec: 60 },
  vocab: [
    { en: "component", ar: "مكوّن واجهة", ex: "Each page has three components." },
    { en: "service", ar: "خدمة (كلاس مشترك)", ex: "The data comes from a service." },
    { en: "state", ar: "حالة التطبيق", ex: "We keep the state in one store." },
    { en: "render", ar: "يعرض على الشاشة", ex: "The list renders in 200 milliseconds." },
    { en: "trade-off", ar: "مقايضة بين ميزتين", ex: "There is a trade-off between speed and cost." }
  ],
  read: {
    title: "Answering a technical question well",
    text: "Three mistakes end technical answers early: too much theory, no example, and no trade-off. The pattern that works is short definition, real example from your work, then what you gave up to get it. If you do not know the exact term, describe the behaviour. Interviewers forgive vocabulary gaps; they do not forgive a candidate who cannot explain their own project.",
    qs: [
      { q: "Which is a common mistake?", o: ["No example", "A short definition", "Mentioning a trade-off"], a: 0 },
      { q: "What pattern works?", o: ["Definition, example, trade-off", "Long theory first", "Only examples"], a: 0 },
      { q: "If you forget a term:", o: ["Describe the behaviour", "Stop answering", "Invent a term"], a: 0 }
    ]
  },
  quiz: [
    { q: "In simple ___, it is a reusable block.", o: ["terms", "term", "words of"], a: 0 },
    { q: "It ___ on the size of the team.", o: ["depends", "depend", "depending"], a: 0 },
    { q: "A component in Angular has its own:", o: ["template and logic", "database", "server"], a: 0 }
  ]
},
{
  d: 30, lvl: "B2.1", theme: "المراجعة النهائية: الانترفيو كامل", themeEn: "Final review: the full interview",
  listen: {
    title: "A complete interview answer",
    note: "ده نص طويل شوية. اسمعه كامل من غير نص، وبعدين قول نسختك.",
    text: "Thank you for the question. I am an engineering graduate with two years of hands-on software experience and a strong interest in electrical design. I have built systems end to end, so I understand how details become a working product. I have also trained in lighting design and BIM, and I am studying for my next certificate now. What I bring is speed of learning and the habit of finishing. I would like to grow here for at least three years, and take more responsibility each year."
  },
  shadow: [
    "Thank you for the question.",
    "I have built systems end to end.",
    "What I bring is speed of learning and the habit of finishing.",
    "I would like to grow here for at least three years."
  ],
  chunks: [
    { en: "Thank you for the question.", ar: "شكرًا على السؤال.", ex: "Thank you for the question. Let me answer in two parts." },
    { en: "What I bring is ...", ar: "اللي بقدمه هو ...", ex: "What I bring is speed of learning." },
    { en: "I would like to grow here.", ar: "عايز أتطور هنا.", ex: "I would like to grow here for three years." },
    { en: "I am ready to start immediately.", ar: "أنا جاهز أبدأ فورًا.", ex: "I am ready to start immediately." },
    { en: "Is there anything else you would like to know?", ar: "في حاجة تانية تحب تعرفها؟", ex: "Is there anything else you would like to know?" }
  ],
  speak: { en: "Full mock: answer tell me about yourself, one strength, one weakness, why this company, and one question for them. Three minutes total.", ar: "انترفيو كامل: عرّفني بنفسك، نقطة قوة، نقطة ضعف، ليه الشركة دي، وسؤال ليهم. ٣ دقايق.", sec: 180 },
  vocab: [
    { en: "responsibility", ar: "مسؤولية", ex: "I want more responsibility each year." },
    { en: "certificate", ar: "شهادة", ex: "I am studying for a certificate now." },
    { en: "end to end", ar: "من الأول للآخر", ex: "I built it end to end." },
    { en: "opportunity", ar: "فرصة", ex: "This is a good opportunity to grow." },
    { en: "available", ar: "متاح", ex: "I am available from next Sunday." }
  ],
  read: {
    title: "What to do in the last five minutes",
    text: "The last five minutes decide the memory. Summarise in one line why you fit: I can do the basics today, I learn fast, and I want to stay. Ask your two questions. Thank them by name if you can. Then, within a day, send a short thank-you email with one detail from the conversation. Most candidates skip this step, which is exactly why it works.",
    qs: [
      { q: "What decides the memory?", o: ["The last five minutes", "The first minute", "The CV"], a: 0 },
      { q: "Summarise in one line:", o: ["Why you fit", "Your whole history", "Your salary"], a: 0 },
      { q: "What do most candidates skip?", o: ["The thank-you email", "The handshake", "The questions"], a: 0 }
    ]
  },
  quiz: [
    { q: "What I ___ is speed of learning.", o: ["bring", "brings", "bringing"], a: 0 },
    { q: "I am ready ___ start immediately.", o: ["to", "for", "at"], a: 0 },
    { q: "End the interview with:", o: ["A one-line summary of why you fit", "Your salary request", "Silence"], a: 0 }
  ]
}
]);
window.COURSE_DAYS = (window.COURSE_DAYS || []).concat([
{
  d: 31, lvl: "B2.1", theme: "التفاوض والتعامل مع الاعتراض", themeEn: "Negotiation and pushback",
  listen: {
    title: "Holding your position politely",
    note: "B2: اسمع إزاي الشخص رفض فكرة من غير ما يحرج حد.",
    text: "I see your point, but I am not sure the timeline is realistic. If we compress testing into two days, we will pay for it later in defects. What I would suggest is keeping the release date and cutting one feature instead. That way the client gets something solid on time. Would that work for you, or would you rather move the date?"
  },
  qs: [{ q: "What is he worried about?", o: ["Compressing testing", "The budget", "The team size"], a: 0 },
       { q: "What does he suggest instead?", o: ["Cutting one feature", "Hiring more people", "Working weekends"], a: 0 }],
  shadow: ["I see your point, but I am not sure the timeline is realistic.", "We will pay for it later in defects.", "Would that work for you?"],
  chunks: [
    { en: "I see your point, but ...", ar: "فاهم وجهة نظرك، بس ...", ex: "I see your point, but the risk is high." },
    { en: "What I would suggest is ...", ar: "اللي أنا أقترحه هو ...", ex: "What I would suggest is a smaller release." },
    { en: "That way, ...", ar: "بالطريقة دي ...", ex: "That way the client gets it on time." },
    { en: "Would that work for you?", ar: "ده ينفع معاك؟", ex: "Would that work for you, or should we move the date?" },
    { en: "I'm not convinced that ...", ar: "مش مقتنع إن ...", ex: "I'm not convinced that solves the problem." }
  ],
  speak: { en: "Someone pushes you to deliver two weeks early. Push back politely and offer an alternative.", ar: "حد بيضغط عليك تسلّم قبل الميعاد بأسبوعين. اعترض بأدب واقترح بديل. ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "trade-off", ar: "مقايضة", ex: "There is always a trade-off between speed and quality." },
    { en: "feasible", ar: "قابل للتنفيذ", ex: "That deadline is not feasible." },
    { en: "push back", ar: "يعترض / يقاوم", ex: "I pushed back on the timeline." },
    { en: "compromise", ar: "حل وسط", ex: "We reached a compromise." },
    { en: "risk", ar: "مخاطرة", ex: "The main risk is testing time." }
  ],
  read: {
    title: "Saying no without damage",
    text: "A flat no closes the conversation. A reasoned no keeps it open. Name the constraint, name the cost of ignoring it, and offer a choice. That structure lets the other person keep their authority while you protect the work. In engineering teams, the person who can explain a risk in two sentences is trusted with more, not less, responsibility.",
    qs: [
      { q: "What does a flat no do?", o: ["Closes the conversation", "Saves time", "Shows confidence"], a: 0 },
      { q: "What should you offer?", o: ["A choice", "An apology", "A new manager"], a: 0 },
      { q: "Who gets more responsibility?", o: ["The person who explains risks clearly", "The person who says yes always", "The quietest person"], a: 0 }
    ]
  },
  quiz: [
    { q: "That deadline is not ___ .", o: ["feasible", "feasibly", "feasibility"], a: 0 },
    { q: "We reached a ___ after two hours.", o: ["compromise", "compromising", "compromised"], a: 0 },
    { q: "Which is the most professional refusal?", o: ["I don't think we can do that by Sunday, but here is what we can do.", "No.", "Impossible."], a: 0 }
  ]
},
{
  d: 32, lvl: "B2.1", theme: "تعتذر عن تأخير", themeEn: "Apologising for a delay",
  listen: {
    title: "A delay, explained properly",
    note: "لاحظ الترتيب: اعتذار قصير، سبب، أثر، خطة.",
    text: "I want to apologise for the delay on the submittal. The consultant returned the drawings with comments on the earthing layout, and we needed two extra days to revise them. That pushes our submission to Wednesday instead of Monday. To protect the site programme, I have already sent the panel schedule separately, so the team can start the containment work. I will confirm the new date tomorrow morning."
  },
  qs: [{ q: "Why was the submittal delayed?", o: ["Consultant comments on the earthing layout", "The team was on holiday", "A supplier failed"], a: 0 },
       { q: "What did he send separately?", o: ["The panel schedule", "The invoice", "The contract"], a: 0 }],
  shadow: ["I want to apologise for the delay.", "That pushes our submission to Wednesday.", "I will confirm the new date tomorrow morning."],
  chunks: [
    { en: "I want to apologise for ...", ar: "عايز أعتذر عن ...", ex: "I want to apologise for the late reply." },
    { en: "The reason is that ...", ar: "السبب إن ...", ex: "The reason is that the consultant asked for changes." },
    { en: "That pushes it to ...", ar: "ده بيأجلها لـ ...", ex: "That pushes the date to Wednesday." },
    { en: "To protect the programme, I ...", ar: "عشان أحافظ على الجدول، أنا ...", ex: "To protect the programme, I split the submission." },
    { en: "I'll confirm by tomorrow morning.", ar: "هأكد بكرة الصبح.", ex: "I'll confirm by tomorrow morning." }
  ],
  speak: { en: "Apologise for a two-day delay on a deliverable, give the real cause, and explain what you did to limit the damage.", ar: "اعتذر عن تأخير يومين في تسليم، اذكر السبب الحقيقي، واشرح عملت إيه لتقليل الضرر. ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "submittal", ar: "مستند للتسليم والاعتماد", ex: "The submittal is due on Monday." },
    { en: "programme", ar: "الجدول الزمني للمشروع", ex: "The site programme is tight." },
    { en: "delay", ar: "تأخير", ex: "There is a two-day delay." },
    { en: "mitigate", ar: "يخفف الأثر", ex: "We mitigated the risk by splitting the work." },
    { en: "revise", ar: "يعدل", ex: "We revised the drawing." }
  ],
  read: {
    title: "The anatomy of a good apology",
    text: "A professional apology has four parts and no drama: what happened, why, what it costs, and what you did about it. Never apologise twice in one message, and never hide the cause behind passive language. Saying the consultant returned the drawings is information; saying mistakes were made is noise. Then give the new date, and hit it.",
    qs: [
      { q: "How many parts does a professional apology have?", o: ["Four", "Two", "Six"], a: 0 },
      { q: "What should you avoid?", o: ["Hiding the cause in passive language", "Giving a new date", "Saying what happened"], a: 0 },
      { q: "After apologising, you should:", o: ["Give the new date and hit it", "Apologise again", "Change the subject"], a: 0 }
    ]
  },
  quiz: [
    { q: "I want to apologise ___ the delay.", o: ["for", "of", "to"], a: 0 },
    { q: "We ___ the risk by splitting the work.", o: ["mitigated", "mitigate", "mitigating"], a: 0 },
    { q: "That ___ our submission to Wednesday.", o: ["pushes", "push", "pushing"], a: 0 }
  ]
},
{
  d: 33, lvl: "B2.2", theme: "تقديم تقني في اجتماع", themeEn: "Presenting technical work",
  listen: {
    title: "A design review",
    note: "B2: نص فيه أرقام ومصطلحات. اسمع الأرقام بالذات.",
    text: "This slide shows the load schedule for the ground floor. The connected load is around one hundred and twenty kilowatts, and after diversity the demand is about eighty. The main board is rated at two hundred and fifty amps, which gives us a comfortable margin for future extension. The longest feeder is the workshop, at sixty metres, and the voltage drop there is three point two percent, which is within limits."
  },
  qs: [{ q: "What is the demand after diversity?", o: ["About eighty kilowatts", "One hundred and twenty kilowatts", "Two hundred and fifty kilowatts"], a: 0 },
       { q: "What is the voltage drop on the longest feeder?", o: ["Three point two percent", "Six percent", "One percent"], a: 0 }],
  shadow: ["This slide shows the load schedule.", "The main board is rated at two hundred and fifty amps.", "The voltage drop is within limits."],
  chunks: [
    { en: "This slide shows ...", ar: "الشريحة دي بتوضح ...", ex: "This slide shows the load schedule." },
    { en: "As you can see, ...", ar: "زي ما حضرتك شايف ...", ex: "As you can see, the margin is comfortable." },
    { en: "That gives us a margin of ...", ar: "ده بيدينا هامش ...", ex: "That gives us a margin of thirty percent." },
    { en: "This is within limits.", ar: "ده في الحدود المسموحة.", ex: "The voltage drop is within limits." },
    { en: "To summarise, ...", ar: "خلاصة الكلام ...", ex: "To summarise, the design is safe." }
  ],
  speak: { en: "Present one slide of your own work in 90 seconds: the numbers, the margin, and why it is safe.", ar: "اعرض شريحة من شغلك في ٩٠ ثانية: الأرقام، الهامش، وليه التصميم آمن.", sec: 90 },
  vocab: [
    { en: "connected load", ar: "الأحمال الموصلة", ex: "The connected load is 120 kW." },
    { en: "diversity factor", ar: "معامل التباين", ex: "After diversity, the demand drops." },
    { en: "margin", ar: "هامش", ex: "We keep a twenty percent margin." },
    { en: "rated", ar: "مقنن / مصمم لـ", ex: "The board is rated at 250 amps." },
    { en: "within limits", ar: "داخل الحدود المسموحة", ex: "The drop is within limits." }
  ],
  read: {
    title: "Presenting to people who decide",
    text: "A technical presentation for managers has one job: give them the decision. Start with the answer, then the evidence. Three numbers beat three slides. If a number is an estimate, say estimate; if it is a limit from a code, name the code. When someone interrupts with a question you cannot answer, write it down and answer it in writing the same day. That habit alone makes you look organised.",
    qs: [
      { q: "What should a manager presentation give first?", o: ["The answer", "The method", "The history"], a: 0 },
      { q: "If a number is an estimate, you should:", o: ["Say it is an estimate", "Round it up", "Hide it"], a: 0 },
      { q: "If you cannot answer a question:", o: ["Write it down and answer in writing the same day", "Guess", "Ignore it"], a: 0 }
    ]
  },
  quiz: [
    { q: "The board is ___ at 250 amps.", o: ["rated", "rate", "rating of"], a: 0 },
    { q: "The drop is ___ limits.", o: ["within", "inside of", "under of"], a: 0 },
    { q: "To ___, the design is safe.", o: ["summarise", "summary", "summarising"], a: 0 }
  ]
},
{
  d: 34, lvl: "B2.2", theme: "تغيير المجال في الانترفيو", themeEn: "Changing fields - the hard question",
  listen: {
    title: "Why software to electrical",
    note: "B2: إجابة فيها تبرير منطقي. اسمع الحجة.",
    text: "People ask why I would leave software after two years. The honest answer is that I want to build physical things, and I like that the rules do not change every six months. My software background is not wasted: I can read a schedule, write a script to check a load calculation, and document a project properly. I am starting lower than my software level, and I accept that, because the ceiling here is higher for me."
  },
  qs: [{ q: "Why does he want to move?", o: ["He wants to build physical things", "The pay is better immediately", "He failed in software"], a: 0 },
       { q: "What does he accept?", o: ["Starting lower than his software level", "A lower salary forever", "Working weekends"], a: 0 }],
  shadow: ["The honest answer is that I want to build physical things.", "My software background is not wasted.", "I accept that, because the ceiling here is higher."],
  chunks: [
    { en: "The honest answer is ...", ar: "الإجابة الصريحة هي ...", ex: "The honest answer is that I prefer physical work." },
    { en: "My background is not wasted.", ar: "خلفيتي مش ضايعة.", ex: "My background is not wasted in this role." },
    { en: "I'm starting lower and I accept that.", ar: "بدأت من مستوى أقل وأنا متقبل ده.", ex: "I'm starting lower, and I accept that." },
    { en: "The ceiling is higher for me here.", ar: "السقف أعلى ليا هنا.", ex: "The ceiling is higher for me here." },
    { en: "It comes down to ...", ar: "الموضوع بيرجع لـ ...", ex: "It comes down to what I want to build." }
  ],
  speak: { en: "Answer the hard question: why are you changing fields, and why should we not see that as a risk?", ar: "جاوب على السؤال الصعب: ليه بتغير مجالك، وليه ده مش مخاطرة علينا؟ ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "career change", ar: "تغيير المسار المهني", ex: "A career change at twenty-six is normal." },
    { en: "transferable skills", ar: "مهارات قابلة للنقل", ex: "Documentation is a transferable skill." },
    { en: "ceiling", ar: "سقف التطور", ex: "The ceiling is higher in design." },
    { en: "starting point", ar: "نقطة البداية", ex: "This is my starting point." },
    { en: "commitment", ar: "التزام", ex: "I can show commitment over years." }
  ],
  read: {
    title: "The risk question",
    text: "Interviewers hear career change and think risk. Your job is to convert it into evidence. Name what transfers, name what you are learning, and name the timeline. Vague passion is not evidence; a certificate, a course, a drawing, a small project is. And do not apologise for the past two years: they are the reason you can do the new job faster than a fresh graduate.",
    qs: [
      { q: "What do interviewers think when they hear career change?", o: ["Risk", "Nothing", "Opportunity only"], a: 0 },
      { q: "What counts as evidence?", o: ["A certificate or a real project", "Passion", "Long answers"], a: 0 },
      { q: "How should you treat your past experience?", o: ["As an advantage", "As a mistake", "As irrelevant"], a: 0 }
    ]
  },
  quiz: [
    { q: "It comes ___ to what I want to build.", o: ["down", "up", "in"], a: 0 },
    { q: "My background is not ___ .", o: ["wasted", "waste", "wasting"], a: 0 },
    { q: "Which answer is strongest?", o: ["I can transfer documentation and scripting, and I have a BIM certificate.", "I love electrical engineering.", "I did not like software."], a: 0 }
  ]
},
{
  d: 35, lvl: "B2.2", theme: "تعبيرات وأفعال مركبة في الشغل", themeEn: "Phrasal verbs at work",
  listen: {
    title: "Office talk",
    note: "B2: أفعال مركبة كتير. امسك المعنى من السياق.",
    text: "Can you follow up on that quote? The supplier keeps putting off the delivery, so I want to pin down a date. We need to sort out the access issue before the team shows up on site. I will look into the permit and get back to you by the end of the day. If it drags on, we might have to push the whole installation back a week."
  },
  qs: [{ q: "What is the supplier doing?", o: ["Putting off the delivery", "Cancelling the order", "Raising the price"], a: 0 },
       { q: "What will he do about the permit?", o: ["Look into it", "Ignore it", "Delegate it"], a: 0 }],
  shadow: ["Can you follow up on that quote?", "We need to sort out the access issue.", "I will get back to you by the end of the day."],
  chunks: [
    { en: "follow up on ...", ar: "يتابع ...", ex: "I will follow up on the quote." },
    { en: "put off", ar: "يأجل", ex: "They put off the delivery again." },
    { en: "sort out", ar: "يحل / يرتب", ex: "We sorted out the access issue." },
    { en: "look into", ar: "يبحث في", ex: "I will look into the permit." },
    { en: "get back to you", ar: "أرد عليك", ex: "I will get back to you today." }
  ],
  speak: { en: "Describe a work problem using at least four phrasal verbs: follow up, put off, sort out, look into, get back to.", ar: "احكي مشكلة شغل باستخدام ٤ أفعال مركبة على الأقل. ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "pin down", ar: "يحدد بدقة", ex: "We need to pin down the date." },
    { en: "drag on", ar: "يتطول", ex: "The discussion dragged on." },
    { en: "show up", ar: "يحضر", ex: "The team showed up at eight." },
    { en: "run through", ar: "يستعرض سريعًا", ex: "Let me run through the plan." },
    { en: "wrap up", ar: "ينهي", ex: "Let's wrap up by five." }
  ],
  read: {
    title: "Why phrasal verbs matter",
    text: "Native speakers use phrasal verbs constantly, and the meaning is rarely the sum of the parts. Put off is not put; it means to move something to a later time. Look into is not look; it means to investigate. You do not need hundreds: forty common ones cover most office talk. Learn them in sentences from your own work, not in lists. When you hear one you do not know, write the whole sentence down and ask later.",
    qs: [
      { q: "What does put off mean?", o: ["Postpone", "Put down", "Cancel"], a: 0 },
      { q: "How many phrasal verbs cover most office talk?", o: ["About forty", "About five hundred", "All of them"], a: 0 },
      { q: "How should you learn them?", o: ["In sentences from your own work", "In alphabetical lists", "By translation only"], a: 0 }
    ]
  },
  quiz: [
    { q: "I will follow ___ on the quote.", o: ["up", "on", "in"], a: 0 },
    { q: "They put ___ the delivery again.", o: ["off", "out", "down"], a: 0 },
    { q: "sort out means:", o: ["resolve", "sort alphabetically", "throw away"], a: 0 }
  ]
}
]);
window.COURSE_DAYS = (window.COURSE_DAYS || []).concat([
{
  d: 36, lvl: "B2.2", theme: "الرأي المتوازن والتحفظ اللغوي", themeEn: "Nuanced opinions and hedging",
  listen: {
    title: "A balanced opinion",
    note: "B2: لاحظ الكلمات اللي بتخفف الحكم: tends to, arguably, to some extent.",
    text: "I would argue that automation tends to remove the boring parts of the job before it removes the interesting ones. That said, the transition is uneven: a company with good documentation absorbs it quickly, whereas one without any tends to struggle for a year or more. To some extent this is a management problem rather than a technology problem. On balance, I think the engineers who write clearly will be the last to be replaced."
  },
  qs: [{ q: "What does he say automation removes first?", o: ["The boring parts", "The interesting parts", "The whole job"], a: 0 },
       { q: "What makes the transition easier?", o: ["Good documentation", "Bigger teams", "New software"], a: 0 }],
  shadow: ["I would argue that automation tends to remove the boring parts first.", "That said, the transition is uneven.", "On balance, I think the engineers who write clearly will last longest."],
  chunks: [
    { en: "I would argue that ...", ar: "أنا أميل للقول إن ...", ex: "I would argue that documentation matters more than tools." },
    { en: "That said, ...", ar: "ومع ذلك ...", ex: "That said, the cost is real." },
    { en: "To some extent ...", ar: "إلى حد ما ...", ex: "To some extent, it is a management problem." },
    { en: "It depends on how you look at it.", ar: "ده بيعتمد على زاوية النظر.", ex: "It depends on how you look at it." },
    { en: "On balance, ...", ar: "في المحصلة ...", ex: "On balance, I think it is a good change." }
  ],
  speak: { en: "Give a balanced opinion on whether AI will replace junior engineers, with one concession and one conclusion.", ar: "ادّي رأي متوازن: هل الـ AI هيستغني عن المهندسين المبتدئين؟ مع تنازل واحد وخلاصة. ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "arguably", ar: "على الأرجح / يمكن القول", ex: "This is arguably the biggest risk." },
    { en: "tends to", ar: "يميل إلى", ex: "It tends to happen in large teams." },
    { en: "uneven", ar: "غير متساوٍ", ex: "Progress is uneven across teams." },
    { en: "whereas", ar: "في حين أن", ex: "He prefers design, whereas she prefers site work." },
    { en: "on balance", ar: "في المحصلة", ex: "On balance, it was the right decision." }
  ],
  read: {
    title: "Hedging is not weakness",
    text: "In English, strong claims invite attack. Hedging, meaning tends to, arguably, in most cases, signals that you have thought about exceptions. Senior engineers hedge in meetings because they know how often the exception arrives. But do not overdo it: a sentence with four hedges says nothing. One qualifier per claim, then commit to a conclusion.",
    qs: [
      { q: "What does hedging signal?", o: ["You have considered exceptions", "You are unsure of everything", "You are polite"], a: 0 },
      { q: "How many hedges per claim?", o: ["One", "Four", "None"], a: 0 },
      { q: "After hedging, you should:", o: ["Commit to a conclusion", "Change the subject", "Ask a question"], a: 0 }
    ]
  },
  quiz: [
    { q: "___ balance, it was the right call.", o: ["On", "In", "At"], a: 0 },
    { q: "He prefers design, ___ she prefers site work.", o: ["whereas", "whereas that", "while that"], a: 0 },
    { q: "Which sentence is properly hedged?", o: ["In most cases, this approach works.", "This always works.", "This never works."], a: 0 }
  ]
},
{
  d: 37, lvl: "C1", theme: "إدارة اجتماع وتلخيصه", themeEn: "Chairing and summarising",
  listen: {
    title: "Closing a meeting",
    note: "C1: اسمع إزاي المدير لخّص وحدد المسؤوليات.",
    text: "Right, let's bring it together. We agreed to keep the November release and drop the reporting module to January. Sara will confirm the revised drawings by Wednesday, and I will take the client conversation. The open question is whether we need a second tester; we will decide that once the scope is fixed. I will circulate the minutes this afternoon, so if I have missed anything, reply on the thread by tomorrow noon."
  },
  qs: [{ q: "What did they agree about the release?", o: ["Keep November and move reporting to January", "Move the release to January", "Cancel the release"], a: 0 },
       { q: "Who will talk to the client?", o: ["The speaker", "Sara", "A tester"], a: 0 }],
  shadow: ["Let's bring it together.", "We agreed to keep the November release.", "I will circulate the minutes this afternoon."],
  chunks: [
    { en: "Let's bring it together.", ar: "خلينا نلخص.", ex: "Right, let's bring it together." },
    { en: "We agreed to ...", ar: "اتفقنا على ...", ex: "We agreed to keep the date." },
    { en: "The open question is ...", ar: "السؤال المفتوح هو ...", ex: "The open question is the budget." },
    { en: "I'll circulate the minutes.", ar: "هوزع محضر الاجتماع.", ex: "I'll circulate the minutes this afternoon." },
    { en: "If I've missed anything, reply on the thread.", ar: "لو فاتني حاجة، رد على الإيميل.", ex: "If I've missed anything, reply on the thread." }
  ],
  speak: { en: "Chair the end of a meeting: summarise three decisions, assign owners and dates, and name one open question.", ar: "اقفل اجتماع: لخص ٣ قرارات، حدد المسؤول والموعد، واذكر سؤال مفتوح. ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "minutes", ar: "محضر الاجتماع", ex: "Please send the minutes." },
    { en: "circulate", ar: "يوزع", ex: "I will circulate the file." },
    { en: "action item", ar: "بند تنفيذي", ex: "Each action item has an owner." },
    { en: "park it", ar: "يأجله لوقت آخر", ex: "Let's park that for now." },
    { en: "take it offline", ar: "يناقشه خارج الاجتماع", ex: "Let's take that offline." }
  ],
  read: {
    title: "The summary is the meeting",
    text: "People remember the summary, not the discussion. A good close names decisions, owners and dates, then flags what is still open. It takes sixty seconds and prevents a week of confusion. If you chair, write the summary before the meeting ends, read it out, and send it the same day. If you do not chair, offer to write it: the person who writes the minutes quietly controls what the project remembers.",
    qs: [
      { q: "What do people remember?", o: ["The summary", "The discussion", "The slides"], a: 0 },
      { q: "What should a close name?", o: ["Decisions, owners and dates", "Opinions", "Attendance"], a: 0 },
      { q: "Who controls what the project remembers?", o: ["The person who writes the minutes", "The loudest person", "The client"], a: 0 }
    ]
  },
  quiz: [
    { q: "We agreed ___ keep the date.", o: ["to", "for", "on"], a: 0 },
    { q: "Let's ___ that offline.", o: ["take", "make", "bring"], a: 0 },
    { q: "The ___ question is the budget.", o: ["open", "opened", "opening"], a: 0 }
  ]
},
{
  d: 38, lvl: "C1", theme: "استماع سريع: الأتمتة والـ AI", themeEn: "Fast monologue: automation and AI",
  listen: {
    title: "A podcast clip",
    note: "C1: أسرع نص في الكورس. اسمع مرتين من غير نص، وبعدين افتحه.",
    text: "What is actually happening in engineering offices is less dramatic than the headlines suggest. The tools are getting better at drafting, at checking clashes, at pulling quantities out of a model. What they are not doing is taking responsibility. Somebody still has to sign the drawing, and that somebody needs to understand why the numbers are what they are. So the skill that appreciates fastest is not speed of drafting. It is judgement, and the ability to explain a decision to a client who is unhappy."
  },
  qs: [{ q: "What are the tools not doing?", o: ["Taking responsibility", "Drafting", "Checking clashes"], a: 0 },
       { q: "Which skill appreciates fastest?", o: ["Judgement and explaining decisions", "Drafting speed", "Typing speed"], a: 0 }],
  shadow: ["The tools are getting better at drafting.", "What they are not doing is taking responsibility.", "Somebody still has to sign the drawing."],
  chunks: [
    { en: "What is actually happening is ...", ar: "اللي بيحصل فعلًا هو ...", ex: "What is actually happening is slower than people think." },
    { en: "Less dramatic than the headlines suggest", ar: "أقل درامية من العناوين", ex: "The change is less dramatic than the headlines suggest." },
    { en: "What they are not doing is ...", ar: "اللي مش بيعملوه هو ...", ex: "What they are not doing is taking responsibility." },
    { en: "The skill that appreciates fastest is ...", ar: "أسرع مهارة بتزيد قيمتها هي ...", ex: "The skill that appreciates fastest is judgement." },
    { en: "Somebody still has to ...", ar: "لازم حد لسه يعمل ...", ex: "Somebody still has to sign it off." }
  ],
  speak: { en: "Summarise that monologue in your own words in 60 seconds, then give your own opinion in two sentences.", ar: "لخص النص بكلامك في دقيقة، وبعدين ادّي رأيك في جملتين. ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "clash detection", ar: "كشف التعارضات", ex: "Clash detection caught the duct." },
    { en: "drafting", ar: "الرسم والإعداد", ex: "Drafting takes less time now." },
    { en: "judgement", ar: "الحكم المهني", ex: "Judgement is the hard part." },
    { en: "liability", ar: "المسؤولية القانونية", ex: "The signature carries liability." },
    { en: "appreciate", ar: "تزيد قيمته", ex: "That skill appreciates over time." }
  ],
  read: {
    title: "Where the value moves",
    text: "Every automation wave moves value from doing to deciding. When drafting becomes cheap, drafting stops being a differentiator. What remains scarce is the person who can look at a model and say: this will not work on site, and here is why. That person needs two things that no model has: site memory and the trust of a client. Build both deliberately, and the tools become your advantage rather than your replacement.",
    qs: [
      { q: "Where does value move?", o: ["From doing to deciding", "From design to sales", "From site to office"], a: 0 },
      { q: "What stays scarce?", o: ["Judgement and trust", "Drafting speed", "Software licences"], a: 0 },
      { q: "What should you build deliberately?", o: ["Site memory and client trust", "A bigger portfolio of drawings", "More certificates"], a: 0 }
    ]
  },
  quiz: [
    { q: "What they are not doing ___ taking responsibility.", o: ["is", "are", "be"], a: 0 },
    { q: "That skill ___ over time.", o: ["appreciates", "appreciate", "appreciating"], a: 0 },
    { q: "Which word means responsibility in law?", o: ["liability", "ability", "reliability"], a: 0 }
  ]
},
{
  d: 39, lvl: "C1", theme: "الإقناع والرد على الاعتراضات", themeEn: "Persuading and handling objections",
  listen: {
    title: "Selling yourself under pressure",
    note: "C1: اسمع إزاي حوّل الاعتراض لصالحه.",
    text: "You are right that I do not have five years in electrical design. What I do have is two years of shipping software under real deadlines, which is why I am comfortable with documentation and revisions. If your concern is site experience, I would ask for a three-month trial with clear targets. If I do not hit them, you have lost three months. If I do, you have an engineer who can also automate half of your reporting."
  },
  qs: [{ q: "What does he offer instead of experience?", o: ["A three-month trial with targets", "A lower salary", "Free work"], a: 0 },
       { q: "What extra value does he mention?", o: ["Automating reporting", "Speaking three languages", "Driving"], a: 0 }],
  shadow: ["You are right that I do not have five years in design.", "If your concern is site experience, I would ask for a trial.", "If I do, you have an engineer who can also automate reporting."],
  chunks: [
    { en: "You are right that ...", ar: "معاك حق إن ...", ex: "You are right that I am early in my career." },
    { en: "What I do have is ...", ar: "اللي عندي فعلًا هو ...", ex: "What I do have is delivery experience." },
    { en: "If your concern is ..., ...", ar: "لو قلقك هو ...، ...", ex: "If your concern is the language, I am working on it daily." },
    { en: "If I don't hit them, you have lost three months.", ar: "لو محققتهمش، هتكون خسرت ٣ شهور.", ex: "If I don't hit them, you have lost three months." },
    { en: "That is a fair objection.", ar: "ده اعتراض منطقي.", ex: "That is a fair objection, and here is my answer." }
  ],
  speak: { en: "Handle the objection: you are too junior for this role. Concede, reframe, and offer a low-risk way to prove it.", ar: "اتعامل مع الاعتراض: انت صغير على الوظيفة دي. اعترف، أعِد الصياغة، واقترح طريقة منخفضة المخاطرة. ٩٠ ثانية.", sec: 90 },
  vocab: [
    { en: "objection", ar: "اعتراض", ex: "That is a common objection." },
    { en: "concede", ar: "يعترف بصحة نقطة", ex: "I concede that point." },
    { en: "reframe", ar: "يعيد صياغة الإطار", ex: "Let me reframe the question." },
    { en: "trial period", ar: "فترة تجربة", ex: "A three-month trial period is fair." },
    { en: "low risk", ar: "مخاطرة منخفضة", ex: "This is a low-risk decision for you." }
  ],
  read: {
    title: "Concede, then redirect",
    text: "Arguing with an objection makes it stronger. Conceding costs you nothing and buys attention. The pattern is: agree with the part that is true, state what you do have, then offer a test with a clear measure. Interviewers rarely accept a trial in a formal process, but the offer itself changes how they read you: it says you are confident in your own learning speed.",
    qs: [
      { q: "What happens when you argue with an objection?", o: ["It gets stronger", "It disappears", "Nothing"], a: 0 },
      { q: "What is the pattern?", o: ["Concede, state what you have, offer a test", "Deny, defend, repeat", "Change the subject"], a: 0 },
      { q: "What does offering a trial signal?", o: ["Confidence in your learning speed", "Desperation", "Weakness"], a: 0 }
    ]
  },
  quiz: [
    { q: "You are right ___ I am early in my career.", o: ["that", "what", "which"], a: 0 },
    { q: "What I ___ have is delivery experience.", o: ["do", "does", "did"], a: 0 },
    { q: "That is a ___ objection.", o: ["fair", "fairly", "fairness"], a: 0 }
  ]
},
{
  d: 40, lvl: "C1", theme: "الختام: انترفيو كامل بمستوى C1", themeEn: "Final: the full C1 interview",
  listen: {
    title: "A senior answer",
    note: "آخر نص. اسمعه مرة واحدة بس، وبعدين لخصه في ٣ جمل.",
    text: "What I would bring in the first six months is a reliable pair of hands on the documentation side, so the senior engineers spend less time fixing drawings. In the second half of the year I would want to own a small package end to end, probably the lighting on one floor. Beyond that, my goal is to be the person who can take a client meeting alone and come back with a clear scope. I am not there yet, but that is the direction."
  },
  qs: [{ q: "What does he offer in the first six months?", o: ["Reliable documentation work", "A new client", "A new software"], a: 0 },
       { q: "What is his longer-term goal?", o: ["Take client meetings alone", "Become a manager", "Leave the company"], a: 0 }],
  shadow: ["What I would bring in the first six months is a reliable pair of hands.", "I would want to own a small package end to end.", "I am not there yet, but that is the direction."],
  chunks: [
    { en: "What I would bring is ...", ar: "اللي هقدمه هو ...", ex: "What I would bring is reliability." },
    { en: "In the first six months, ...", ar: "في أول ٦ شهور ...", ex: "In the first six months I would focus on documentation." },
    { en: "I would want to own ...", ar: "هكون عايز أتولى ...", ex: "I would want to own one package." },
    { en: "I am not there yet, but that is the direction.", ar: "لسه مش وصلت، بس ده الاتجاه.", ex: "I am not there yet, but that is the direction." },
    { en: "That is where I see myself.", ar: "ده المكان اللي بشوف نفسي فيه.", ex: "That is where I see myself in two years." }
  ],
  speak: { en: "Full C1 mock: your 90-second pitch, one technical story, one failure and what you learned, and two questions for them. Three minutes.", ar: "انترفيو C1 كامل: عرض ٩٠ ثانية، قصة تقنية، فشل واتعلمت إيه، وسؤالين ليهم. ٣ دقايق.", sec: 180 },
  vocab: [
    { en: "own a package", ar: "يتولى حزمة عمل كاملة", ex: "She owns the lighting package." },
    { en: "reliable", ar: "يُعتمد عليه", ex: "He is reliable under pressure." },
    { en: "direction", ar: "اتجاه", ex: "That is the direction I want." },
    { en: "end to end", ar: "من البداية للنهاية", ex: "I want to own it end to end." },
    { en: "scope", ar: "نطاق العمل", ex: "Come back with a clear scope." }
  ],
  read: {
    title: "What separates B2 from C1",
    text: "B2 answers the question. C1 answers the question and shows the shape of your thinking: what you would do first, what you would not do, and why. It is not about big words. It is about structure, precision, and the confidence to say I am not there yet. At C1 you are not performing fluency. You are using the language to do work.",
    qs: [
      { q: "What does C1 add to a B2 answer?", o: ["The shape of your thinking", "Longer sentences", "More vocabulary"], a: 0 },
      { q: "C1 is not about:", o: ["Big words", "Structure", "Precision"], a: 0 },
      { q: "At C1 you use language to:", o: ["Do work", "Perform fluency", "Show off"], a: 0 }
    ]
  },
  quiz: [
    { q: "What I would bring ___ reliability.", o: ["is", "are", "be"], a: 0 },
    { q: "I am not there ___, but that is the direction.", o: ["yet", "still", "already"], a: 0 },
    { q: "That is ___ I see myself in two years.", o: ["where", "when", "which"], a: 0 }
  ]
}
]);
window.LISTEN_QS = {
1: [{ q: "What time does Omar start work?", o: ["Six thirty", "Eight", "Nine"], a: 1 },
    { q: "What is his problem?", o: ["The traffic", "His salary", "His English teacher"], a: 0 }],
2: [{ q: "How far is Belbeis from Cairo?", o: ["About eighteen kilometers", "About eighty kilometers", "About eight kilometers"], a: 1 },
    { q: "How many people are in the team?", o: ["Five", "Four", "Nine"], a: 0 }],
3: [{ q: "When is the interview?", o: ["Sunday at ten thirty", "Sunday at ten thirteen", "Saturday at ten thirty"], a: 0 },
    { q: "When did the last project start?", o: ["The third of March", "The thirtieth of March", "The third of May"], a: 0 }],
4: [{ q: "Which framework does he build with?", o: ["Angular", "React", "Vue"], a: 0 },
    { q: "What time is the short meeting?", o: ["At nine", "At ten", "At six"], a: 1 }],
5: [{ q: "What does he do before breakfast?", o: ["Checks email", "Goes to the gym", "Reads a book"], a: 0 },
    { q: "What time does he take a break?", o: ["At one", "At six", "At nine"], a: 0 }],
6: [{ q: "Why can't he attend the meeting at two?", o: ["He has a site visit at one", "He is on holiday", "He has another call"], a: 0 },
    { q: "What time does he suggest?", o: ["One", "Three", "Four"], a: 2 }],
7: [{ q: "Which tool can he NOT use yet?", o: ["DIALux", "Revit", "AutoCAD"], a: 1 },
    { q: "What does he say about learning?", o: ["He learns fast with a real project", "He needs a course first", "He cannot learn alone"], a: 0 }],
8: [{ q: "How long did he work in the small company?", o: ["Two years", "Two months", "Three years"], a: 0 },
    { q: "What did he build there?", o: ["Three internal systems", "One mobile app", "A website"], a: 0 }],
9: [{ q: "When did he graduate?", o: ["2024", "2025", "2023"], a: 1 },
    { q: "What was his graduation project?", o: ["A maintenance app", "A dashboard", "A game"], a: 0 }],
10: [{ q: "What database do they use?", o: ["MongoDB", "MySQL", "PostgreSQL"], a: 2 },
     { q: "What do they use for authentication?", o: ["JWT", "Sessions only", "Cookies only"], a: 0 }],
11: [{ q: "What is his main worry?", o: ["Building the wrong thing", "The salary", "The team size"], a: 0 },
     { q: "Which question does he ask about the drawings?", o: ["Who is checking them", "Who printed them", "Who signed them"], a: 0 }],
12: [{ q: "What does he ask the caller to do?", o: ["Speak slower", "Send an email", "Call tomorrow"], a: 0 },
     { q: "What will he do after the call?", o: ["Send an email", "Visit the office", "Call back"], a: 0 }],
13: [{ q: "When will he start?", o: ["The first of January", "The first of February", "Next Sunday"], a: 0 },
     { q: "What is attached?", o: ["Documents and a signed contract", "A photo", "A drawing"], a: 0 }],
14: [{ q: "How long did the dashboard take?", o: ["Two days", "Two weeks", "Two months"], a: 1 },
     { q: "What was the problem before?", o: ["Checking five spreadsheets every morning", "No internet", "No data at all"], a: 0 }],
15: [{ q: "What does he want to move toward?", o: ["Electrical design", "Management", "Sales"], a: 0 },
     { q: "What is he looking for?", o: ["A role using both sides", "A remote job only", "A bigger salary only"], a: 0 }],
16: [{ q: "What kind of projects does the company work on?", o: ["Commercial buildings and hospitals", "Cars", "Roads"], a: 0 },
     { q: "Why does the role fit him?", o: ["They use BIM and he finished a BIM course", "It is close to his home", "It pays more"], a: 0 }],
17: [{ q: "What is his strength?", o: ["He finishes what he starts", "He works late", "He never asks for help"], a: 0 },
     { q: "What is his weakness?", o: ["Speaking in front of a group", "Writing code", "English reading"], a: 0 }],
18: [{ q: "What was the real cause of the problem?", o: ["A wrong configuration value", "A missing page", "A slow server"], a: 0 },
     { q: "What did he add to prevent it?", o: ["A test", "A meeting", "A new server"], a: 0 }],
19: [{ q: "What is his blocker?", o: ["Waiting for test API keys", "No laptop", "A team member left"], a: 0 },
     { q: "If the keys do not arrive by noon, what will he do?", o: ["Start the export feature", "Go home", "Ask the client"], a: 0 }],
20: [{ q: "What voltage does the transformer step down to?", o: ["Four hundred volts", "Eleven thousand volts", "Two hundred and twenty volts"], a: 0 },
     { q: "What does an RCD protect against?", o: ["Earth leakage", "Overvoltage", "Low power factor"], a: 0 }],
21: [{ q: "What do shop drawings show?", o: ["Where conduits and panels go", "The project cost", "The staff list"], a: 0 },
     { q: "What does the bill of quantities tell the client?", o: ["How much cable and how many fittings", "The design style", "The timeline only"], a: 0 }],
22: [{ q: "Why did he take over the delivery?", o: ["His team lead was on leave", "He was the manager", "The client asked for him"], a: 0 },
     { q: "What was the result?", o: ["They delivered one day early", "They delivered late", "The client cancelled"], a: 0 }],
23: [{ q: "What does he ask the interviewer to do?", o: ["Say it again, a little slower", "Speak in Arabic", "Send an email"], a: 0 },
     { q: "What does he want to understand at the end?", o: ["The team structure", "The salary", "The holiday policy"], a: 0 }],
24: [{ q: "What does gonna mean?", o: ["Going to", "Got to", "Going for"], a: 0 },
     { q: "What does lemme mean?", o: ["Let me", "Leave me", "Let him"], a: 0 }],
25: [{ q: "What is his current package?", o: ["Twelve thousand a month", "Fifteen thousand a month", "Eighteen thousand a month"], a: 0 },
     { q: "What is his notice period?", o: ["One week", "One month", "Two months"], a: 0 }],
26: [{ q: "What runs automatically after the review?", o: ["The tests", "The release", "The design"], a: 0 },
     { q: "When do they usually release to production?", o: ["Thursday morning", "Friday night", "Sunday morning"], a: 0 }],
27: [{ q: "What would he do first with a new tool?", o: ["Read the documentation", "Ask for a course", "Skip it"], a: 0 },
     { q: "How long to get productive?", o: ["Two or three weeks", "Two years", "One day"], a: 0 }],
28: [{ q: "What does the interviewer offer him?", o: ["Water", "A laptop", "A taxi"], a: 0 },
     { q: "What happens at the end of the interview?", o: ["He can ask questions", "He signs the contract", "He takes a test"], a: 0 }],
29: [{ q: "Where does a component get its data from?", o: ["A service", "The HTML file", "The database directly"], a: 0 },
     { q: "Why does the page stay fast?", o: ["Angular updates only the changed part", "The data is small", "They use no images"], a: 0 }],
30: [{ q: "How long does he want to stay and grow?", o: ["At least three years", "One year", "Six months"], a: 0 },
     { q: "What does he say he brings?", o: ["Speed of learning and finishing", "A big network", "Ten years of experience"], a: 0 }],
31: [{ q: "What does he think is not realistic?", o: ["The budget", "The timeline", "The team size"], a: 1 },
     { q: "What does he suggest they do?", o: ["Keep the date and cut one feature", "Compress testing into two days", "Move the release date"], a: 0 }],
32: [{ q: "Why was the submittal delayed?", o: ["The consultant sent comments on the drawings", "The team was on holiday", "The client changed the scope"], a: 0 },
     { q: "What did he send to protect the programme?", o: ["The revised drawings", "The panel schedule", "The invoice", "The minutes"], a: 1 }],
33: [{ q: "What is the demand after diversity?", o: ["About two hundred and fifty kilowatts", "About one hundred and twenty kilowatts", "About eighty kilowatts"], a: 2 },
     { q: "Which feeder is the longest?", o: ["The workshop", "The ground floor", "The roof"], a: 0 }],
34: [{ q: "Why does he want to leave software?", o: ["He dislikes programming", "The hours are too long", "He wants to build physical things"], a: 2 },
     { q: "What does he say about his software background?", o: ["It is not wasted", "It is too short to count", "It is a problem for him"], a: 0 }],
35: [{ q: "What is the supplier doing?", o: ["Raising the price", "Putting off the delivery", "Cancelling the order"], a: 1 },
     { q: "What will he do about the permit?", o: ["Ask the client to send it", "Look into it and reply by the end of the day", "Cancel the installation"], a: 1 }],
36: [{ q: "Which parts of the job does automation remove first?", o: ["The boring parts", "The interesting parts", "The best-paid parts"], a: 0 },
     { q: "Which engineers does he think will be replaced last?", o: ["The fastest ones", "The oldest ones", "The ones who write clearly"], a: 2 }],
37: [{ q: "What are they dropping to January?", o: ["The November release", "The reporting module", "The revised drawings"], a: 1 },
     { q: "Who will confirm the revised drawings?", o: ["Sara", "The client", "The second tester"], a: 0 }],
38: [{ q: "What are the tools NOT doing?", o: ["Drafting", "Checking clashes", "Taking responsibility"], a: 2 },
     { q: "Which skill is gaining value fastest?", o: ["Drafting speed", "Judgement", "Software knowledge"], a: 1 }],
39: [{ q: "What does he offer if they worry about site experience?", o: ["A lower salary", "A longer contract", "A three-month trial with clear targets"], a: 2 },
     { q: "What extra value does he mention?", o: ["He can automate half of their reporting", "He can manage the team", "He can design lighting"], a: 0 }],
40: [{ q: "What does he want to own in the second half of the year?", o: ["The whole department", "The documentation team", "A small package end to end"], a: 2 },
     { q: "What is his longer-term goal?", o: ["To become a manager", "To take a client meeting alone and come back with a clear scope", "To move abroad"], a: 1 }]
};
