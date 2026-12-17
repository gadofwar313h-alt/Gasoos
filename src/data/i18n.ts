export type Language = 'fa' | 'ar';

export type CategoryId =
  | 'places'
  | 'humor'
  | 'food'
  | 'jobs'
  | 'animals'
  | 'objects'
  | 'sports'
  | 'movies'
  | 'tech'
  | 'nature';

export interface Translations {
  appName: string;
  appSubtitle: string;
  changeLanguage: string;
  back: string;
  soundOn: string;
  soundOff: string;
  langScreen: {
    title: string;
    subtitle: string;
    persianTitle: string;
    persianDesc: string;
    arabicTitle: string;
    arabicDesc: string;
    rulesSummary: string;
  };
  categoriesScreen: {
    title: string;
    subtitle: string;
    selectAll: string;
    deselectAll: string;
    wordsCount: string;
    remainingCount: string;
    selectedCount: string;
    resetHistory: string;
    resetConfirm: string;
    historyCleared: string;
    usedWordsTotal: string;
    needOneCategory: string;
    nextToSettings: string;
  };
  settingsScreen: {
    title: string;
    subtitle: string;
    playersLabel: string;
    playersUnit: string;
    spiesLabel: string;
    spiesUnit: string;
    spiesMaxHint: string;
    durationLabel: string;
    durationUnit: string;
    showCategoryToSpy: string;
    showCategoryDesc: string;
    startDealing: string;
    summaryLine: string;
  };
  dealingScreen: {
    title: string;
    playerProgress: string;
    passPhoneNotice: string;
    tapToFlip: string;
    secretWordLabel: string;
    categoryLabel: string;
    youAreSpy: string;
    spyDescWithCategory: string;
    spyDescNoCategory: string;
    citizenHint: string;
    seenAndHide: string;
    nextPlayer: string;
    startRound: string;
    cardHiddenPrompt: string;
  };
  timerScreen: {
    title: string;
    firstQuestionerTitle: string;
    firstQuestionerText: string;
    playerPrefix: string;
    startTimer: string;
    pauseTimer: string;
    resumeTimer: string;
    resetTimer: string;
    timeUpTitle: string;
    timeUpSubtitle: string;
    endAndReveal: string;
    revealTitle: string;
    spiesWere: string;
    spyWas: string;
    secretWordWas: string;
    categoryWas: string;
    nextRoundSameSettings: string;
    restartGame: string;
    allWordsExhaustedNotice: string;
  };
  categories: Record<CategoryId, { name: string; desc: string }>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  fa: {
    appName: 'جاسوس',
    appSubtitle: 'بازی دورهمی مرموز',
    changeLanguage: 'تغییر زبان',
    back: 'بازگشت',
    soundOn: 'صدا روشن',
    soundOff: 'صدا خاموش',
    langScreen: {
      title: 'زبان بازی را انتخاب کنید',
      subtitle: 'کل رابط کاربری و بانک ۲۰۰۰ کلمه‌ای بلافاصله به زبان انتخابی شما تغییر می‌کند.',
      persianTitle: 'فارسی',
      persianDesc: '۱۰۰۰ کلمه و موقعیت جذاب فارسی در ۱۰ دسته‌بندی',
      arabicTitle: 'العربية',
      arabicDesc: '۱۰۰۰ کلمه و موقعیت جذاب عربی در ۱۰ دسته‌بندی',
      rulesSummary:
        'همه بازیکنان یک کلمه مخفی می‌بینند، به جز جاسوس! با پرسیدن سوال‌های هوشمندانه جاسوس را پیدا کنید، قبل از آنکه او کلمه را حدس بزند.',
    },
    categoriesScreen: {
      title: 'انتخاب دسته‌بندی‌ها',
      subtitle: 'حداقل یک دسته‌بندی انتخاب کنید. کلمات استفاده‌شده ذخیره می‌شوند تا تکراری نیایند.',
      selectAll: 'انتخاب همه',
      deselectAll: 'لغو انتخاب',
      wordsCount: 'کلمه',
      remainingCount: 'باقی‌مانده',
      selectedCount: 'دسته انتخاب شده',
      resetHistory: 'ریست کردن تاریخچه کلمات',
      resetConfirm: 'تاریخچه کلمات پاک شود؟',
      historyCleared: 'تاریخچه کلمات با موفقیت ریست شد',
      usedWordsTotal: 'کلمه استفاده شده',
      needOneCategory: 'برای ادامه حداقل یک دسته‌بندی را انتخاب کنید.',
      nextToSettings: 'ادامه به تنظیمات بازی',
    },
    settingsScreen: {
      title: 'تنظیمات بازی',
      subtitle: 'تعداد نفرات، جاسوس‌ها و زمان هر دست را مشخص کنید.',
      playersLabel: 'تعداد بازیکنان',
      playersUnit: 'نفر',
      spiesLabel: 'تعداد جاسوس‌ها',
      spiesUnit: 'جاسوس',
      spiesMaxHint: 'حداکثر کمتر از نصف بازیکنان',
      durationLabel: 'مدت زمان بازی',
      durationUnit: 'دقیقه',
      showCategoryToSpy: 'نمایش نام دسته‌بندی برای جاسوس',
      showCategoryDesc: 'در صورت فعال بودن، جاسوس فقط موضوع کلی را می‌بیند تا بازی متعادل‌تر شود.',
      startDealing: 'پخش کارت‌ها',
      summaryLine: 'آماده شروع با',
    },
    dealingScreen: {
      title: 'پخش کارت‌ها',
      playerProgress: 'نوبت بازیکن',
      passPhoneNotice: 'گوشی را به این بازیکن بدهید و مطمئن شوید کسی صفحه را نمی‌بیند.',
      tapToFlip: 'برای دیدن نقش خود، کارت را لمس کنید',
      secretWordLabel: 'کلمه مخفی',
      categoryLabel: 'دسته‌بندی',
      youAreSpy: 'شما جاسوس هستید!',
      spyDescWithCategory: 'کلمه را نمی‌دانید، اما موضوع کلی این دست را می‌بینید. وانمود کنید و کلمه را کشف کنید!',
      spyDescNoCategory: 'شما نه کلمه و نه دسته‌بندی را می‌دانید! با دقت به سوال‌ها گوش دهید و لو نروید.',
      citizenHint: 'شهروند هستید! با سوال‌های غیرمستقیم جاسوس را پیدا کنید، اما کلمه را لو ندهید.',
      seenAndHide: 'دیدم / پنهان کن',
      nextPlayer: 'نفر بعدی',
      startRound: 'شروع تایمر بازی',
      cardHiddenPrompt: 'کارت پنهان شد! حالا گوشی را به نفر بعدی بدهید.',
    },
    timerScreen: {
      title: 'جریان بازی',
      firstQuestionerTitle: 'شروع‌کننده اولین سوال',
      firstQuestionerText: 'اولین سوال را بپرسد',
      playerPrefix: 'بازیکن شماره',
      startTimer: 'شروع تایمر',
      pauseTimer: 'توقف تایمر',
      resumeTimer: 'ادامه تایمر',
      resetTimer: 'تنظیم مجدد زمان',
      timeUpTitle: 'وقت تمام شد!',
      timeUpSubtitle: 'هم‌اکنون رأی‌گیری کنید و جاسوس را معرفی نمایید.',
      endAndReveal: 'پایان بازی و نمایش جاسوس',
      revealTitle: 'افشای حقیقت',
      spiesWere: 'جاسوس‌های این دست',
      spyWas: 'جاسوس این دست',
      secretWordWas: 'کلمه مخفی',
      categoryWas: 'دسته‌بندی',
      nextRoundSameSettings: 'دست بعدی با همین تنظیمات',
      restartGame: 'شروع مجدد',
      allWordsExhaustedNotice: 'تمام کلمات دسته‌های انتخابی استفاده شده بودند؛ تاریخچه این دسته‌ها خودکار تازه شد.',
    },
    categories: {
      places: { name: 'مکان‌ها', desc: 'از بیمارستان و فرودگاه تا فضاپیما' },
      humor: { name: 'طنز و موقعیت‌های خنده‌دار', desc: 'موقعیت‌های بامزه و روزمره دورهمی' },
      food: { name: 'غذاها و خوراکی‌ها', desc: 'غذاهای ایرانی، فرنگی و نوشیدنی‌ها' },
      jobs: { name: 'شغل‌ها', desc: 'حرفه‌ها و مشاغل متنوع و هیجان‌انگیز' },
      animals: { name: 'حیوانات', desc: 'حیوانات اهلی، وحشی، دریایی و پرندگان' },
      objects: { name: 'اشیاء روزمره', desc: 'وسایل خانه، کیف، ابزار و لوازم شخصی' },
      sports: { name: 'ورزش و سرگرمی', desc: 'رشته‌های ورزشی، بازی‌ها و تفریحات' },
      movies: { name: 'فیلم، انیمیشن و شخصیت‌ها', desc: 'شخصیت‌های معروف سینما و کارتون' },
      tech: { name: 'تکنولوژی و فضای مجازی', desc: 'گجت‌ها، شبکه‌های اجتماعی و اصطلاحات دیجیتال' },
      nature: { name: 'طبیعت و سفر', desc: 'پدیده‌های طبیعی، گردشگری و ماجراجویی' },
    },
  },
  ar: {
    appName: 'الجاسوس',
    appSubtitle: 'لعبة التجمعات الغامضة',
    changeLanguage: 'تغيير اللغة',
    back: 'رجوع',
    soundOn: 'الصوت مفعّل',
    soundOff: 'الصوت صامت',
    langScreen: {
      title: 'اختر لغة اللعبة',
      subtitle: 'تتغير جميع القوائم وبنك الـ ٢٠٠٠ كلمة فوراً إلى اللغة التي تختارها.',
      persianTitle: 'فارسی',
      persianDesc: '١٠٠٠ كلمة وموقف مشوّق باللغة الفارسية في ١٠ فئات',
      arabicTitle: 'العربية',
      arabicDesc: '١٠٠٠ كلمة وموقف مشوّق باللغة العربية في ١٠ فئات',
      rulesSummary:
        'يرى جميع اللاعبين نفس الكلمة السرية باستثناء الجاسوس! اسألوا أسئلة ذكية لكشف الجاسوس قبل أن يخمن الكلمة.',
    },
    categoriesScreen: {
      title: 'اختر الفئات',
      subtitle: 'اختر فئة واحدة على الأقل. يتم حفظ الكلمات المستخدمة لعدم تكرارها.',
      selectAll: 'تحديد الكل',
      deselectAll: 'إلغاء التحديد',
      wordsCount: 'كلمة',
      remainingCount: 'متبقية',
      selectedCount: 'فئات محددة',
      resetHistory: 'إعادة تعيين سجل الكلمات',
      resetConfirm: 'هل تريد مسح سجل الكلمات؟',
      historyCleared: 'تمت إعادة تعيين سجل الكلمات بنجاح',
      usedWordsTotal: 'كلمة مستخدمة',
      needOneCategory: 'يرجى اختيار فئة واحدة على الأقل للمتابعة.',
      nextToSettings: 'متابعة إلى الإعدادات',
    },
    settingsScreen: {
      title: 'إعدادات اللعبة',
      subtitle: 'حدد عدد اللاعبين والجواسيس ومدة الجولة.',
      playersLabel: 'عدد اللاعبين',
      playersUnit: 'لاعب',
      spiesLabel: 'عدد الجواسيس',
      spiesUnit: 'جاسوس',
      spiesMaxHint: 'الحد الأقصى أقل من نصف اللاعبين',
      durationLabel: 'مدة الجولة',
      durationUnit: 'دقيقة',
      showCategoryToSpy: 'إظهار اسم الفئة للجاسوس',
      showCategoryDesc: 'عند التفعيل، يعرف الجاسوس الفئة العامة فقط لتوازن اللعبة.',
      startDealing: 'توزيع البطاقات',
      summaryLine: 'جاهز للبدء مع',
    },
    dealingScreen: {
      title: 'توزيع البطاقات',
      playerProgress: 'دور اللاعب',
      passPhoneNotice: 'سلّم الهاتف لهذا اللاعب وتأكد أن لا أحد ينظر إلى الشاشة.',
      tapToFlip: 'المس البطاقة لكشف دورك',
      secretWordLabel: 'الكلمة السرية',
      categoryLabel: 'الفئة',
      youAreSpy: 'أنت الجاسوس!',
      spyDescWithCategory: 'لا تعرف الكلمة، لكنك تعرف الفئة العامة. تظاهر بالمعرفة واكتشف الكلمة!',
      spyDescNoCategory: 'لا تعرف الكلمة ولا الفئة! استمع للأسئلة بتركيز ولا تكشف نفسك.',
      citizenHint: 'أنت مواطن! اطرح أسئلة ذكية لكشف الجاسوس دون أن تفضح الكلمة.',
      seenAndHide: 'فهمت / إخفاء',
      nextPlayer: 'اللاعب التالي',
      startRound: 'بدء المؤقت واللعب',
      cardHiddenPrompt: 'تم إخفاء البطاقة! سلّم الهاتف الآن للاعب التالي.',
    },
    timerScreen: {
      title: 'أثناء الجولة',
      firstQuestionerTitle: 'يبدأ بالسؤال الأول',
      firstQuestionerText: 'يطرح السؤال الأول',
      playerPrefix: 'اللاعب رقم',
      startTimer: 'بدء المؤقت',
      pauseTimer: 'إيقاف مؤقت',
      resumeTimer: 'استئناف المؤقت',
      resetTimer: 'إعادة ضبط الوقت',
      timeUpTitle: 'انتهى الوقت!',
      timeUpSubtitle: 'صوّتوا الآن لتحديد هوية الجاسوس.',
      endAndReveal: 'إنهاء اللعبة وكشف الجاسوس',
      revealTitle: 'كشف الحقيقة',
      spiesWere: 'الجواسيس في هذه الجولة',
      spyWas: 'الجاسوس في هذه الجولة',
      secretWordWas: 'الكلمة السرية',
      categoryWas: 'الفئة',
      nextRoundSameSettings: 'الجولة التالية بنفس الإعدادات',
      restartGame: 'إعادة البدء',
      allWordsExhaustedNotice: 'تم استخدام جميع كلمات الفئات المحددة؛ تم تجديد سجلها تلقائياً.',
    },
    categories: {
      places: { name: 'الأماكن', desc: 'من المستشفى والمطار إلى المحطة الفضائية' },
      humor: { name: 'المرح والمواقف المضحكة', desc: 'مواقف يومية طريفة ومضحكة' },
      food: { name: 'الأطعمة والمشروبات', desc: 'أطباق عربية وعالمية وحلويات' },
      jobs: { name: 'المهن والوظائف', desc: 'وظائف وأعمال متنوعة ومشوقة' },
      animals: { name: 'الحيوانات', desc: 'حيوانات أليفة وبرية وبحرية وطيور' },
      objects: { name: 'الأغراض اليومية', desc: 'أدوات المنزل والحقيبة والمقتنيات' },
      sports: { name: 'الرياضة والألعاب', desc: 'رياضات وألعاب جماعية وترفيهية' },
      movies: { name: 'الأفلام والأنيميشن والشخصيات', desc: 'أشهر شخصيات السينما والكرتون' },
      tech: { name: 'التكنولوجيا والسوشيال ميديا', desc: 'الأجهزة الذكية والتطبيقات والإنترنت' },
      nature: { name: 'الطبيعة والسفر', desc: 'ظواهر طبيعية ومغامرات ورحلات' },
    },
  },
};

export function toLocalDigits(value: number | string, lang: Language): string {
  const str = String(value);
  const digits =
    lang === 'fa'
      ? ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
      : ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return str.replace(/\d/g, (d) => digits[Number(d)]);
}
