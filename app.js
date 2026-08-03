(() => {
  "use strict";

  const STORAGE_KEY = "kalimati-state-v1";
  const root = document.getElementById("main-content");
  const modalRoot = document.getElementById("modal-root");
  const toastRoot = document.getElementById("toast-root");
  const offlineBadge = document.getElementById("offline-badge");

  const navItems = [
    { id: "home", label: "الرئيسية", icon: "home" },
    { id: "learn", label: "أتعلّم", icon: "learn" },
    { id: "games", label: "ألعب", icon: "game" },
    { id: "library", label: "مكتبتي", icon: "library" },
    { id: "more", label: "المزيد", icon: "more" }
  ];

  const learningPaths = [
    { id: "letters", title: "الحروف", subtitle: "أصواتها وأشكالها", icon: "أ", progress: 34, bg: "#ebe6ff", color: "#735bbb", lessonId: "letters-ba" },
    { id: "numbers", title: "الأرقام", subtitle: "نعدّ ونكتب", icon: "١٢٣", progress: 18, bg: "#fff0c2", color: "#b47c10", lessonId: "numbers-five" },
    { id: "words", title: "الكلمات", subtitle: "صور ونطق واضح", icon: "🍎", progress: 27, bg: "#dff3ef", color: "#087f83", lessonId: "words-family" },
    { id: "verbs", title: "الأفعال", subtitle: "ماذا نفعل؟", icon: "🏃", progress: 12, bg: "#ffe0d9", color: "#d85f4c", lessonId: "verbs-day" },
    { id: "sentences", title: "الجمل", subtitle: "نبني معنى كاملاً", icon: "💬", progress: 9, bg: "#deefff", color: "#327db4", lessonId: "sentences-hello" },
    { id: "conversations", title: "المحادثة", subtitle: "مواقف من الحياة", icon: "👋", progress: 4, bg: "#e7f3df", color: "#4d8a3a", lessonId: "conversation-shop" },
    { id: "stories", title: "القصص", subtitle: "نقرأ ونكتشف", icon: "📖", progress: 0, bg: "#f4e7ff", color: "#8c58ae", lessonId: "story-seed" }
  ];

  const modules = [
    { id: "letters-ba", path: "letters", title: "حرف الباء", subtitle: "اسمع، لاحظ، ثم اكتب", icon: "ب", progress: 40, minutes: 6 },
    { id: "letters-seen", path: "letters", title: "حرف السين", subtitle: "صوت السين في كلمات مألوفة", icon: "س", progress: 0, minutes: 6 },
    { id: "numbers-five", path: "numbers", title: "من ١ إلى ٥", subtitle: "نعدّ الأشياء ونكتب الرقم", icon: "٥", progress: 20, minutes: 7 },
    { id: "words-family", path: "words", title: "عائلتي", subtitle: "أم، أب، أخ، أخت وبيت", icon: "👨‍👩‍👧", progress: 0, minutes: 8 },
    { id: "verbs-day", path: "verbs", title: "يومي الجميل", subtitle: "أستيقظ، آكل، ألعب وأنام", icon: "☀️", progress: 0, minutes: 8 },
    { id: "sentences-hello", path: "sentences", title: "أعرّف بنفسي", subtitle: "اسمي… وأنا أحب…", icon: "🙂", progress: 0, minutes: 7 },
    { id: "conversation-shop", path: "conversations", title: "في المتجر", subtitle: "أطلب وأسأل بأدب", icon: "🛍️", progress: 0, minutes: 9 },
    { id: "story-seed", path: "stories", title: "البذرة الصغيرة", subtitle: "قصة قصيرة مع أسئلة", icon: "🌱", progress: 0, minutes: 10 }
  ];

  const lessonCatalog = {
    "letters-ba": {
      id: "letters-ba",
      title: "حرف الباء",
      type: "letter",
      target: "ب",
      intro: "له صوت لطيف، وتحته نقطة واحدة.",
      forms: [["ب", "منفصل"], ["بـ", "أول الكلمة"], ["ـبـ", "وسط الكلمة"], ["ـب", "آخر الكلمة"]],
      vocabulary: [
        { word: "بَطَّة", emoji: "🦆", example: "هذه بَطَّة.", libraryId: "duck" },
        { word: "بَاب", emoji: "🚪", example: "هذا بَاب.", libraryId: "door" },
        { word: "كِتَاب", emoji: "📘", example: "عندي كِتَاب.", libraryId: "book" }
      ],
      quiz: {
        prompt: "أي صورة تبدأ بحرف الباء؟",
        answer: "بَطَّة",
        options: [
          { word: "أَسَد", emoji: "🦁", bg: "#fff0c2" },
          { word: "بَطَّة", emoji: "🦆", bg: "#dff3ef" },
          { word: "شَمْس", emoji: "☀️", bg: "#ffe0d9" },
          { word: "قَمَر", emoji: "🌙", bg: "#ebe6ff" }
        ]
      }
    },
    "letters-seen": {
      id: "letters-seen",
      title: "حرف السين",
      type: "letter",
      target: "س",
      intro: "صوته مثل نسمة هادئة: سَ، سِ، سُ.",
      forms: [["س", "منفصل"], ["سـ", "أول الكلمة"], ["ـسـ", "وسط الكلمة"], ["ـس", "آخر الكلمة"]],
      vocabulary: [
        { word: "سَمَك", emoji: "🐟", example: "هذا سَمَك.", libraryId: "fish" },
        { word: "سَيَّارَة", emoji: "🚗", example: "هذه سَيَّارَة.", libraryId: "car" },
        { word: "شَمْس", emoji: "☀️", example: "الشَّمْسُ مُشْرِقَة.", libraryId: "sun" }
      ],
      quiz: {
        prompt: "أي صورة تبدأ بحرف السين؟",
        answer: "سَمَك",
        options: [
          { word: "سَمَك", emoji: "🐟", bg: "#deefff" },
          { word: "بَيْت", emoji: "🏠", bg: "#ffe0d9" },
          { word: "وَرْدَة", emoji: "🌷", bg: "#f4e7ff" },
          { word: "قَلَم", emoji: "✏️", bg: "#fff0c2" }
        ]
      }
    },
    "numbers-five": {
      id: "numbers-five",
      title: "من ١ إلى ٥",
      type: "number",
      target: "٥",
      intro: "نعدّ معاً حتى خمسة، ثم نكتب الرقم.",
      forms: [["١", "واحد"], ["٢", "اثنان"], ["٣", "ثلاثة"], ["٥", "خمسة"]],
      vocabulary: [
        { word: "وَاحِد", emoji: "🍎", example: "تُفَّاحَةٌ وَاحِدَة." },
        { word: "ثَلَاثَة", emoji: "⭐⭐⭐", example: "ثَلَاثُ نُجُوم." },
        { word: "خَمْسَة", emoji: "🖐️", example: "خَمْسَةُ أَصَابِع." }
      ],
      quiz: {
        prompt: "أين توجد خمسة أشياء؟",
        answer: "خَمْسَة",
        options: [
          { word: "وَاحِد", emoji: "⭐", bg: "#fff0c2" },
          { word: "اثْنَان", emoji: "🍎🍎", bg: "#ffe0d9" },
          { word: "خَمْسَة", emoji: "🌸🌸🌸🌸🌸", bg: "#f4e7ff" },
          { word: "ثَلَاثَة", emoji: "⚽⚽⚽", bg: "#dff3ef" }
        ]
      }
    },
    "words-family": {
      id: "words-family",
      title: "عائلتي",
      type: "word",
      target: "أم",
      intro: "نتعرّف إلى كلمات قريبة من قلوبنا.",
      forms: [["أُمّ", "mother"], ["أَب", "father"], ["أَخ", "brother"], ["أُخْت", "sister"]],
      vocabulary: [
        { word: "أُمّ", emoji: "👩", example: "هَذِهِ أُمِّي.", libraryId: "mother" },
        { word: "أَب", emoji: "👨", example: "هَذَا أَبِي.", libraryId: "father" },
        { word: "بَيْت", emoji: "🏠", example: "هَذَا بَيْتِي.", libraryId: "house" }
      ],
      quiz: {
        prompt: "استمع ثم اختر: أُمّ",
        answer: "أُمّ",
        options: [
          { word: "أَب", emoji: "👨", bg: "#deefff" },
          { word: "أُمّ", emoji: "👩", bg: "#ffe0d9" },
          { word: "طِفْل", emoji: "🧒", bg: "#fff0c2" },
          { word: "بَيْت", emoji: "🏠", bg: "#dff3ef" }
        ]
      }
    },
    "verbs-day": {
      id: "verbs-day",
      title: "يومي الجميل",
      type: "verb",
      target: "آكل",
      intro: "الفعل يخبرنا ماذا نفعل.",
      forms: [["أَلْعَب", "play"], ["آكُل", "eat"], ["أَقْرَأ", "read"], ["أَنَام", "sleep"]],
      vocabulary: [
        { word: "أَلْعَب", emoji: "⚽", example: "أَنَا أَلْعَبُ بِالْكُرَةِ.", libraryId: "play" },
        { word: "آكُل", emoji: "🥣", example: "أَنَا آكُلُ الطَّعَامَ.", libraryId: "eat" },
        { word: "أَنَام", emoji: "😴", example: "أَنَا أَنَامُ لَيْلًا.", libraryId: "sleep" }
      ],
      quiz: {
        prompt: "من الذي يقرأ؟",
        answer: "أَقْرَأ",
        options: [
          { word: "أَنَام", emoji: "😴", bg: "#ebe6ff" },
          { word: "أَشْرَب", emoji: "🥛", bg: "#deefff" },
          { word: "أَقْرَأ", emoji: "🧒📖", bg: "#fff0c2" },
          { word: "أَرْكُض", emoji: "🏃", bg: "#dff3ef" }
        ]
      }
    },
    "sentences-hello": {
      id: "sentences-hello",
      title: "أعرّف بنفسي",
      type: "sentence",
      target: "اسمي",
      intro: "نرتّب الكلمات لنصنع جملة مفيدة.",
      forms: [["أَنَا", "I"], ["اِسْمِي", "my name"], ["أُحِبّ", "I like"], ["أَسْكُن", "I live"]],
      vocabulary: [
        { word: "اِسْمِي سَارَة", emoji: "🙂", example: "مَرْحَبًا، اِسْمِي سَارَة." },
        { word: "أَنَا طِفْل", emoji: "🧒", example: "أَنَا طِفْلٌ سَعِيدٌ." },
        { word: "أُحِبُّ الْقِرَاءَة", emoji: "📚", example: "أَنَا أُحِبُّ الْقِرَاءَةَ." }
      ],
      quiz: {
        prompt: "أي جملة مناسبة للتعريف بالاسم؟",
        answer: "اِسْمِي سَارَة",
        options: [
          { word: "صَبَاحُ الْخَيْر", emoji: "☀️", bg: "#fff0c2" },
          { word: "اِسْمِي سَارَة", emoji: "🙂", bg: "#dff3ef" },
          { word: "أُرِيدُ مَاءً", emoji: "💧", bg: "#deefff" },
          { word: "إِلَى اللِّقَاء", emoji: "👋", bg: "#ffe0d9" }
        ]
      }
    },
    "conversation-shop": {
      id: "conversation-shop",
      title: "في المتجر",
      type: "conversation",
      target: "أريد",
      intro: "نطلب ما نحتاجه بصوت واضح وكلمات مهذبة.",
      forms: [["أُرِيدُ", "I want"], ["مِنْ فَضْلِكَ", "please"], ["كَمِ السِّعْر؟", "how much?"], ["شُكْرًا", "thank you"]],
      vocabulary: [
        { word: "أُرِيدُ تُفَّاحًا", emoji: "🍎", example: "أُرِيدُ تُفَّاحًا، مِنْ فَضْلِكَ." },
        { word: "كَمِ السِّعْر؟", emoji: "🏷️", example: "كَمْ سِعْرُ الْكِتَابِ؟" },
        { word: "شُكْرًا", emoji: "🤝", example: "شُكْرًا لَكَ." }
      ],
      quiz: {
        prompt: "كيف نطلب التفاح بأدب؟",
        answer: "أُرِيدُ تُفَّاحًا",
        options: [
          { word: "أُرِيدُ تُفَّاحًا", emoji: "🍎", bg: "#ffe0d9" },
          { word: "أَنَا نَائِم", emoji: "😴", bg: "#ebe6ff" },
          { word: "هَذَا بَاب", emoji: "🚪", bg: "#dff3ef" },
          { word: "الشَّمْسُ سَاطِعَة", emoji: "☀️", bg: "#fff0c2" }
        ]
      }
    },
    "story-seed": {
      id: "story-seed",
      title: "البذرة الصغيرة",
      type: "story",
      target: "بذرة",
      intro: "نقرأ قصة قصيرة، ثم نجيب عن سؤالها.",
      forms: [["بِذْرَة", "seed"], ["مَاء", "water"], ["شَمْس", "sun"], ["زَهْرَة", "flower"]],
      vocabulary: [
        { word: "بِذْرَة صَغِيرَة", emoji: "🌰", example: "وَجَدَتْ لَيْلَى بِذْرَةً صَغِيرَةً." },
        { word: "سَقَتْهَا بِالْمَاءِ", emoji: "💧", example: "سَقَتْ لَيْلَى الْبِذْرَةَ بِالْمَاءِ." },
        { word: "صَارَتْ زَهْرَة", emoji: "🌻", example: "نَمَتِ الْبِذْرَةُ وَصَارَتْ زَهْرَةً." }
      ],
      quiz: {
        prompt: "ماذا صارت البذرة؟",
        answer: "زَهْرَة",
        options: [
          { word: "سَيَّارَة", emoji: "🚗", bg: "#deefff" },
          { word: "زَهْرَة", emoji: "🌻", bg: "#fff0c2" },
          { word: "كِتَاب", emoji: "📘", bg: "#ebe6ff" },
          { word: "قَمَر", emoji: "🌙", bg: "#dff3ef" }
        ]
      }
    }
  };

  const libraryItems = [
    { id: "apple", type: "word", word: "تُفَّاحَة", emoji: "🍎", example: "هَذِهِ تُفَّاحَةٌ حَمْرَاء.", bg: "#ffe0d9" },
    { id: "book", type: "word", word: "كِتَاب", emoji: "📘", example: "أَقْرَأُ كِتَابًا.", bg: "#deefff" },
    { id: "sun", type: "word", word: "شَمْس", emoji: "☀️", example: "الشَّمْسُ مُشْرِقَةٌ.", bg: "#fff0c2" },
    { id: "house", type: "word", word: "بَيْت", emoji: "🏠", example: "هَذَا بَيْتِي.", bg: "#dff3ef" },
    { id: "door", type: "word", word: "بَاب", emoji: "🚪", example: "الْبَابُ مَفْتُوحٌ.", bg: "#f1e6d9" },
    { id: "duck", type: "word", word: "بَطَّة", emoji: "🦆", example: "الْبَطَّةُ تَسْبَحُ.", bg: "#dff3ef" },
    { id: "fish", type: "word", word: "سَمَك", emoji: "🐟", example: "السَّمَكُ فِي الْمَاءِ.", bg: "#deefff" },
    { id: "car", type: "word", word: "سَيَّارَة", emoji: "🚗", example: "هَذِهِ سَيَّارَةٌ.", bg: "#ffe0d9" },
    { id: "mother", type: "word", word: "أُمّ", emoji: "👩", example: "هَذِهِ أُمِّي.", bg: "#f4e7ff" },
    { id: "father", type: "word", word: "أَب", emoji: "👨", example: "هَذَا أَبِي.", bg: "#deefff" },
    { id: "water", type: "word", word: "مَاء", emoji: "💧", example: "أَشْرَبُ الْمَاءَ.", bg: "#deefff" },
    { id: "flower", type: "word", word: "زَهْرَة", emoji: "🌸", example: "الزَّهْرَةُ جَمِيلَةٌ.", bg: "#ffe0ea" },
    { id: "play", type: "action", word: "أَلْعَب", emoji: "⚽", example: "أَنَا أَلْعَبُ بِالْكُرَةِ.", bg: "#dff3ef" },
    { id: "eat", type: "action", word: "آكُل", emoji: "🥣", example: "أَنَا آكُلُ الطَّعَامَ.", bg: "#fff0c2" },
    { id: "read", type: "action", word: "أَقْرَأ", emoji: "📖", example: "أَنَا أَقْرَأُ قِصَّةً.", bg: "#ebe6ff" },
    { id: "sleep", type: "action", word: "أَنَام", emoji: "😴", example: "أَنَا أَنَامُ لَيْلًا.", bg: "#deefff" },
    { id: "run", type: "action", word: "أَرْكُض", emoji: "🏃", example: "أَنَا أَرْكُضُ فِي الْحَدِيقَةِ.", bg: "#dff3ef" },
    { id: "drink", type: "action", word: "أَشْرَب", emoji: "🥛", example: "أَنَا أَشْرَبُ الْحَلِيبَ.", bg: "#deefff" },
    { id: "my-name", type: "sentence", word: "اِسْمِي سَارَة", emoji: "🙂", example: "مَرْحَبًا، اِسْمِي سَارَة.", bg: "#fff0c2" },
    { id: "good-morning", type: "sentence", word: "صَبَاحُ الْخَيْر", emoji: "🌤️", example: "صَبَاحُ الْخَيْرِ يَا أَصْدِقَائِي.", bg: "#deefff" },
    { id: "like-reading", type: "sentence", word: "أُحِبُّ الْقِرَاءَة", emoji: "📚", example: "أَنَا أُحِبُّ الْقِرَاءَةَ.", bg: "#ebe6ff" },
    { id: "want-apple", type: "sentence", word: "أُرِيدُ تُفَّاحًا", emoji: "🍎", example: "أُرِيدُ تُفَّاحًا، مِنْ فَضْلِكَ.", bg: "#ffe0d9" },
    { id: "thank-you", type: "sentence", word: "شُكْرًا لَكَ", emoji: "🤝", example: "شُكْرًا لَكَ يَا مُعَلِّمِي.", bg: "#dff3ef" },
    { id: "goodbye", type: "sentence", word: "إِلَى اللِّقَاء", emoji: "👋", example: "إِلَى اللِّقَاءِ يَا صَدِيقِي.", bg: "#fff0c2" }
  ];

  const homeworkTasks = [
    { id: "trace", title: "تتبّع حرف الباء", subtitle: "اكتب الحرف ثلاث مرات", icon: "✍️", action: "ابدأ" },
    { id: "copy", title: "انسخ الجملة", subtitle: "أنا أحب القراءة.", icon: "📝", action: "اكتب" },
    { id: "free", title: "كتابتي الحرة", subtitle: "اكتب ثلاث كلمات عن عائلتك", icon: "💭", action: "اكتب" },
    { id: "review", title: "راجع كلماتي", subtitle: "الكلمات التي تحتاج إلى تدريب", icon: "🔁", action: "راجع" }
  ];

  const achievements = [
    { id: "first-word", title: "كلمتي الأولى", description: "أكملت أول درس", icon: "🌟", bg: "#fff0c2", unlocked: (s) => s.completedLessons.length >= 1 },
    { id: "listener", title: "أذنٌ مصغية", description: "استمعت إلى ١٠ كلمات", icon: "👂", bg: "#deefff", unlocked: (s) => s.listenCount >= 10 },
    { id: "streak-3", title: "ثلاثة أيام", description: "تعلّمت ٣ أيام متتالية", icon: "🔥", bg: "#ffe0d9", unlocked: (s) => s.streak >= 3 },
    { id: "writer", title: "كاتب صغير", description: "أنجزت تدريب كتابة", icon: "✏️", bg: "#ebe6ff", unlocked: (s) => s.homeworkDone.includes("trace") || s.homeworkDone.includes("copy") },
    { id: "collector", title: "جامع الكلمات", description: "حفظت ٥ مفضلات", icon: "💎", bg: "#dff3ef", unlocked: (s) => s.favorites.length >= 5 },
    { id: "game-hero", title: "بطل الألعاب", description: "فزت في ٣ ألعاب", icon: "🏆", bg: "#fff0c2", unlocked: (s) => s.gamesWon >= 3 },
    { id: "reader", title: "قارئ القصص", description: "أنهيت أول قصة", icon: "📚", bg: "#f4e7ff", unlocked: (s) => s.completedLessons.includes("story-seed") },
    { id: "week", title: "أسبوع كامل", description: "تعلّمت ٧ أيام متتالية", icon: "👑", bg: "#fff0c2", unlocked: (s) => s.streak >= 7 }
  ];

  const defaultState = {
    onboarded: false,
    userName: "صديقنا",
    dailyGoal: 3,
    todayDone: 1,
    stars: 18,
    xp: 120,
    streak: 4,
    completedLessons: [],
    learnedIds: ["apple", "book", "sun", "house", "mother", "father", "water", "play", "eat", "read", "my-name", "good-morning"],
    favorites: ["sun", "mother"],
    review: ["book", "drink"],
    homeworkDone: [],
    homeworkAnswers: {},
    questions: [],
    bookings: [],
    listenCount: 3,
    gamesWon: 0,
    soundEnabled: true,
    remindersEnabled: false,
    reduceMotion: false,
    activity: [3, 5, 2, 6, 4, 7, 1],
    skills: { listening: 72, speaking: 55, reading: 63, writing: 41 }
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return structuredClone(defaultState);
      return {
        ...structuredClone(defaultState),
        ...saved,
        skills: { ...defaultState.skills, ...(saved.skills || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  let currentView = "home";
  let learnFilter = "all";
  let libraryFilter = "all";
  let librarySearch = "";
  let onboardingStep = 0;
  let onboardingGoal = state.dailyGoal;
  let modalLastFocus = null;
  let deferredInstallPrompt = null;
  let lessonSession = null;
  let gameSession = null;
  let tracePointCount = 0;

  const validViews = new Set(["home", "learn", "games", "library", "more", "homework", "achievements", "report", "teacher", "settings"]);

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateChrome();
  }

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(defaultState));
  }

  function arabicNumber(value) {
    return new Intl.NumberFormat("ar-EG").format(value);
  }

  function arabicCount(value, forms) {
    if (value === 1) return forms.one;
    if (value === 2) return forms.two;
    if (value >= 3 && value <= 10) return `${arabicNumber(value)} ${forms.few}`;
    return `${arabicNumber(value)} ${forms.many}`;
  }

  function itemCount(value) {
    return arabicCount(value, { one: "عنصر واحد", two: "عنصران", few: "عناصر", many: "عنصراً" });
  }

  function questionCount(value) {
    return arabicCount(value, { one: "سؤال واحد", two: "سؤالان", few: "أسئلة", many: "سؤالاً" });
  }

  function escapeHTML(value = "") {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalizeArabic(value = "") {
    return String(value)
      .normalize("NFKD")
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
      .replace(/[إأآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .trim();
  }

  function icon(name) {
    const icons = {
      home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M9.5 20v-6h5v6"/>',
      learn: '<path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H12v18H7.5A3.5 3.5 0 0 0 4 23.5z"/><path d="M20 5.5A3.5 3.5 0 0 0 16.5 2H12v18h4.5a3.5 3.5 0 0 1 3.5 3.5z"/>',
      game: '<path d="M8.5 8h7a5 5 0 0 1 4.8 3.6l1.2 4.4a3 3 0 0 1-5.2 2.7L14.8 17H9.2l-1.5 1.7A3 3 0 0 1 2.5 16l1.2-4.4A5 5 0 0 1 8.5 8Z"/><path d="M7 11v4M5 13h4M17 12h.01M19 15h.01"/>',
      library: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="9.5" y="4" width="5" height="16" rx="1"/><path d="m16 5 3.5-1 4 14-3.5 1z"/>',
      more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
      speaker: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/>',
      heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
      refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
      play: '<path d="m9 7 8 5-8 5z"/>',
      arrow: '<path d="m9 18 6-6-6-6"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
      print: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/>',
      trash: '<path d="M3 6h18M8 6V3h8v3M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>'
    };
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.more}</svg>`;
  }

  function navMarkup(item) {
    const activeRoot = ["home", "learn", "games", "library"].includes(currentView) ? currentView : "more";
    return `<button class="nav-button ${activeRoot === item.id ? "is-active" : ""}" type="button" data-route="${item.id}" ${activeRoot === item.id ? 'aria-current="page"' : ""}>
      ${icon(item.icon)}<span>${item.label}</span>
    </button>`;
  }

  function renderNavigation() {
    document.getElementById("bottom-nav").innerHTML = navItems.map(navMarkup).join("");
    document.getElementById("side-nav").innerHTML = navItems.map(navMarkup).join("");
  }

  function updateChrome() {
    document.getElementById("stars-count").textContent = arabicNumber(state.stars);
    document.getElementById("streak-count").textContent = arabicNumber(state.streak);
    document.getElementById("side-profile-name").textContent = state.userName || "صديقنا";
    document.body.classList.toggle("reduce-motion", Boolean(state.reduceMotion));
  }

  function setView(view, options = {}) {
    if (!validViews.has(view)) view = "home";
    currentView = view;
    if (!options.preserveScroll) window.scrollTo({ top: 0, behavior: state.reduceMotion ? "auto" : "smooth" });
    renderApp();
    if (options.focus !== false) requestAnimationFrame(() => root.focus({ preventScroll: true }));
  }

  function renderApp() {
    renderNavigation();
    const renderers = {
      home: renderHome,
      learn: renderLearn,
      games: renderGames,
      library: renderLibrary,
      more: renderMore,
      homework: renderHomework,
      achievements: renderAchievements,
      report: renderReport,
      teacher: renderTeacher,
      settings: renderSettings
    };
    root.innerHTML = `<div class="page-enter">${renderers[currentView]()}</div>`;
    if (currentView === "library") requestAnimationFrame(renderLibraryGrid);
    updateChrome();
  }

  function renderHome() {
    const goalPercent = Math.min(100, Math.round((state.todayDone / Math.max(1, state.dailyGoal)) * 100));
    const firstName = escapeHTML((state.userName || "صديقنا").split(" ")[0]);
    return `
      <section aria-labelledby="home-title">
        <article class="hero-card">
          <img class="hero-card__image" src="./assets/images/nuqta-hero.webp" alt="شخصية نُقطة المرحة تقف فوق كتاب مصور بين أدوات التعلّم" />
          <div class="hero-card__content">
            <p class="hero-card__kicker">مرحباً ${firstName} 👋</p>
            <h1 id="home-title">كل كلمة تفتح عالماً</h1>
            <p class="hero-card__lead">مع «نُقطة» نتعلّم العربية بالصوت والصورة واللعب، خطوة صغيرة كل يوم.</p>
            <div class="hero-actions">
              <button class="primary-button button-icon" type="button" data-start-lesson="letters-ba">${icon("play")} ابدأ درس اليوم</button>
              <button class="secondary-button button-icon" type="button" data-install>${icon("download")} ثبّت التطبيق</button>
            </div>
          </div>
        </article>

        <div class="section-heading">
          <div><h2>خطوتك اليوم</h2><p>درس قصير يصنع فرقاً كبيراً</p></div>
        </div>
        <div class="today-grid">
          <button class="continue-card" type="button" data-start-lesson="letters-ba">
            <span class="continue-card__icon">ب</span>
            <span class="continue-card__copy">
              <small>تابع من حيث توقفت</small>
              <h3>حرف الباء • الدرس الثاني</h3>
              <span class="mini-progress" aria-label="أكملت ٤٠ بالمئة"><span style="--progress:40%;--fill:#7c64c5"></span></span>
            </span>
            <span class="continue-card__arrow" aria-hidden="true">‹</span>
          </button>
          <article class="goal-card">
            <div class="goal-ring" style="--value:${goalPercent}%"><strong>${goalPercent}٪</strong></div>
            <div><h3>هدفك اليومي</h3><p>أنجزت ${arabicNumber(state.todayDone)} من ${arabicNumber(state.dailyGoal)} أنشطة. ${goalPercent >= 100 ? "رائع، اكتمل الهدف!" : "بقي القليل!"}</p></div>
          </article>
        </div>

        <div class="section-heading">
          <div><h2>رحلتي العربية</h2><p>ابدأ من الحروف، وتقدّم بطريقتك</p></div>
          <button class="text-button" type="button" data-route="learn">عرض الكل</button>
        </div>
        <div class="path-scroller" aria-label="مسارات التعلّم">
          ${learningPaths.map((path) => `
            <button class="path-card" type="button" data-path="${path.id}" style="--card-bg:${path.bg};--card-color:${path.color}">
              <span class="path-card__icon">${path.icon}</span>
              <h3>${path.title}</h3><p>${path.subtitle}</p>
              <span class="path-card__meta"><span>${arabicNumber(path.progress)}٪</span><span>ابدأ ←</span></span>
            </button>`).join("")}
        </div>

        <div class="section-heading"><div><h2>ماذا تحب أن تفعل؟</h2><p>أنشطة سريعة تناسب وقتك</p></div></div>
        <div class="quick-grid">
          <button class="quick-card" type="button" data-open-game="picture"><span class="quick-card__emoji">🧩</span><h3>لعبة سريعة</h3><p>طابق الكلمة بالصورة</p></button>
          <button class="quick-card" type="button" data-route="homework"><span class="quick-card__emoji">✍️</span><h3>دفتر واجباتي</h3><p>${arabicNumber(homeworkTasks.length - state.homeworkDone.length)} مهام متبقية</p></button>
          <button class="quick-card" type="button" data-library-jump="review"><span class="quick-card__emoji">🔁</span><h3>مراجعة ذكية</h3><p>${itemCount(state.review.length)} للمراجعة</p></button>
          <button class="quick-card" type="button" data-route="report"><span class="quick-card__emoji">📊</span><h3>تقدّمي</h3><p>شاهد ما حققته هذا الأسبوع</p></button>
        </div>

        <article class="home-banner">
          <h2>سؤال ينتظر معلّماً؟</h2>
          <p>اجمع أسئلتك عن النطق أو القراءة أو الواجب، واحتفظ بها لجلسة المعلّم العربي.</p>
          <button class="secondary-button" type="button" data-route="teacher">أضف سؤالك</button>
        </article>
      </section>`;
  }

  function renderLearn() {
    const completed = state.completedLessons.length;
    const totalProgress = Math.min(100, 22 + completed * 7);
    const filteredModules = learnFilter === "all" ? modules : modules.filter((item) => item.path === learnFilter);
    const filters = [{ id: "all", title: "الكل" }, ...learningPaths.map((p) => ({ id: p.id, title: p.title }))];
    return `
      <section aria-labelledby="learn-title">
        <div class="page-heading"><div><p class="eyebrow">مساري التعليمي</p><h1 id="learn-title">أتعلّم خطوة بخطوة</h1><p>دروس قصيرة تجمع الاستماع والنطق والقراءة والكتابة.</p></div></div>
        <article class="learn-summary">
          <div class="learn-summary__top"><div><h2>المستوى الأول • البدايات</h2><p>${arabicCount(completed, { one: "درس واحد مكتمل", two: "درسان مكتملان", few: "دروس مكتملة", many: "درساً مكتملاً" })} من أصل ${arabicNumber(modules.length)}</p></div><strong>${totalProgress}٪</strong></div>
          <div class="progress-track" aria-label="نسبة التقدم"><span style="--progress:${totalProgress}%"></span></div>
        </article>
        <div class="filter-row" aria-label="تصفية الدروس">
          ${filters.map((filter) => `<button class="filter-chip ${learnFilter === filter.id ? "is-active" : ""}" type="button" data-learn-filter="${filter.id}">${filter.title}</button>`).join("")}
        </div>
        <div class="section-heading"><div><h2>${learnFilter === "all" ? "كل الدروس" : learningPaths.find((p) => p.id === learnFilter)?.title || "الدروس"}</h2><p>${arabicNumber(filteredModules.length)} وحدات جاهزة</p></div></div>
        <div class="module-list">
          ${filteredModules.map(renderModuleCard).join("")}
        </div>
      </section>`;
  }

  function renderModuleCard(module) {
    const path = learningPaths.find((item) => item.id === module.path);
    const isDone = state.completedLessons.includes(module.id);
    const progress = isDone ? 100 : module.progress;
    return `<article class="module-card">
      <div class="module-card__icon" style="--module-bg:${path?.bg};--module-color:${path?.color}">${module.icon}</div>
      <div class="module-card__content">
        <div class="module-card__head"><div><h3>${module.title}</h3><p>${module.subtitle}</p></div><span class="module-tag ${isDone ? "is-done" : ""}">${isDone ? "مكتمل ✓" : `${arabicNumber(module.minutes)} دقائق`}</span></div>
        <div class="module-actions">
          <div class="progress-track" aria-label="نسبة إكمال الدرس"><span style="--progress:${progress}%;--fill:${path?.color}"></span></div>
          <button class="round-play" type="button" data-start-lesson="${module.id}" aria-label="${isDone ? "راجع" : "ابدأ"} ${module.title}">${icon("play")}</button>
        </div>
      </div>
    </article>`;
  }

  function renderGames() {
    return `
      <section aria-labelledby="games-title">
        <div class="page-heading"><div><p class="eyebrow">نتعلّم باللعب</p><h1 id="games-title">وقت التحدّي!</h1><p>ألغاز قصيرة تثبّت الكلمات من دون ضغط.</p></div></div>
        <article class="streak-banner"><span class="streak-banner__icon">🔥</span><div><h2>سلسلة رائعة: ${arabicNumber(state.streak)} أيام</h2><p>العب جولة واحدة اليوم لتحافظ على حماسك.</p></div></article>
        <div class="games-grid">
          <button class="game-card" type="button" data-open-game="picture" style="--game-bg:#ebe6ff"><span class="game-card__reward">+٣ ★</span><span class="game-card__visual">🧩</span><h2>صورة وكلمة</h2><p>استمع إلى الكلمة واختر صورتها الصحيحة.</p></button>
          <button class="game-card" type="button" data-open-game="builder" style="--game-bg:#dff3ef"><span class="game-card__reward">+٣ ★</span><span class="game-card__visual">🔤</span><h2>بنّاء الكلمات</h2><p>رتّب الحروف لتبني كلمة تعرفها.</p></button>
          <button class="game-card" type="button" data-open-game="hunt" style="--game-bg:#fff0c2"><span class="game-card__reward">+٣ ★</span><span class="game-card__visual">🔎</span><h2>صيد الحروف</h2><p>ابحث عن الحرف المطلوب بين البطاقات.</p></button>
        </div>
      </section>`;
  }

  function getVisibleLibraryItems() {
    let items = libraryItems.filter((item) => state.learnedIds.includes(item.id));
    if (libraryFilter === "word" || libraryFilter === "action" || libraryFilter === "sentence") items = items.filter((item) => item.type === libraryFilter);
    if (libraryFilter === "favorites") items = items.filter((item) => state.favorites.includes(item.id));
    if (libraryFilter === "review") items = items.filter((item) => state.review.includes(item.id));
    const needle = normalizeArabic(librarySearch);
    if (needle) items = items.filter((item) => normalizeArabic(`${item.word} ${item.example}`).includes(needle));
    return items;
  }

  function renderLibrary() {
    const filters = [
      ["all", "الكل"], ["word", "الكلمات"], ["action", "الأفعال"], ["sentence", "الجمل"], ["favorites", "المفضلة"], ["review", "للمراجعة"]
    ];
    return `
      <section aria-labelledby="library-title">
        <div class="page-heading"><div><p class="eyebrow">ما تعلّمته يبقى معك</p><h1 id="library-title">مكتبتي</h1><p>اسمع كلماتك، احفظ المفضلة، وراجع ما يحتاج تدريباً.</p></div></div>
        <div class="search-box">${icon("search")}<label class="sr-only" for="library-search">ابحث في مكتبتي</label><input id="library-search" type="search" value="${escapeHTML(librarySearch)}" placeholder="ابحث عن كلمة أو جملة…" autocomplete="off" /></div>
        <div class="filter-row" aria-label="تصفية المكتبة">
          ${filters.map(([id, title]) => `<button class="filter-chip ${libraryFilter === id ? "is-active" : ""}" type="button" data-library-filter="${id}">${title}</button>`).join("")}
        </div>
        <p id="library-count" class="library-count"></p>
        <div id="library-grid" class="library-grid"></div>
      </section>`;
  }

  function renderLibraryGrid() {
    const grid = document.getElementById("library-grid");
    const count = document.getElementById("library-count");
    if (!grid || !count) return;
    const items = getVisibleLibraryItems();
    count.textContent = `${itemCount(items.length)} من رحلتك`;
    if (!items.length) {
      grid.innerHTML = `<div class="empty-state"><span class="empty-state__emoji">🔍</span><h3>لا توجد نتائج هنا</h3><p>جرّب كلمة أخرى أو اختر تصنيفاً مختلفاً.</p></div>`;
      return;
    }
    grid.innerHTML = items.map((item) => `
      <article class="word-card">
        <div class="word-card__visual" style="--word-bg:${item.bg}">${item.emoji}</div>
        <h3>${item.word}</h3><p>${item.example}</p>
        <div class="word-card__actions">
          <button class="icon-button" type="button" data-speak="${escapeHTML(item.word)}" aria-label="استمع إلى ${escapeHTML(item.word)}">${icon("speaker")}</button>
          <button class="icon-button ${state.favorites.includes(item.id) ? "is-active" : ""}" type="button" data-favorite="${item.id}" aria-label="${state.favorites.includes(item.id) ? "أزل من" : "أضف إلى"} المفضلة">${icon("heart")}</button>
          <button class="icon-button ${state.review.includes(item.id) ? "is-active" : ""}" type="button" data-review="${item.id}" aria-label="${state.review.includes(item.id) ? "أزل من" : "أضف إلى"} المراجعة">${icon("refresh")}</button>
        </div>
      </article>`).join("");
  }

  function renderMore() {
    const unlocked = achievements.filter((item) => item.unlocked(state)).length;
    return `
      <section aria-labelledby="more-title">
        <article class="profile-card">
          <img src="./assets/icons/icon-192.png" alt="شخصية نُقطة" />
          <div><p class="eyebrow" style="color:#d9f3ef;margin-bottom:2px">المستوى الأول</p><h1 id="more-title">${escapeHTML(state.userName || "صديقنا")}</h1><p>${arabicNumber(state.xp)} نقطة خبرة • بداية جميلة</p></div>
          <div class="profile-stats">
            <div class="profile-stat"><strong>${arabicNumber(state.streak)}</strong><span>أيام متتالية</span></div>
            <div class="profile-stat"><strong>${arabicNumber(state.stars)}</strong><span>نجمة</span></div>
            <div class="profile-stat"><strong>${arabicNumber(state.learnedIds.length)}</strong><span>${state.learnedIds.length === 2 ? "عنصران تعلّمتهما" : "عنصراً تعلّمته"}</span></div>
          </div>
        </article>

        <div class="menu-list">
          <button class="menu-item" type="button" data-route="homework" style="--item-bg:#ebe6ff"><span class="menu-item__icon">✍️</span><span><h3>دفتر واجباتي</h3><p>${arabicNumber(homeworkTasks.length - state.homeworkDone.length)} تدريبات متبقية اليوم</p></span><span class="menu-item__arrow">‹</span></button>
          <button class="menu-item" type="button" data-route="achievements" style="--item-bg:#fff0c2"><span class="menu-item__icon">🏅</span><span><h3>الإنجازات والمكافآت</h3><p>${arabicNumber(unlocked)} من ${arabicNumber(achievements.length)} شارات مفتوحة</p></span><span class="menu-item__arrow">‹</span></button>
          <button class="menu-item" type="button" data-route="report" style="--item-bg:#dff3ef"><span class="menu-item__icon">📊</span><span><h3>تقرير التقدّم</h3><p>الاستماع هو أقوى مهاراتك هذا الأسبوع</p></span><span class="menu-item__arrow">‹</span></button>
          <button class="menu-item" type="button" data-route="teacher" style="--item-bg:#deefff"><span class="menu-item__icon">💬</span><span><h3>أسئلتي والمعلم العربي</h3><p>${state.questions.length ? `في القائمة ${questionCount(state.questions.length)}` : "اجمع أسئلتك وتدرّب مع معلّم"}</p></span><span class="menu-item__arrow">‹</span></button>
          <button class="menu-item" type="button" data-route="settings" style="--item-bg:#f1f3ef"><span class="menu-item__icon">⚙️</span><span><h3>الإعدادات</h3><p>الصوت، الهدف اليومي والتثبيت</p></span><span class="menu-item__arrow">‹</span></button>
        </div>

        <div class="section-heading"><div><h2>كلماتي على جهازك</h2><p>وصول أسرع، حتى عند انقطاع الإنترنت</p></div></div>
        <article class="install-card">
          <img class="install-card__icon" src="./assets/icons/icon-192.png" alt="" />
          <div><h3>${isStandalone() ? "التطبيق مثبّت وجاهز" : "أضف كلماتي إلى الشاشة الرئيسية"}</h3><p>${isStandalone() ? "أنت تستخدم كلماتي كتطبيق مستقل." : "لا متجر ولا تسجيل دخول؛ ثبّته مباشرة من المتصفح."}</p>${isStandalone() ? "" : '<button class="text-button" type="button" data-install>اعرض طريقة التثبيت ←</button>'}</div>
        </article>
      </section>`;
  }

  function subpageHeader(title, subtitle) {
    return `<header class="subpage-header"><button class="back-button" type="button" data-route="more" aria-label="رجوع">${icon("arrow")}</button><div><h1>${title}</h1><p>${subtitle}</p></div></header>`;
  }

  function renderHomework() {
    const completed = state.homeworkDone.length;
    const percent = Math.round((completed / homeworkTasks.length) * 100);
    return `
      <section aria-labelledby="homework-title">
        ${subpageHeader("دفتر واجباتي", "تدريبات اليوم تتجمّع هنا تلقائياً")}
        <span id="homework-title" class="sr-only">دفتر واجباتي</span>
        <article class="homework-summary">
          <div class="homework-summary__ring" style="--value:${percent}%"><strong>${percent}٪</strong></div>
          <div><h2>${completed === homeworkTasks.length ? "أنجزت واجب اليوم!" : "خطوات صغيرة وثابتة"}</h2><p>أكملت ${arabicNumber(completed)} من ${arabicNumber(homeworkTasks.length)} تدريبات. يُحفظ كل شيء تلقائياً.</p></div>
        </article>
        <div class="section-heading"><div><h2>واجب اليوم</h2><p>السبت • المستوى الأول</p></div><button class="text-button button-icon print-hidden" type="button" data-print>${icon("print")} طباعة</button></div>
        <div class="task-list">
          ${homeworkTasks.map((task) => {
            const done = state.homeworkDone.includes(task.id);
            return `<article class="task-card ${done ? "is-done" : ""}">
              <button class="task-check" type="button" data-homework-toggle="${task.id}" aria-label="${done ? "أعد فتح" : "أكمل"} ${task.title}">${done ? icon("check") : ""}</button>
              <div><h3>${task.icon} ${task.title}</h3><p>${task.subtitle}</p></div>
              <button class="text-button print-hidden" type="button" data-homework-open="${task.id}">${done ? "راجع" : task.action}</button>
            </article>`;
          }).join("")}
        </div>
        <div class="section-heading"><div><h2>مراجعة الأسبوع</h2><p>يتحدّث الدفتر تلقائياً مع تقدّمك</p></div></div>
        <article class="report-card"><h2>ما سنراجعه يوم الجمعة</h2><p>حرف الباء • الأعداد ١–٥ • كلمات العائلة • الجملتان المفضلتان لديك</p><div class="progress-track"><span style="--progress:48%;--fill:#7c64c5"></span></div></article>
      </section>`;
  }

  function renderAchievements() {
    const unlocked = achievements.filter((item) => item.unlocked(state)).length;
    return `
      <section aria-labelledby="achievements-title">
        ${subpageHeader("إنجازاتي", "كل محاولة تستحق الاحتفال")}
        <span id="achievements-title" class="sr-only">إنجازاتي</span>
        <article class="learn-summary"><div class="learn-summary__top"><div><h2>${arabicNumber(unlocked)} شارات في مجموعتك</h2><p>اجمع ${arabicNumber(achievements.length - unlocked)} شارات أخرى لتكتمل اللوحة</p></div><strong>${arabicNumber(state.stars)} ★</strong></div><div class="progress-track"><span style="--progress:${Math.round((unlocked / achievements.length) * 100)}%"></span></div></article>
        <div class="achievement-grid">
          ${achievements.map((badge) => {
            const isUnlocked = badge.unlocked(state);
            return `<article class="achievement-card ${isUnlocked ? "" : "is-locked"}" style="--badge-bg:${badge.bg}">${isUnlocked ? "" : '<span class="achievement-lock">🔒</span>'}<div class="achievement-icon">${badge.icon}</div><h3>${badge.title}</h3><p>${badge.description}</p></article>`;
          }).join("")}
        </div>
      </section>`;
  }

  function renderReport() {
    const days = ["س", "ح", "ن", "ث", "ر", "خ", "ج"];
    const skillLabels = { listening: "الاستماع", speaking: "النطق والمحادثة", reading: "القراءة", writing: "الكتابة" };
    const skillColors = { listening: "#087f83", speaking: "#f87966", reading: "#7c64c5", writing: "#f4b83f" };
    return `
      <section aria-labelledby="report-title">
        ${subpageHeader("تقرير التقدّم", "ملخص واضح للمتعلّم والأسرة")}
        <span id="report-title" class="sr-only">تقرير التقدم</span>
        <div class="report-grid">
          <article class="report-card">
            <h2>نشاط هذا الأسبوع</h2><p>دقائق التعلّم اليومية • المجموع ${arabicNumber(state.activity.reduce((a, b) => a + b, 0))} دقيقة</p>
            <div class="week-chart" aria-label="رسم نشاط الأسبوع">
              ${state.activity.map((value, index) => `<div class="week-bar"><div class="week-bar__value" data-value="${arabicNumber(value)}" style="--height:${Math.max(8, value * 15)}px;--bar-color:${index === 6 ? "#f4b83f" : "#087f83"}"></div><span>${days[index]}</span></div>`).join("")}
            </div>
          </article>
          <article class="report-card">
            <h2>ملخص الرحلة</h2><p>منذ بداية المستوى الأول</p>
            <div class="stat-grid"><div class="stat-box"><strong>${arabicNumber(state.learnedIds.length)}</strong><span>عنصراً محفوظاً</span></div><div class="stat-box"><strong>${arabicNumber(state.completedLessons.length)}</strong><span>دروس مكتملة</span></div><div class="stat-box"><strong>${arabicNumber(state.xp)}</strong><span>نقطة خبرة</span></div></div>
          </article>
          <article class="report-card">
            <h2>نمو المهارات</h2><p>تقدير مبني على أداء الأنشطة داخل التطبيق</p>
            <div class="skill-list">
              ${Object.entries(state.skills).map(([id, value]) => `<div class="skill-row"><div class="skill-row__head"><span>${skillLabels[id]}</span><span>${arabicNumber(value)}٪</span></div><div class="progress-track"><span style="--progress:${value}%;--fill:${skillColors[id]}"></span></div></div>`).join("")}
            </div>
          </article>
          <article class="report-card">
            <h2>اقتراح الأسبوع</h2><p>الاستماع ممتاز. خصّص دقيقتين إضافيتين لتتبّع الحروف، ثم اقرأ جملة واحدة بصوت مرتفع.</p>
            <button class="soft-button button-wide" type="button" data-route="homework">اذهب إلى تدريب الكتابة</button>
          </article>
        </div>
      </section>`;
  }

  function renderTeacher() {
    return `
      <section aria-labelledby="teacher-title">
        ${subpageHeader("أسئلتي والمعلم العربي", "مكان منظّم للأسئلة والتدريب المباشر")}
        <span id="teacher-title" class="sr-only">أسئلتي والمعلم العربي</span>
        <article class="teacher-intro"><h2>لا تدع السؤال يضيع</h2><p>احفظ ما حيّرك أثناء الدرس—نطقاً أو قراءة أو واجباً—ثم راجعه في جلسة مع معلّم عربي.</p></article>
        <form id="question-form" class="question-form">
          <label for="teacher-question">ما سؤالك؟</label>
          <textarea id="teacher-question" maxlength="240" required placeholder="مثلاً: كيف أنطق حرف الضاد بوضوح؟"></textarea>
          <div class="form-footer"><span class="form-hint">يُحفظ السؤال على هذا الجهاز</span><button class="primary-button" type="submit">احفظ السؤال</button></div>
        </form>
        <div class="section-heading"><div><h2>أسئلتي المحفوظة</h2><p>في القائمة ${questionCount(state.questions.length)}</p></div></div>
        <div class="question-list">
          ${state.questions.length ? state.questions.map((question) => `<article class="question-item"><div class="question-item__head"><span class="question-status">${escapeHTML(question.status)}</span><time>${escapeHTML(question.date)}</time></div><p>${escapeHTML(question.text)}</p></article>`).join("") : '<div class="empty-state"><span class="empty-state__emoji">💬</span><h3>لا توجد أسئلة بعد</h3><p>أول سؤال تحفظه سيظهر هنا.</p></div>'}
        </div>
        <article class="booking-card"><h2>جلسة محادثة اختيارية</h2><p>تدرّب على المحادثة وراجع النطق والقراءة والواجب مع معلّم عربي. اختيار الموعد تجريبي داخل هذه النسخة.</p><button class="secondary-button" type="button" data-book-teacher>اطلب موعداً تجريبياً</button></article>
      </section>`;
  }

  function renderSettings() {
    return `
      <section aria-labelledby="settings-title">
        ${subpageHeader("الإعدادات", "اضبط التجربة لتناسب المتعلّم")}
        <span id="settings-title" class="sr-only">الإعدادات</span>
        <div class="settings-stack">
          <form id="profile-settings-form" class="settings-card">
            <h2>الملف والهدف</h2>
            <div class="field-group"><label class="field-label" for="settings-name">اسم المتعلّم</label><input class="text-field" id="settings-name" name="name" maxlength="24" value="${escapeHTML(state.userName)}" /></div>
            <div class="field-group"><label class="field-label" for="settings-goal">الهدف اليومي</label><select class="select-field" id="settings-goal" name="goal"><option value="2" ${state.dailyGoal === 2 ? "selected" : ""}>نشاطان • هادئ</option><option value="3" ${state.dailyGoal === 3 ? "selected" : ""}>٣ أنشطة • متوازن</option><option value="5" ${state.dailyGoal === 5 ? "selected" : ""}>٥ أنشطة • متحمّس</option></select></div>
            <button class="primary-button button-wide settings-save" type="submit">حفظ التغييرات</button>
          </form>
          <article class="settings-card">
            <h2>الصوت والراحة</h2>
            <div class="setting-row"><div><h3>النطق العربي</h3><p>تشغيل الكلمات والجمل بصوت الجهاز</p></div><button class="switch" type="button" role="switch" aria-checked="${state.soundEnabled}" data-setting="soundEnabled" aria-label="تشغيل النطق"><span></span></button></div>
            <div class="setting-row"><div><h3>حركة أقل</h3><p>تقليل الانتقالات والمؤثرات الاحتفالية</p></div><button class="switch" type="button" role="switch" aria-checked="${state.reduceMotion}" data-setting="reduceMotion" aria-label="تقليل الحركة"><span></span></button></div>
            <div class="setting-row"><div><h3>تذكير يومي</h3><p>حفظ تفضيل التذكير لهذا الجهاز</p></div><button class="switch" type="button" role="switch" aria-checked="${state.remindersEnabled}" data-setting="remindersEnabled" aria-label="تشغيل التذكير"><span></span></button></div>
          </article>
          <article class="install-card">
            <img class="install-card__icon" src="./assets/icons/icon-192.png" alt="" />
            <div><h3>${isStandalone() ? "كلماتي مثبّت" : "ثبّت كلماتي كتطبيق"}</h3><p>${isStandalone() ? "يمكنك فتحه مباشرة من الشاشة الرئيسية." : "يعمل بملء الشاشة ويظل المحتوى الأساسي متاحاً دون اتصال."}</p>${isStandalone() ? "" : '<button class="text-button" type="button" data-install>بدء التثبيت ←</button>'}</div>
          </article>
          <article class="settings-card"><h2>البيانات</h2><p style="color:var(--muted);font-size:.74rem">التقدّم محفوظ محلياً على هذا الجهاز. إعادة الضبط لا يمكن التراجع عنها.</p><button class="danger-button button-icon" type="button" data-reset-progress>${icon("trash")} إعادة ضبط التقدّم</button></article>
        </div>
      </section>`;
  }

  function openModal(content, className = "", options = {}) {
    modalLastFocus = options.keepFocus ? modalLastFocus : document.activeElement;
    modalRoot.innerHTML = `<div class="modal-backdrop" data-modal-backdrop><section class="modal-panel ${className}" role="dialog" aria-modal="true" aria-label="${escapeHTML(options.label || "نافذة")}">${content}</section></div>`;
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      const focusTarget = modalRoot.querySelector("[autofocus], button, input, textarea, select");
      if (focusTarget && !options.keepFocus) focusTarget.focus({ preventScroll: true });
    });
  }

  function closeModal() {
    if (!modalRoot.innerHTML) return;
    window.speechSynthesis?.cancel();
    modalRoot.innerHTML = "";
    document.body.classList.remove("modal-open");
    lessonSession = null;
    gameSession = null;
    if (modalLastFocus?.focus) modalLastFocus.focus({ preventScroll: true });
  }

  function modalHeader(title, subtitle = "", closeLabel = "إغلاق") {
    return `<header class="modal-header"><div class="modal-header__title"><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ""}</div><button class="modal-close" type="button" data-close-modal aria-label="${closeLabel}">${icon("close")}</button></header>`;
  }

  function showToast(message, type = "") {
    const toast = document.createElement("div");
    toast.className = `toast ${type ? `is-${type}` : ""}`;
    toast.textContent = message;
    toastRoot.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3000);
  }

  function speak(text) {
    if (!state.soundEnabled) {
      showToast("الصوت متوقف من الإعدادات", "warning");
      return;
    }
    if (!("speechSynthesis" in window)) {
      showToast("النطق غير متاح في هذا المتصفح", "warning");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ar-SA";
    utterance.rate = 0.78;
    utterance.pitch = 1.02;
    const arabicVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang?.toLowerCase().startsWith("ar"));
    if (arabicVoice) utterance.voice = arabicVoice;
    window.speechSynthesis.speak(utterance);
    state.listenCount += 1;
    saveState();
  }

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  async function promptInstall() {
    if (isStandalone()) {
      showToast("كلماتي مثبّت بالفعل على جهازك", "success");
      return;
    }
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      showToast(choice.outcome === "accepted" ? "رائع! ستجد كلماتي على شاشتك الرئيسية" : "يمكنك تثبيته لاحقاً من الإعدادات", choice.outcome === "accepted" ? "success" : "");
      return;
    }
    showInstallGuide();
  }

  function showInstallGuide() {
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const body = ios
      ? `<div class="install-steps"><div class="install-step"><b>١</b><p>اضغط زر المشاركة <strong>□↑</strong> أسفل Safari.</p></div><div class="install-step"><b>٢</b><p>اختر «إضافة إلى الشاشة الرئيسية».</p></div><div class="install-step"><b>٣</b><p>اضغط «إضافة»، ثم افتح كلماتي كأي تطبيق.</p></div></div>`
      : `<div class="install-steps"><div class="install-step"><b>١</b><p>افتح قائمة المتصفح ⋮.</p></div><div class="install-step"><b>٢</b><p>اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</p></div><div class="install-step"><b>٣</b><p>أكّد التثبيت، ثم افتح كلماتي من شاشتك.</p></div></div>`;
    openModal(`${modalHeader("ثبّت كلماتي", "يستغرق الأمر ثوانٍ فقط")}<div class="modal-body">${body}<button class="primary-button button-wide" style="margin-top:18px" type="button" data-close-modal>فهمت</button></div>`, "", { label: "طريقة تثبيت التطبيق" });
  }

  function renderOnboarding() {
    const steps = [0, 1, 2].map((index) => `<span class="onboarding-dot ${onboardingStep === index ? "is-active" : ""}"></span>`).join("");
    let content = "";
    if (onboardingStep === 0) {
      content = `<div class="onboarding-visual"><img src="./assets/images/nuqta-hero.webp" alt="نُقطة في عالم مرح من الكتب والألوان" /></div><div class="onboarding-content"><div class="onboarding-dots">${steps}</div><p class="eyebrow">أهلاً بك في كلماتي</p><h1>العربية تبدأ بـ«نُقطة»</h1><p>رحلة أصلية هادئة وممتعة تجعل الاستماع والنطق والقراءة والكتابة عادة محبّبة.</p><div class="onboarding-actions"><button class="text-button" type="button" data-onboarding-skip>تخطي</button><button class="primary-button" type="button" data-onboarding-next>اكتشف الرحلة</button></div></div>`;
    } else if (onboardingStep === 1) {
      content = `<div class="onboarding-visual"><img src="./assets/images/nuqta-hero.webp" alt="نُقطة بين أدوات التعلّم" /></div><div class="onboarding-content"><div class="onboarding-dots">${steps}</div><p class="eyebrow">نتعلّم بكل الحواس</p><h1>صورة، صوت، حركة ولعب</h1><p>دروس قصيرة تتدرّج من الحرف إلى الجملة والمحادثة والقصة.</p><div class="feature-bubbles"><div class="feature-bubble"><span>🔊</span><b>استماع ونطق</b></div><div class="feature-bubble"><span>✍️</span><b>كتابة وتتبّع</b></div><div class="feature-bubble"><span>🎮</span><b>ألعاب ذكية</b></div></div><div class="onboarding-actions"><button class="text-button" type="button" data-onboarding-back>رجوع</button><button class="primary-button" type="button" data-onboarding-next>لنجهّز رحلتي</button></div></div>`;
    } else {
      content = `<div class="onboarding-content" style="padding-top:30px"><div class="onboarding-dots">${steps}</div><p class="eyebrow">خطوة أخيرة</p><h1>ما الاسم الذي نناديك به؟</h1><p>يُحفظ الاسم والتقدّم على هذا الجهاز فقط.</p><div class="name-setup"><label class="field-label" for="onboarding-name">اسم المتعلّم</label><input id="onboarding-name" class="text-field" maxlength="24" value="${state.userName === "صديقنا" ? "" : escapeHTML(state.userName)}" placeholder="مثلاً: مريم" autofocus /><label class="field-label" style="margin-top:14px">هدفي اليومي</label><div class="goal-options">${[[2,"هادئ"],[3,"متوازن"],[5,"متحمّس"]].map(([goal, label]) => `<button class="goal-option ${onboardingGoal === goal ? "is-active" : ""}" type="button" data-onboarding-goal="${goal}"><strong>${arabicNumber(goal)}</strong><span>${label}</span></button>`).join("")}</div></div><div class="onboarding-actions"><button class="text-button" type="button" data-onboarding-back>رجوع</button><button class="primary-button" type="button" data-onboarding-finish>ابدأ رحلتي</button></div></div>`;
    }
    openModal(content, "modal-panel--onboarding", { label: "الترحيب بك في كلماتي", keepFocus: onboardingStep > 0 });
  }

  function finishOnboarding() {
    const input = document.getElementById("onboarding-name");
    if (input?.value.trim()) state.userName = input.value.trim();
    state.dailyGoal = onboardingGoal;
    state.onboarded = true;
    saveState();
    closeModal();
    renderApp();
    showToast(`أهلاً ${state.userName}! رحلتك جاهزة ✨`, "success");
  }

  function lessonHeader(lesson) {
    const progress = ((lessonSession.step + 1) / 5) * 100;
    return `<header class="modal-header"><button class="modal-close" type="button" data-close-modal aria-label="إغلاق الدرس">${icon("close")}</button><div class="lesson-header-progress"><div class="progress-track" aria-label="تقدّم الدرس"><span style="--progress:${progress}%;--fill:#087f83"></span></div></div><span class="module-tag">${arabicNumber(lessonSession.step + 1)} / ٥</span></header>`;
  }

  function openLesson(id) {
    const lesson = lessonCatalog[id];
    if (!lesson) {
      showToast("هذا الدرس قيد الإعداد", "warning");
      return;
    }
    lessonSession = { id, step: 0, answered: false, traced: false, awarded: false };
    renderLessonModal();
  }

  function renderLessonModal() {
    if (!lessonSession) return;
    const lesson = lessonCatalog[lessonSession.id];
    const renderSteps = [renderLessonIntro, renderLessonVocabulary, renderLessonQuiz, renderLessonTrace, renderLessonComplete];
    const content = `${lessonHeader(lesson)}<div class="modal-body">${renderSteps[lessonSession.step](lesson)}</div>`;
    openModal(content, "modal-panel--lesson", { label: lesson.title, keepFocus: lessonSession.step > 0 });
    if (lessonSession.step === 3) requestAnimationFrame(setupTraceCanvas);
  }

  function renderLessonIntro(lesson) {
    return `<div class="lesson-stage">
      <div class="lesson-prompt"><p class="eyebrow">لنكتشف</p><h2>${lesson.title}</h2><p>${lesson.intro}</p></div>
      <div class="letter-showcase"><div><div class="big-letter">${lesson.target}</div><button class="sound-button" type="button" data-speak="${escapeHTML(lesson.target)}">${icon("speaker")} استمع</button></div></div>
      <div class="letter-forms">${lesson.forms.map(([form, label]) => `<div class="letter-form"><b>${form}</b><span>${label}</span></div>`).join("")}</div>
      <div class="lesson-footer"><button class="primary-button" type="button" data-lesson-next>فهمت، هيا نكمل</button></div>
    </div>`;
  }

  function renderLessonVocabulary(lesson) {
    return `<div class="lesson-stage">
      <div class="lesson-prompt"><p class="eyebrow">اسمع وشاهد</p><h2>الكلمة لها صورة وصوت</h2><p>اضغط كل بطاقة واسمعها أكثر من مرة.</p></div>
      <div class="picture-options">${lesson.vocabulary.map((item, index) => `<button class="picture-option" type="button" data-speak="${escapeHTML(item.example)}" style="--option-bg:${["#dff3ef", "#fff0c2", "#ebe6ff"][index % 3]}"><span class="picture-option__emoji">${item.emoji}</span><b>${item.word} ${icon("speaker")}</b></button>`).join("")}</div>
      <div class="lesson-footer"><button class="secondary-button" type="button" data-speak="${escapeHTML(lesson.vocabulary.map((item) => item.word).join("، "))}">اسمعها معاً</button><button class="primary-button" type="button" data-lesson-next>اختبرني</button></div>
    </div>`;
  }

  function renderLessonQuiz(lesson) {
    return `<div class="lesson-stage">
      <div class="lesson-prompt"><p class="eyebrow">جرّب بنفسك</p><h2>${lesson.quiz.prompt}</h2><p>فكّر بهدوء، ويمكنك المحاولة مرة أخرى.</p></div>
      <div class="picture-options">${lesson.quiz.options.map((option) => `<button class="picture-option" type="button" data-lesson-answer="${escapeHTML(option.word)}" style="--option-bg:${option.bg}"><span class="picture-option__emoji">${option.emoji}</span><b>${option.word}</b></button>`).join("")}</div>
      <div id="lesson-feedback" class="feedback-box" role="status"></div>
      <div class="lesson-footer"><button class="secondary-button" type="button" data-speak="${escapeHTML(lesson.quiz.answer)}">${icon("speaker")} اسمع المطلوب</button><button id="lesson-quiz-next" class="primary-button" type="button" data-lesson-next ${lessonSession.answered ? "" : "disabled"}>التالي</button></div>
    </div>`;
  }

  function renderLessonTrace(lesson) {
    return `<div class="lesson-stage">
      <div class="lesson-prompt"><p class="eyebrow">حان وقت الكتابة</p><h2>تتبّع «${lesson.target}» بإصبعك</h2><p>لا نبحث عن الكمال؛ كل محاولة تقوّي يدك.</p></div>
      <div class="trace-shell"><span class="trace-guide">${lesson.target}</span><canvas id="trace-canvas" class="trace-canvas" aria-label="مساحة لتتبع ${lesson.target}"></canvas></div>
      <p class="trace-hint">ابدأ من أي نقطة واتبع الشكل الباهت.</p>
      <div class="trace-tools"><button class="secondary-button" type="button" data-trace-clear>امسح</button><button class="soft-button" type="button" data-trace-check>تحقّق من محاولتي</button></div>
      <div id="trace-feedback" class="feedback-box" role="status"></div>
      <div class="lesson-footer"><button id="trace-next" class="primary-button" type="button" data-lesson-next ${lessonSession.traced ? "" : "disabled"}>أنهِ الدرس</button></div>
    </div>`;
  }

  function confettiMarkup() {
    const colors = ["#087f83", "#f4b83f", "#f87966", "#7c64c5", "#4d9ad6"];
    return Array.from({ length: state.reduceMotion ? 0 : 18 }, (_, index) => `<i class="confetti-piece" style="--x:${5 + ((index * 29) % 90)}%;--delay:${(index % 7) * 0.08}s;--confetti:${colors[index % colors.length]}"></i>`).join("");
  }

  function renderLessonComplete(lesson) {
    return `<div class="celebration">${confettiMarkup()}<div class="celebration__badge">🌟</div><h2>أحسنت يا ${escapeHTML((state.userName || "صديقنا").split(" ")[0])}!</h2><p>أكملت «${lesson.title}». استمعت، شاهدت، اخترت وكتبت بيدك.</p><div class="reward-row"><span class="reward-pill">+٥ ★</span><span class="reward-pill">+٢٥ خبرة</span></div><button class="primary-button" type="button" data-lesson-finish>العودة إلى رحلتي</button></div>`;
  }

  function handleLessonAnswer(button) {
    if (!lessonSession || lessonSession.step !== 2 || lessonSession.answered) return;
    const lesson = lessonCatalog[lessonSession.id];
    const feedback = document.getElementById("lesson-feedback");
    if (button.dataset.lessonAnswer === lesson.quiz.answer) {
      lessonSession.answered = true;
      button.classList.add("is-correct");
      document.querySelectorAll("[data-lesson-answer]").forEach((item) => { item.disabled = true; });
      feedback.className = "feedback-box is-visible is-success";
      feedback.textContent = "أحسنت! ربطت الصوت والصورة بشكل صحيح.";
      document.getElementById("lesson-quiz-next").disabled = false;
      speak("أحسنت");
    } else {
      button.classList.add("is-wrong");
      feedback.className = "feedback-box is-visible is-error";
      feedback.textContent = "محاولة جميلة. استمع إلى المطلوب ثم جرّب بطاقة أخرى.";
      window.setTimeout(() => button.classList.remove("is-wrong"), 650);
    }
  }

  function advanceLesson() {
    if (!lessonSession) return;
    if (lessonSession.step === 2 && !lessonSession.answered) {
      showToast("اختر الإجابة الصحيحة أولاً", "warning");
      return;
    }
    if (lessonSession.step === 3 && !lessonSession.traced) {
      showToast("ارسم محاولة صغيرة ثم اضغط تحقّق", "warning");
      return;
    }
    lessonSession.step = Math.min(4, lessonSession.step + 1);
    if (lessonSession.step === 3) tracePointCount = 0;
    if (lessonSession.step === 4 && !lessonSession.awarded) {
      completeLesson(lessonSession.id);
      lessonSession.awarded = true;
    }
    renderLessonModal();
  }

  function completeLesson(id) {
    const lesson = lessonCatalog[id];
    if (!state.completedLessons.includes(id)) {
      state.completedLessons.push(id);
      state.stars += 5;
      state.xp += 25;
      state.todayDone = Math.min(state.dailyGoal, state.todayDone + 1);
      state.skills.listening = Math.min(100, state.skills.listening + 2);
      state.skills.reading = Math.min(100, state.skills.reading + 2);
      state.skills.writing = Math.min(100, state.skills.writing + 3);
      lesson.vocabulary.forEach((item) => {
        if (item.libraryId && !state.learnedIds.includes(item.libraryId)) state.learnedIds.push(item.libraryId);
      });
      saveState();
    }
  }

  function setupTraceCanvas() {
    const canvas = document.getElementById("trace-canvas");
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    const context = canvas.getContext("2d");
    context.scale(ratio, ratio);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = Math.max(13, rect.width * 0.045);
    context.strokeStyle = "#087f83";
    let drawing = false;

    const point = (event) => {
      const bounds = canvas.getBoundingClientRect();
      return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    canvas.addEventListener("pointerdown", (event) => {
      drawing = true;
      canvas.setPointerCapture(event.pointerId);
      const current = point(event);
      context.beginPath();
      context.moveTo(current.x, current.y);
      tracePointCount += 1;
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!drawing) return;
      const current = point(event);
      context.lineTo(current.x, current.y);
      context.stroke();
      tracePointCount += 1;
    });
    const stop = () => { drawing = false; context.closePath(); };
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
  }

  function clearTrace() {
    const canvas = document.getElementById("trace-canvas");
    if (!canvas) return;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    tracePointCount = 0;
    if (lessonSession) lessonSession.traced = false;
    const feedback = document.getElementById("trace-feedback");
    if (feedback) feedback.className = "feedback-box";
    const next = document.getElementById("trace-next");
    if (next) next.disabled = true;
  }

  function checkTrace() {
    const feedback = document.getElementById("trace-feedback");
    if (tracePointCount >= 16) {
      if (lessonSession) lessonSession.traced = true;
      if (feedback) {
        feedback.className = "feedback-box is-visible is-success";
        feedback.textContent = "محاولة ممتازة! أصبح الحرف أقرب إلى يدك.";
      }
      const next = document.getElementById("trace-next");
      if (next) next.disabled = false;
      showToast("كتابة جميلة ✨", "success");
    } else {
      if (feedback) {
        feedback.className = "feedback-box is-visible is-error";
        feedback.textContent = "ارسم خطاً أطول قليلاً، ثم حاول مرة أخرى.";
      }
    }
  }

  const gameData = {
    picture: [
      { word: "تُفَّاحَة", prompt: "أين التفاحة؟", options: [["🍎", "تُفَّاحَة"], ["🍌", "مَوْز"], ["🥕", "جَزَر"], ["🍇", "عِنَب"]] },
      { word: "كِتَاب", prompt: "أين الكتاب؟", options: [["✏️", "قَلَم"], ["📘", "كِتَاب"], ["🎒", "حَقِيبَة"], ["🪑", "كُرْسِيّ"]] },
      { word: "زَهْرَة", prompt: "أين الزهرة؟", options: [["🌳", "شَجَرَة"], ["☁️", "سَحَابَة"], ["🌸", "زَهْرَة"], ["🌙", "قَمَر"]] }
    ],
    builder: [
      { target: "قلم", emoji: "✏️", letters: ["م", "ق", "ل"] },
      { target: "بيت", emoji: "🏠", letters: ["ت", "ب", "ي"] },
      { target: "باب", emoji: "🚪", letters: ["ا", "ب", "ب"] }
    ],
    hunt: [
      { target: "ب", letters: ["ت", "ث", "ب", "ن", "ي", "س", "ش", "ج", "ح"] },
      { target: "س", letters: ["ص", "س", "ش", "ع", "ف", "ق", "ك", "ل", "م"] },
      { target: "م", letters: ["ن", "ه", "و", "ي", "م", "ل", "ك", "ق", "ف"] }
    ]
  };

  function openGame(type) {
    if (!gameData[type]) return;
    gameSession = { type, round: 0, score: 0, selected: [], locked: false, awarded: false };
    renderGameModal();
  }

  function gameTitle(type) {
    return { picture: "صورة وكلمة", builder: "بنّاء الكلمات", hunt: "صيد الحروف" }[type];
  }

  function renderGameModal() {
    if (!gameSession) return;
    const rounds = gameData[gameSession.type];
    if (gameSession.round >= rounds.length) {
      if (!gameSession.awarded) {
        state.stars += 3;
        state.xp += 15;
        state.gamesWon += 1;
        state.todayDone = Math.min(state.dailyGoal, state.todayDone + 1);
        saveState();
        gameSession.awarded = true;
      }
      openModal(`${modalHeader(gameTitle(gameSession.type), "اكتملت الجولة")}<div class="modal-body"><div class="celebration">${confettiMarkup()}<div class="celebration__badge">🏆</div><h2>جولة رائعة!</h2><p>حصلت على ${arabicNumber(gameSession.score)} من ${arabicNumber(rounds.length)} إجابات صحيحة.</p><div class="reward-row"><span class="reward-pill">+٣ ★</span><span class="reward-pill">+١٥ خبرة</span></div><button class="primary-button" type="button" data-game-finish>العودة إلى الألعاب</button></div></div>`, "modal-panel--game", { label: "نتيجة اللعبة", keepFocus: true });
      return;
    }
    const round = rounds[gameSession.round];
    let body = "";
    if (gameSession.type === "picture") body = renderPictureGame(round);
    if (gameSession.type === "builder") body = renderBuilderGame(round);
    if (gameSession.type === "hunt") body = renderHuntGame(round);
    const progress = ((gameSession.round + 1) / rounds.length) * 100;
    const header = `<header class="modal-header"><button class="modal-close" type="button" data-close-modal aria-label="إغلاق اللعبة">${icon("close")}</button><div class="lesson-header-progress"><div class="progress-track"><span style="--progress:${progress}%;--fill:#f4b83f"></span></div></div><span class="game-score">${arabicNumber(gameSession.score)} ★</span></header>`;
    openModal(`${header}<div class="modal-body">${body}</div>`, "modal-panel--game", { label: gameTitle(gameSession.type), keepFocus: gameSession.round > 0 || gameSession.selected.length > 0 });
  }

  function renderPictureGame(round) {
    return `<div class="lesson-stage"><div class="game-question"><p class="eyebrow">الجولة ${arabicNumber(gameSession.round + 1)}</p><h2>${round.prompt}</h2><p>استمع ثم اختر الصورة المطابقة.</p></div><div style="text-align:center;margin-bottom:14px"><button class="sound-button" type="button" data-speak="${round.word}">${icon("speaker")} ${round.word}</button></div><div class="picture-options">${round.options.map(([emoji, word], index) => `<button class="picture-option" type="button" data-picture-game-answer="${escapeHTML(word)}" style="--option-bg:${["#ffe0d9", "#deefff", "#fff0c2", "#dff3ef"][index]}"><span class="picture-option__emoji">${emoji}</span><b>${word}</b></button>`).join("")}</div><div id="game-feedback" class="feedback-box" role="status"></div></div>`;
  }

  function renderBuilderGame(round) {
    const selectedLetters = gameSession.selected.map((index) => round.letters[index]);
    return `<div class="lesson-stage"><div class="game-question"><p class="eyebrow">الجولة ${arabicNumber(gameSession.round + 1)}</p><h2>ابنِ اسم هذه الصورة</h2><p>اضغط الحروف بالترتيب الصحيح.</p></div><div class="game-word">${round.emoji}</div><div class="answer-slots">${selectedLetters.length ? selectedLetters.map((letter) => `<span class="letter-tile">${letter}</span>`).join("") : '<span style="color:var(--muted);align-self:center;font-size:.75rem">ستظهر الحروف هنا</span>'}</div><div class="letter-bank">${round.letters.map((letter, index) => `<button class="letter-tile" type="button" data-builder-letter="${index}" ${gameSession.selected.includes(index) ? "disabled" : ""}>${letter}</button>`).join("")}</div><div id="game-feedback" class="feedback-box" role="status"></div><div class="lesson-footer"><button class="secondary-button" type="button" data-builder-clear>امسح</button><button class="primary-button" type="button" data-builder-check ${selectedLetters.length !== round.letters.length ? "disabled" : ""}>تحقّق</button></div></div>`;
  }

  function renderHuntGame(round) {
    return `<div class="lesson-stage"><div class="game-question"><p class="eyebrow">الجولة ${arabicNumber(gameSession.round + 1)}</p><h2>ابحث عن حرف «${round.target}»</h2><p>عينان هادئتان ستجدانه سريعاً.</p></div><div class="hunt-grid">${round.letters.map((letter) => `<button class="hunt-tile" type="button" data-hunt-answer="${letter}">${letter}</button>`).join("")}</div><div id="game-feedback" class="feedback-box" role="status"></div></div>`;
  }

  function advanceGame(correct) {
    if (!gameSession || gameSession.locked) return;
    gameSession.locked = true;
    if (correct) gameSession.score += 1;
    window.setTimeout(() => {
      if (!gameSession) return;
      gameSession.round += 1;
      gameSession.selected = [];
      gameSession.locked = false;
      renderGameModal();
    }, 650);
  }

  function handlePictureGame(button) {
    if (!gameSession || gameSession.locked) return;
    const round = gameData.picture[gameSession.round];
    const feedback = document.getElementById("game-feedback");
    if (button.dataset.pictureGameAnswer === round.word) {
      button.classList.add("is-correct");
      feedback.className = "feedback-box is-visible is-success";
      feedback.textContent = "صحيح! صورة وكلمة في مكانهما.";
      speak("أحسنت");
      advanceGame(true);
    } else {
      button.classList.add("is-wrong");
      feedback.className = "feedback-box is-visible is-error";
      feedback.textContent = "ليست هذه. استمع مرة أخرى وجرّب بهدوء.";
      window.setTimeout(() => button.classList.remove("is-wrong"), 600);
    }
  }

  function checkBuilderGame() {
    if (!gameSession || gameSession.locked) return;
    const round = gameData.builder[gameSession.round];
    const answer = gameSession.selected.map((index) => round.letters[index]).join("");
    const feedback = document.getElementById("game-feedback");
    if (answer === round.target) {
      feedback.className = "feedback-box is-visible is-success";
      feedback.textContent = `ممتاز! بنيت كلمة «${round.target}».`;
      speak(round.target);
      advanceGame(true);
    } else {
      feedback.className = "feedback-box is-visible is-error";
      feedback.textContent = "الحروف صحيحة لكن ترتيبها يحتاج محاولة أخرى.";
    }
  }

  function handleHuntGame(button) {
    if (!gameSession || gameSession.locked) return;
    const round = gameData.hunt[gameSession.round];
    const feedback = document.getElementById("game-feedback");
    if (button.dataset.huntAnswer === round.target) {
      button.classList.add("is-correct");
      feedback.className = "feedback-box is-visible is-success";
      feedback.textContent = "وجدته! عينان ماهرتان.";
      speak(round.target);
      advanceGame(true);
    } else {
      button.classList.add("is-wrong");
      feedback.className = "feedback-box is-visible is-error";
      feedback.textContent = `ابحث عن «${round.target}» مرة أخرى.`;
      window.setTimeout(() => button.classList.remove("is-wrong"), 600);
    }
  }

  function markHomeworkDone(id) {
    if (!state.homeworkDone.includes(id)) state.homeworkDone.push(id);
    state.xp += 5;
    state.skills.writing = Math.min(100, state.skills.writing + 2);
    saveState();
  }

  function openHomeworkTask(id) {
    const task = homeworkTasks.find((item) => item.id === id);
    if (!task) return;
    if (id === "review") {
      libraryFilter = "review";
      setView("library");
      return;
    }
    if (id === "trace") {
      tracePointCount = 0;
      openModal(`${modalHeader("تتبّع حرف الباء", "تدريب من دفتر الواجبات")}<div class="modal-body"><div class="lesson-prompt"><h2>اكتب «ب» ثلاث مرات</h2><p>اتبع الشكل الباهت بإصبعك أو بالقلم.</p></div><div class="trace-shell"><span class="trace-guide">ب</span><canvas id="trace-canvas" class="trace-canvas"></canvas></div><div id="trace-feedback" class="feedback-box" role="status"></div><div class="lesson-footer"><button class="secondary-button" type="button" data-trace-clear>امسح</button><button class="primary-button" type="button" data-homework-trace-check>احفظ المحاولة</button></div></div>`, "", { label: task.title });
      requestAnimationFrame(setupTraceCanvas);
      return;
    }
    const isCopy = id === "copy";
    const prompt = isCopy ? "انسخ: أنا أحب القراءة." : "اكتب ثلاث كلمات عن عائلتك.";
    const saved = escapeHTML(state.homeworkAnswers[id] || "");
    openModal(`${modalHeader(task.title, "يُحفظ ما تكتبه على جهازك")}<div class="modal-body"><form id="homework-writing-form" data-task-id="${id}"><label class="field-label" for="homework-answer">${prompt}</label>${isCopy ? `<input class="text-field" id="homework-answer" value="${saved}" required autocomplete="off" />` : `<textarea class="large-textarea" id="homework-answer" required placeholder="أم، أب، أخت…">${saved}</textarea>`}<div class="lesson-footer"><button class="secondary-button" type="button" data-close-modal>لاحقاً</button><button class="primary-button" type="submit">حفظ وإكمال</button></div></form></div>`, "", { label: task.title });
  }

  function openBookingModal() {
    openModal(`${modalHeader("طلب جلسة تجريبية", "اختر وقتاً مناسباً للأسرة")}<div class="modal-body"><form id="booking-form"><div class="field-group"><label class="field-label" for="booking-focus">موضوع الجلسة</label><select class="select-field" id="booking-focus"><option>محادثة للمبتدئين</option><option>تصحيح النطق</option><option>مراجعة القراءة</option><option>مراجعة الواجبات</option></select></div><div class="field-group"><label class="field-label" for="booking-time">الوقت المفضّل</label><select class="select-field" id="booking-time"><option>السبت • ٤:٠٠ مساءً</option><option>الأحد • ٥:٣٠ مساءً</option><option>الثلاثاء • ٦:٠٠ مساءً</option></select></div><div class="field-group"><label class="field-label" for="booking-contact">بريد ولي الأمر للتأكيد</label><input class="text-field" id="booking-contact" type="email" required placeholder="parent@example.com" dir="ltr" /></div><p class="form-hint" style="margin-top:10px">هذه واجهة تجريبية؛ يُحفظ الطلب محلياً ولا يُرسل إلى معلّم بعد.</p><div class="lesson-footer"><button class="secondary-button" type="button" data-close-modal>إلغاء</button><button class="primary-button" type="submit">حفظ الطلب</button></div></form></div>`, "", { label: "حجز جلسة مع المعلم" });
  }

  document.addEventListener("click", (event) => {
    const target = event.target;
    const button = target.closest("button, [data-route]");

    if (target.matches("[data-modal-backdrop]")) {
      closeModal();
      return;
    }
    if (!button) return;
    if (button.matches("[data-close-modal]")) {
      closeModal();
      return;
    }
    if (button.matches("[data-onboarding-next]")) {
      onboardingStep = Math.min(2, onboardingStep + 1);
      renderOnboarding();
      return;
    }
    if (button.matches("[data-onboarding-back]")) {
      onboardingStep = Math.max(0, onboardingStep - 1);
      renderOnboarding();
      return;
    }
    if (button.matches("[data-onboarding-skip]")) {
      state.onboarded = true;
      saveState();
      closeModal();
      return;
    }
    if (button.matches("[data-onboarding-goal]")) {
      onboardingGoal = Number(button.dataset.onboardingGoal);
      modalRoot.querySelectorAll("[data-onboarding-goal]").forEach((item) => item.classList.toggle("is-active", item === button));
      return;
    }
    if (button.matches("[data-onboarding-finish]")) {
      finishOnboarding();
      return;
    }
    if (button.dataset.route) {
      setView(button.dataset.route);
      return;
    }
    if (button.matches("[data-path]")) {
      learnFilter = button.dataset.path;
      setView("learn");
      return;
    }
    if (button.matches("[data-learn-filter]")) {
      learnFilter = button.dataset.learnFilter;
      renderApp();
      return;
    }
    if (button.matches("[data-library-jump]")) {
      libraryFilter = button.dataset.libraryJump;
      setView("library");
      return;
    }
    if (button.matches("[data-library-filter]")) {
      libraryFilter = button.dataset.libraryFilter;
      renderApp();
      return;
    }
    if (button.matches("[data-favorite]")) {
      const id = button.dataset.favorite;
      state.favorites = state.favorites.includes(id) ? state.favorites.filter((item) => item !== id) : [...state.favorites, id];
      saveState();
      renderLibraryGrid();
      showToast(state.favorites.includes(id) ? "أُضيفت إلى المفضلة" : "أُزيلت من المفضلة");
      return;
    }
    if (button.matches("[data-review]")) {
      const id = button.dataset.review;
      state.review = state.review.includes(id) ? state.review.filter((item) => item !== id) : [...state.review, id];
      saveState();
      renderLibraryGrid();
      showToast(state.review.includes(id) ? "أُضيفت إلى المراجعة" : "أُزيلت من المراجعة");
      return;
    }
    if (button.matches("[data-speak]")) {
      speak(button.dataset.speak);
      return;
    }
    if (button.matches("[data-install]")) {
      promptInstall();
      return;
    }
    if (button.matches("[data-start-lesson]")) {
      openLesson(button.dataset.startLesson);
      return;
    }
    if (button.matches("[data-lesson-answer]")) {
      handleLessonAnswer(button);
      return;
    }
    if (button.matches("[data-lesson-next]")) {
      advanceLesson();
      return;
    }
    if (button.matches("[data-lesson-finish]")) {
      closeModal();
      setView("learn");
      showToast("حُفظ تقدّمك تلقائياً", "success");
      return;
    }
    if (button.matches("[data-trace-clear]")) {
      clearTrace();
      return;
    }
    if (button.matches("[data-trace-check]")) {
      checkTrace();
      return;
    }
    if (button.matches("[data-open-game]")) {
      openGame(button.dataset.openGame);
      return;
    }
    if (button.matches("[data-picture-game-answer]")) {
      handlePictureGame(button);
      return;
    }
    if (button.matches("[data-builder-letter]")) {
      gameSession.selected.push(Number(button.dataset.builderLetter));
      renderGameModal();
      return;
    }
    if (button.matches("[data-builder-clear]")) {
      gameSession.selected = [];
      renderGameModal();
      return;
    }
    if (button.matches("[data-builder-check]")) {
      checkBuilderGame();
      return;
    }
    if (button.matches("[data-hunt-answer]")) {
      handleHuntGame(button);
      return;
    }
    if (button.matches("[data-game-finish]")) {
      closeModal();
      setView("games");
      return;
    }
    if (button.matches("[data-homework-open]")) {
      openHomeworkTask(button.dataset.homeworkOpen);
      return;
    }
    if (button.matches("[data-homework-toggle]")) {
      const id = button.dataset.homeworkToggle;
      if (state.homeworkDone.includes(id)) state.homeworkDone = state.homeworkDone.filter((item) => item !== id);
      else markHomeworkDone(id);
      saveState();
      renderApp();
      return;
    }
    if (button.matches("[data-homework-trace-check]")) {
      if (tracePointCount < 16) {
        showToast("ارسم محاولة أطول قليلاً أولاً", "warning");
      } else {
        markHomeworkDone("trace");
        closeModal();
        setView("homework");
        showToast("حُفظ تدريب الكتابة ✨", "success");
      }
      return;
    }
    if (button.matches("[data-print]")) {
      window.print();
      return;
    }
    if (button.matches("[data-book-teacher]")) {
      openBookingModal();
      return;
    }
    if (button.matches("[data-setting]")) {
      const setting = button.dataset.setting;
      state[setting] = !state[setting];
      saveState();
      button.setAttribute("aria-checked", String(state[setting]));
      if (setting === "soundEnabled" && state.soundEnabled) speak("مرحباً بك في كلماتي");
      return;
    }
    if (button.matches("[data-reset-progress]")) {
      const confirmed = window.confirm("هل تريد حقاً إعادة ضبط كل التقدّم المحفوظ على هذا الجهاز؟");
      if (confirmed) {
        const name = state.userName;
        state = cloneDefaultState();
        state.userName = name;
        state.onboarded = true;
        saveState();
        renderApp();
        showToast("أُعيد ضبط التقدّم", "success");
      }
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.id === "library-search") {
      librarySearch = event.target.value;
      renderLibraryGrid();
    }
  });

  document.addEventListener("submit", (event) => {
    event.preventDefault();
    if (event.target.id === "question-form") {
      const input = document.getElementById("teacher-question");
      const text = input.value.trim();
      if (!text) return;
      state.questions.unshift({ id: Date.now(), text, date: new Intl.DateTimeFormat("ar", { day: "numeric", month: "short" }).format(new Date()), status: "محفوظ للمراجعة" });
      saveState();
      renderApp();
      showToast("حُفظ سؤالك مع أسئلة الجلسة", "success");
      return;
    }
    if (event.target.id === "profile-settings-form") {
      const formData = new FormData(event.target);
      state.userName = String(formData.get("name") || "صديقنا").trim() || "صديقنا";
      state.dailyGoal = Number(formData.get("goal")) || 3;
      saveState();
      renderApp();
      showToast("حُفظت الإعدادات", "success");
      return;
    }
    if (event.target.id === "homework-writing-form") {
      const taskId = event.target.dataset.taskId;
      const answer = document.getElementById("homework-answer").value.trim();
      if (!answer) return;
      state.homeworkAnswers[taskId] = answer;
      markHomeworkDone(taskId);
      closeModal();
      setView("homework");
      showToast("حُفظت كتابتك في الدفتر", "success");
      return;
    }
    if (event.target.id === "booking-form") {
      state.bookings.push({
        id: Date.now(),
        focus: document.getElementById("booking-focus").value,
        time: document.getElementById("booking-time").value,
        contact: document.getElementById("booking-contact").value,
        status: "مسودة محلية"
      });
      saveState();
      closeModal();
      showToast("حُفظ الطلب كمسودة على جهازك", "success");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalRoot.innerHTML) {
      closeModal();
      return;
    }
    if (event.key === "Tab" && modalRoot.innerHTML) {
      const focusable = [...modalRoot.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    showToast("تم تثبيت كلماتي بنجاح!", "success");
    renderApp();
  });

  function updateOnlineStatus() {
    offlineBadge.hidden = navigator.onLine;
  }

  window.addEventListener("online", () => {
    updateOnlineStatus();
    showToast("عاد الاتصال بالإنترنت", "success");
  });
  window.addEventListener("offline", updateOnlineStatus);

  function init() {
    const requestedView = new URLSearchParams(window.location.search).get("view");
    if (requestedView && validViews.has(requestedView)) currentView = requestedView;
    renderApp();
    updateOnlineStatus();
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
    }
    if (!state.onboarded) window.setTimeout(renderOnboarding, 180);
  }

  init();
})();
