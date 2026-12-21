/* Placement assessment: 24 items, four skills, progressive difficulty. */
window.PLACEMENT = {
  intro: "اختبار تحديد مستوى حقيقي: ٢٤ سؤال على ٤ مهارات — قواعد، مفردات، قراءة، واستماع. بيبدأ سهل ويصعّب. خد وقتك، ومفيش عقاب على الغلط.",
  minutes: 12,
  sections: [
    {
      id: "grammar", name: "القواعد", icon: "✅", line: "من المضارع البسيط لحد الجمل الشرطية المتقدمة",
      items: [
        { q: "She ___ to work by bus every day.", o: ["go", "goes", "going"], a: 1 },
        { q: "They ___ the project last week.", o: ["finish", "finished", "have finish"], a: 1 },
        { q: "I ___ here since 2020.", o: ["work", "am working", "have worked"], a: 2 },
        { q: "This cable is ___ than the old one.", o: ["thick", "thicker", "thickest"], a: 1 },
        { q: "If it ___, we will stop the work.", o: ["rains", "will rain", "rained"], a: 0 },
        { q: "The report ___ yesterday by the consultant.", o: ["approved", "was approved", "is approving"], a: 1 },
        { q: "He said he ___ the file already.", o: ["sent", "has sent", "had sent"], a: 2 },
        { q: "If I ___ more time, I would practise every day.", o: ["have", "had", "will have"], a: 1 },
        { q: "Not only ___ late, but he also forgot the file.", o: ["he was", "was he", "he is"], a: 1 },
        { q: "I'd rather you ___ that decision later.", o: ["make", "made", "will make"], a: 1 }
      ]
    },
    {
      id: "vocab", name: "المفردات", icon: "🔧", line: "كلمات الشغل والمصطلحات التقنية",
      items: [
        { q: "A meeting that is postponed is ___.", o: ["cancelled", "moved to a later time", "shortened"], a: 1 },
        { q: "The ___ lists how much cable and how many fittings the job needs.", o: ["bill of quantities", "load schedule", "shop drawing"], a: 0 },
        { q: "A bug that appears only sometimes is ___.", o: ["critical", "intermittent", "cosmetic"], a: 1 },
        { q: "The design has a comfortable ___ for future extension.", o: ["margin", "mark", "measure"], a: 0 },
        { q: "If something is arguably true, it is ___.", o: ["definitely true", "reasonable to argue", "completely false"], a: 1 },
        { q: "To mitigate a risk means to ___.", o: ["ignore it", "reduce its effect", "increase it"], a: 1 }
      ]
    },
    {
      id: "reading", name: "القراءة", icon: "📖", line: "نص تقني قصير وأسئلة عليه",
      passage: "Cable sizing is not only about current. You start with the load current from the load schedule, then choose a cable that carries it with a safety margin. Next you check the voltage drop over the actual length: a long run can fail even when the current is correct. Finally you check the breaker setting so that the cable is protected. If any of the three checks fails, you go up one cable size and repeat. Most site arguments about cable size come from skipping the second check.",
      items: [
        { q: "What do you start with?", o: ["The cable colour", "The load current", "The panel size"], a: 1 },
        { q: "Why is voltage drop checked?", o: ["A long run can fail even with correct current", "It changes the cable type", "It is optional"], a: 0 },
        { q: "What do you do if a check fails?", o: ["Reduce the breaker", "Go up one cable size", "Ignore it"], a: 1 },
        { q: "Where do most site arguments come from?", o: ["Skipping the voltage drop check", "Wrong tools", "The client"], a: 0 }
      ]
    },
    {
      id: "listening", name: "الاستماع", icon: "🎧", line: "تسمع جمل بسرعة طبيعية وتجاوب — مرة واحدة كفاية",
      items: [
        { say: "The interview is on Sunday at ten thirty, and please arrive ten minutes early.", q: "When is the interview?", o: ["Sunday at ten thirty", "Sunday at ten thirteen", "Saturday at ten thirty"], a: 0 },
        { say: "I can read drawings and use DIALux, but I cannot use Revit yet.", q: "Which tool can he not use yet?", o: ["DIALux", "Revit", "AutoCAD"], a: 1 },
        { say: "We had to push the release back a week because the testing took longer than we planned.", q: "Why was the release pushed back?", o: ["Testing took longer", "The client cancelled", "The team left"], a: 0 },
        { say: "What I would suggest is keeping the release date and cutting one feature instead of compressing testing.", q: "What does he suggest?", o: ["Compressing testing", "Cutting one feature", "Hiring more testers"], a: 1 }
      ]
    }
  ],
  bands: [
    { min: 0, day: 1, level: "A1", title: "من الأساسيات", msg: "هتبدأ من أول يوم: جمل قصيرة، استماع بطيء، ومفردات الشغل. الطريق هيوصلك لمستوى أعلى بسرعة لو التزمت يوميًا." },
    { min: 7, day: 9, level: "A2", title: "أساس موجود", msg: "بتفهم الجمل البسيطة وتقدر تعبّر عن نفسك. هتبدأ من يوم ٩: ماضي الشغل، تعليمك، والـ tech stack بتاعك." },
    { min: 12, day: 17, level: "B1", title: "جاهز للانترفيو", msg: "مستواك بيسمحلك تدخل انترفيو حقيقي. هتبدأ من يوم ١٧: قوة وضعف، مشكلة وحل، وتحديث الفريق." },
    { min: 17, day: 25, level: "B2", title: "مستوى شغل", msg: "بتتعامل مع نصوص تقنية ومواقف ضغط. هتبدأ من يوم ٢٥: مرتب، تفاوض، وعمليات تقنية." },
    { min: 21, day: 31, level: "C1", title: "مستوى متقدم", msg: "بتفهم الكلام السريع وتقدر تدير موقف. هتبدأ من يوم ٣١: تفاوض، اعتراضات، وتقديم تقني — والـ C1 كامل من يوم ٣٦." }
  ]
};
