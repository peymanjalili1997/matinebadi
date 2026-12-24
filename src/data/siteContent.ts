import matinHeroPortrait from '../assets/images/matin_hero_portrait_1798112739912.jpg';
import matinAboutPortrait from '../assets/images/matin_about_portrait_1798112755058.jpg';
import serviceDigitalStrategyImg from '../assets/images/service_digital_strategy_1798112742361.jpg';
import serviceWebinarMarketingImg from '../assets/images/service_webinar_marketing_1798112741992.jpg';
import serviceSocialMediaImg from '../assets/images/service_social_media_1798112746461.jpg';
import portfolioStrategyRoadmapImg from '../assets/images/portfolio_strategy_roadmap_1798118476302.jpg';
import portfolioWebinarFunnelImg from '../assets/images/portfolio_webinar_funnel_1798118477001.jpg';
import portfolioSocialIdentityImg from '../assets/images/portfolio_social_identity_1798118480888.jpg';

export type ConsultationServiceOption =
  | 'digital-strategy'
  | 'webinar-marketing'
  | 'social-media-marketing'
  | 'unsure';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  id: Exclude<ConsultationServiceOption, 'unsure'>;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  capabilities: string[];
  outcome: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStage {
  id: 'analysis' | 'creation' | 'impact';
  index: string;
  title: string;
  englishLabel: string;
  description: string;
  deliverable: string;
}

export interface AudienceItem {
  id: string;
  label: string;
  headline: string;
  challenge: string;
  approach: string;
  recommendedService: ConsultationServiceOption;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatItem {
  id: string;
  number: string;
  suffix?: string;
  label: string;
  detail: string;
}

export interface PortfolioItem {
  id: string;
  index: string;
  category: Exclude<ConsultationServiceOption, 'unsure'>;
  categoryLabel: string;
  title: string;
  summary: string;
  sector: string;
  challenge: string;
  strategy: string;
  outcome: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  context: string;
}

export type ContactChannelIconId =
  | 'phone'
  | 'mail'
  | 'telegram'
  | 'whatsapp'
  | 'instagram'
  | 'linkedin';

export interface ContactChannel {
  id: ContactChannelIconId;
  label: string;
  value: string;
  href: string;
  hint: string;
  isLtr?: boolean;
  isExternal?: boolean;
}

export const BRAND_INFO = {
  fullName: 'متین عبادی',
  englishName: 'Matin Ebadi',
  title: 'استراتژیست و مشاور دیجیتال مارکتینگ',
  slogan: 'از تحلیل تا خلق، از خلق تا تأثیر',
  heroPortrait: matinHeroPortrait,
  aboutPortrait: matinAboutPortrait,
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'services', label: 'خدمات', href: '#services' },
  { id: 'portfolio', label: 'نمونه‌کارها', href: '#portfolio' },
  { id: 'about', label: 'درباره من', href: '#about' },
  { id: 'process', label: 'مسیر همکاری', href: '#process' },
  { id: 'faq', label: 'سوالات متداول', href: '#faq' },
];

// مقادیر موقت (Placeholder) — پیش از انتشار نهایی با آمار واقعی متین عبادی جایگزین شود.
export const STATS_ITEMS: StatItem[] = [
  {
    id: 'experience',
    number: '۵',
    suffix: '+',
    label: 'سال تجربه تخصصی',
    detail: 'تلفیق نگاه طراحی گرافیک با استراتژی دیجیتال مارکتینگ و تحلیل داده',
  },
  {
    id: 'projects',
    number: '۳۰',
    suffix: '+',
    label: 'پروژه و کمپین اجراشده',
    detail: 'طراحی و اجرای نقشه راه بازاریابی، وبینار و کمپین‌های شبکه‌های اجتماعی',
  },
  {
    id: 'clients',
    number: '۲۵',
    suffix: '+',
    label: 'مشتری و برند همراه',
    detail: 'همکاری با مدرسین، آموزشگاه‌ها، فروشگاه‌های تخصصی و برندهای شخصی',
  },
];

export const ABOUT_PILLARS = [
  {
    index: '۰۱',
    title: 'تفکر استراتژیک',
    description:
      'پیش از انتخاب ابزار یا کانال تبلیغاتی، مسئله اصلی کسب‌وکار، ساختار بازار و رفتار تصمیم‌گیری مخاطب را روشن می‌کنم.',
  },
  {
    index: '۰۲',
    title: 'خلاقیت هدفمند',
    description:
      'پیشینه طراحی گرافیک به من کمک می‌کند پیام برند فقط شنیده نشود، بلکه با هویت بصری منسجم در ذهن مخاطب بماند.',
  },
  {
    index: '۰۳',
    title: 'سنجش مبتنی بر داده',
    description:
      'هر کمپین پس از اجرا با شاخص‌های واقعی بررسی می‌شود تا تصمیم‌های بعدی بر پایه شواهد باشند، نه حدس و گمان.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'digital-strategy',
    index: '۰۱',
    title: 'بازاریابی و استراتژی دیجیتال',
    shortTitle: 'استراتژی دیجیتال مارکتینگ',
    summary:
      'تحلیل بازار، شناخت مخاطبان هدف، بررسی رقبا و تدوین نقشه راه بازاریابی متناسب با اهداف کسب‌وکار شما.',
    capabilities: [
      'تحلیل بازار و رقبا',
      'طراحی استراتژی بازاریابی',
      'طراحی مسیر مشتری',
      'برنامه‌ریزی کمپین‌های دیجیتال',
      'تحلیل و بهینه‌سازی عملکرد',
    ],
    outcome: 'یک نقشه راه روشن برای تخصیص هوشمندانه بودجه، پیام‌رسانی و کانال‌های جذب مشتری.',
    image: serviceDigitalStrategyImg,
    imageAlt: 'مجسمه شیشه‌ای منشوری نمایانگر تحلیل دقیق و استراتژی دیجیتال مارکتینگ',
  },
  {
    id: 'webinar-marketing',
    index: '۰۲',
    title: 'وبینار مارکتینگ',
    shortTitle: 'وبینار مارکتینگ',
    summary:
      'طراحی و اجرای مسیر بازاریابی وبینار، از جذب مخاطب و افزایش ثبت‌نام تا ایجاد فرصت‌های فروش و پیگیری شرکت‌کنندگان.',
    capabilities: [
      'طراحی استراتژی وبینار',
      'جذب مخاطب هدفمند',
      'برنامه‌ریزی کمپین ثبت‌نام',
      'طراحی مسیر تبدیل مخاطب',
      'تحلیل نتایج وبینار',
    ],
    outcome: 'ساخت یک رویداد آموزشی منظم که توجه مخاطبان را به گفت‌وگوی فروش واقعی نزدیک می‌کند.',
    image: serviceWebinarMarketingImg,
    imageAlt: 'حلقه‌های شیشه‌ای هم‌مرکز پیرامون هسته نوری نمایانگر وبینار مارکتینگ و جذب مخاطب',
  },
  {
    id: 'social-media-marketing',
    index: '۰۳',
    title: 'سوشال مدیا مارکتینگ',
    shortTitle: 'سوشال مدیا مارکتینگ',
    summary:
      'طراحی استراتژی حضور در شبکه‌های اجتماعی برای ایجاد ارتباط مؤثر با مخاطبان، تقویت هویت برند و توسعه فرصت‌های فروش.',
    capabilities: [
      'طراحی استراتژی محتوا',
      'برنامه‌ریزی کمپین‌های اجتماعی',
      'تدوین تقویم محتوایی',
      'تحلیل رفتار مخاطبان',
      'بهینه‌سازی عملکرد محتوا',
    ],
    outcome: 'حضور منسجم و معنادار در شبکه‌های اجتماعی که اعتبار برند را در طول زمان می‌سازد.',
    image: serviceSocialMediaImg,
    imageAlt: 'لنزهای شیشه‌ای متقاطع و نورپردازی آبی-بنفش نمایانگر سوشال مدیا مارکتینگ',
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    id: 'analysis',
    index: '۰۱',
    title: 'تحلیل',
    englishLabel: 'Analysis',
    description:
      'قبل از هر تصمیم، کسب‌وکار شما را می‌شناسم، رفتار مخاطبانتان را بررسی می‌کنم و فرصت‌های رشد را پیدا می‌کنم.',
    deliverable: 'شناخت دقیق چالش، مخاطب و موقعیت رقابتی',
  },
  {
    id: 'creation',
    index: '۰۲',
    title: 'خلق',
    englishLabel: 'Creation',
    description:
      'با تکیه بر نتایج تحلیل، ایده‌ها را به استراتژی، محتوا و کمپین‌های قابل اجرا تبدیل می‌کنم.',
    deliverable: 'نقشه راه، معماری پیام و ساختار کمپین',
  },
  {
    id: 'impact',
    index: '۰۳',
    title: 'تأثیر',
    englishLabel: 'Impact',
    description:
      'نتایج را اندازه‌گیری می‌کنم، نقاط قابل بهبود را پیدا می‌کنم و گزارشی روشن از عملکرد پروژه ارائه می‌دهم.',
    deliverable: 'پایش عملکرد، بهینه‌سازی و گزارش شفاف',
  },
];

export const TARGET_AUDIENCES: AudienceItem[] = [
  {
    id: 'instructors',
    label: 'مدرسین و اساتید',
    headline: 'تبدیل دانش و تخصص شما به یک مسیر منظم برای جذب مخاطب و فروش دوره‌های آموزشی.',
    challenge:
      'بسیاری از مدرسین محتوای ارزشمند تولید می‌کنند، اما بدون یک مسیر جذب و تبدیل مشخص، مخاطب نمی‌داند گام بعدی چیست.',
    approach:
      'با طراحی استراتژی محتوا و مسیر وبینار مارکتینگ، مخاطب هدفمند وارد یک فرایند منظم برای شناخت تخصص شما و ثبت‌نام می‌شود.',
    recommendedService: 'webinar-marketing',
  },
  {
    id: 'institutes',
    label: 'آموزشگاه‌ها',
    headline: 'سامان‌دهی کمپین‌های جذب هنرجو و ایجاد هماهنگی میان محتوا، تبلیغات و فرایند ثبت‌نام.',
    challenge:
      'پراکندگی فعالیت‌های تبلیغاتی در کانال‌های مختلف باعث می‌شود شناخت دقیق اینکه کدام پیام مخاطب را جذب کرده دشوار باشد.',
    approach:
      'یک نقشه راه یکپارچه از معرفی دوره تا پیگیری ثبت‌نام‌کنندگان تدوین می‌کنم تا هر کمپین با هدف روشن اجرا و ارزیابی شود.',
    recommendedService: 'digital-strategy',
  },
  {
    id: 'online-stores',
    label: 'فروشگاه‌های آنلاین',
    headline: 'شناسایی موانع خرید و طراحی کمپین‌هایی متناسب با رفتار مشتریان فروشگاه.',
    challenge:
      'داشتن بازدید بدون تحلیل مسیر مشتری، اغلب به ترک سبد خرید و هدررفت بخشی از انرژی تبلیغاتی منجر می‌شود.',
    approach:
      'نقاط اصطکاک از آشنایی اولیه تا ثبت سفارش را بررسی می‌کنم و کمپین‌ها را بر اساس رفتار واقعی مخاطبان تنظیم می‌کنم.',
    recommendedService: 'digital-strategy',
  },
  {
    id: 'personal-brands',
    label: 'برندهای شخصی',
    headline: 'طراحی جایگاه برند شخصی و ایجاد ارتباط مؤثر با مخاطبانی که به تخصص شما نیاز دارند.',
    challenge:
      'حضور مداوم بدون زاویه دید متمایز و لحن یکپارچه، باعث می‌شود صدای یک متخصص در میان انبوه محتوا گم شود.',
    approach:
      'هویت محتوایی و ساختار حضور شما در شبکه‌های اجتماعی را طوری طراحی می‌کنم که اعتماد مخاطب به شکل طبیعی شکل بگیرد.',
    recommendedService: 'social-media-marketing',
  },
  {
    id: 'specialty-shops',
    label: 'فروشگاه‌های تخصصی',
    headline: 'معرفی دقیق ارزش محصولات تخصصی به مخاطبی که به‌دنبال انتخاب آگاهانه است.',
    challenge:
      'فروش محصولات تخصصی نیازمند آموزش، اعتمادسازی و توضیح درست تفاوت‌هاست؛ پیام‌های کلی تبلیغاتی پاسخگو نیستند.',
    approach:
      'با ترکیب تحلیل نیاز مشتری و تولید محتوای راهنمامحور، پل ارتباطی میان محصول تخصصی و تصمیم خرید ایجاد می‌کنم.',
    recommendedService: 'social-media-marketing',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'از کجا متوجه شوم کدام خدمت برای کسب‌وکارم مناسب است؟',
    answer:
      'لازم نیست از ابتدا دقیقاً بدانید کدام خدمت را انتخاب کنید. در فرم درخواست مشاوره می‌توانید گزینه «هنوز مطمئن نیستم» را انتخاب کنید تا پس از بررسی شرایط فعلی کسب‌وکار و هدف اصلی شما، مناسب‌ترین مسیر را پیشنهاد دهم.',
  },
  {
    id: 'faq-2',
    question: 'فرایند همکاری چگونه آغاز می‌شود؟',
    answer:
      'پس از ثبت درخواست مشاوره، موضوع و چالش اصلی کسب‌وکار شما در یک گفت‌وگوی اولیه بررسی می‌شود. سپس دامنه نیاز، مراحل پیشنهادی و ساختار همکاری به صورت شفاف مشخص می‌شود تا با دید روشن تصمیم بگیرید.',
  },
  {
    id: 'faq-3',
    question: 'قبل از شروع پروژه چه اطلاعاتی نیاز دارید؟',
    answer:
      'آشنایی کلی با محصولات یا خدمات، وضعیت فعلی حضور دیجیتال، مخاطبان هدف، مهم‌ترین چالش فعلی و اولویت‌های رشد شما در ماه‌های آینده، نقطه شروع مناسبی برای تحلیل اولیه است.',
  },
  {
    id: 'faq-4',
    question: 'نتایج کمپین‌ها چگونه ارزیابی می‌شوند؟',
    answer:
      'بر اساس هدف هر پروژه، شاخص‌های مرتبط از پیش تعریف می‌شوند؛ مانند کیفیت جذب مخاطب، رفتار کاربران در مسیر ثبت‌نام یا میزان تعامل مؤثر. نتایج به شکل گزارشی روشن و قابل فهم ارائه می‌شوند تا مبنای تصمیم‌گیری برای گام‌های بعدی باشند.',
  },
  {
    id: 'faq-5',
    question: 'آیا امکان دریافت مشاوره پیش از شروع همکاری وجود دارد؟',
    answer:
      'بله. هدف از جلسه مشاوره اولیه، شناخت وضعیت واقعی کسب‌وکار، پاسخ به ابهام‌های شما و بررسی این موضوع است که آیا همکاری می‌تواند ارزش معناداری برای پروژه شما ایجاد کند یا خیر.',
  },
  {
    id: 'faq-6',
    question: 'هزینه خدمات چگونه تعیین می‌شود؟',
    answer:
      'به دلیل تفاوت سطح نیاز، وسعت کمپین و مراحل اجرایی در هر کسب‌وکار، هزینه پس از بررسی دقیق دامنه پروژه تعیین می‌شود تا پیشنهاد ارائه شده کاملاً متناسب با شرایط واقعی کار شما باشد.',
  },
];

export const CONSULTATION_SERVICE_OPTIONS: {
  value: ConsultationServiceOption;
  label: string;
}[] = [
  { value: 'digital-strategy', label: 'استراتژی دیجیتال مارکتینگ' },
  { value: 'webinar-marketing', label: 'وبینار مارکتینگ' },
  { value: 'social-media-marketing', label: 'سوشال مدیا مارکتینگ' },
  { value: 'unsure', label: 'هنوز مطمئن نیستم' },
];

// نمونه‌کارهای نمایشی (Placeholder) — پس از دریافت پروژه‌های واقعی جایگزین شود.
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'case-strategy-shop',
    index: '۰۱',
    category: 'digital-strategy',
    categoryLabel: 'استراتژی دیجیتال',
    title: 'طراحی نقشه راه بازاریابی برای فروشگاه تخصصی',
    summary: 'بازنگری مسیر جذب تا ثبت سفارش و اولویت‌بندی کانال‌های تبلیغاتی.',
    sector: 'فروشگاه آنلاین تخصصی',
    challenge:
      'با وجود ترافیک تبلیغاتی، بخش بزرگی از مخاطبان بدون ثبت سفارش از صفحه خارج می‌شدند و اولویت بودجه میان کانال‌ها شفاف نبود.',
    strategy:
      'رفتار خریدار، نقاط اصطکاک صفحه محصول و پیام‌های رقبا تحلیل شد و یک نقشه راه یکپارچه از آشنایی اولیه تا پیگیری خرید طراحی گردید.',
    outcome:
      'ایجاد ساختار شفاف برای بودجه‌بندی، پیام‌رسانی متمایز و پایش دقیق مراحل تبدیل مشتری.',
    image: portfolioStrategyRoadmapImg,
    imageAlt: 'چیدمان معماری شیشه‌ای تیره نمایانگر نقشه راه و استراتژی بازاریابی دیجیتال',
  },
  {
    id: 'case-webinar-funnel',
    index: '۰۲',
    category: 'webinar-marketing',
    categoryLabel: 'وبینار مارکتینگ',
    title: 'ساخت مسیر جذب و ثبت‌نام وبینار آموزشی',
    summary: 'طراحی تجربه کامل پیش از رویداد، کمپین ثبت‌نام و پیگیری شرکت‌کنندگان.',
    sector: 'مجموعه آموزشی و مدرسین',
    challenge:
      'پراکندگی تبلیغات و نبود سناریوی پیگیری پس از ثبت‌نام باعث کاهش حضور واقعی در رویداد و از دست رفتن فرصت گفت‌وگوی فروش می‌شد.',
    strategy:
      'ساختار پیام صفحه ثبت‌نام، تقویم یادآوری هوشمند و جریان محتوای پس از وبینار متناسب با دغدغه‌های مخاطب هدف بازطراحی شد.',
    outcome:
      'هماهنگی میان جذب مخاطب، حضور در رویداد و انتقال منظم شرکت‌کنندگان به مرحله مشاوره و ثبت‌نام دوره.',
    image: portfolioWebinarFunnelImg,
    imageAlt: 'حلقه‌های شیشه‌ای مات هم‌مرکز نمایانگر ساختار قیف جذب و وبینار مارکتینگ',
  },
  {
    id: 'case-social-identity',
    index: '۰۳',
    category: 'social-media-marketing',
    categoryLabel: 'سوشال مدیا',
    title: 'بازآفرینی هویت محتوایی یک برند شخصی',
    summary: 'تدوین استراتژی محتوا، لحن برند و تقویم اجرایی برای رشد تعامل مؤثر.',
    sector: 'برند شخصی و تخصصی',
    challenge:
      'تولید محتوای مداوم بدون زاویه دید مشخص و انسجام بصری، مانع از تثبیت جایگاه تخصصی در ذهن مخاطب هدف شده بود.',
    strategy:
      'ستون‌های محتوایی بر اساس نیاز واقعی مخاطب، ساختار بصری یکپارچه و تقویم انتشار هدفمند با تمرکز بر اعتمادسازی تعریف شد.',
    outcome:
      'شکل‌گیری هویت رسانه‌ای منسجم، افزایش کیفیت تعامل و شفاف‌تر شدن مسیر درخواست همکاری از طریق شبکه‌های اجتماعی.',
    image: portfolioSocialIdentityImg,
    imageAlt: 'صفحات مینیمال سنگی و اکریلیک مات نمایانگر هویت بصری و محتوایی در شبکه‌های اجتماعی',
  },
];

// نظرات نمایشی (Placeholder) — پیش از انتشار نهایی با بازخورد واقعی مشتریان جایگزین شود.
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    quote:
      'پیش از شروع همکاری تصویر روشنی از مسیر جذب مخاطب نداشتیم. تحلیل دقیق ابتدای پروژه و پیگیری منظم کمپین باعث شد برای اولین بار تصمیم‌های بازاریابی را با آرامش و داده بگیریم.',
    author: 'سارا رضایی',
    role: 'مدرس و تولیدکننده دوره آنلاین',
    context: 'وبینار مارکتینگ',
  },
  {
    id: 'testimonial-2',
    quote:
      'نقطه قوت متین ترکیب نگاه بصری با فکر استراتژیک است. به‌جای پیشنهادهای کلی، دقیقاً روی نقاط اصطکاک فروشگاه دست گذاشت و نقشه راهی قابل اجرا ارائه داد.',
    author: 'امیرحسین مرادی',
    role: 'مدیر فروشگاه آنلاین تخصصی',
    context: 'استراتژی دیجیتال',
  },
  {
    id: 'testimonial-3',
    quote:
      'بعد از بازطراحی ساختار محتوا و تقویم انتشار، هویت رسانه‌ای مجموعه ما خیلی منسجم‌تر شد و مخاطبان ارتباط عمیق‌تری با پیام برند برقرار کردند.',
    author: 'مهسا کاظمی',
    role: 'مدیر مجموعه آموزشی',
    context: 'سوشال مدیا مارکتینگ',
  },
];

// راه‌های ارتباطی نمایشی (Placeholder) — پیش از انتشار نهایی با شماره و آدرس‌های واقعی متین عبادی جایگزین شود.
export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'phone',
    label: 'تماس تلفنی',
    value: '۰۹۱۲ ۰۰۰ ۰۰۰۰',
    href: 'tel:+989120000000',
    hint: 'گفت‌وگوی مستقیم درباره شرایط پروژه',
    isLtr: true,
  },
  {
    id: 'mail',
    label: 'ایمیل',
    value: 'info@matinebadi.ir',
    href: 'mailto:info@matinebadi.ir',
    hint: 'ارسال شرح پروژه یا پیشنهاد همکاری',
    isLtr: true,
  },
  {
    id: 'telegram',
    label: 'تلگرام',
    value: '@matinebadi_business',
    href: 'https://t.me/matinebadi_business',
    hint: 'پیام سریع و هماهنگی جلسه اولیه',
    isLtr: true,
    isExternal: true,
  },
  {
    id: 'whatsapp',
    label: 'واتساپ',
    value: 'گفت‌وگو در واتساپ',
    href: 'https://wa.me/989120000000',
    hint: 'ارسال پیام متنی یا صوتی',
    isExternal: true,
  },
  {
    id: 'instagram',
    label: 'اینستاگرام',
    value: '@matinebadi.ir',
    href: 'https://www.instagram.com/matinebadi.ir/',
    hint: 'مطالب آموزشی و نمونه تحلیل‌ها',
    isLtr: true,
    isExternal: true,
  },
  {
    id: 'linkedin',
    label: 'لینکدین',
    value: 'Matin Ebadi',
    href: 'https://linkedin.com/in/matinebadi',
    hint: 'ارتباط حرفه‌ای و سوابق همکاری',
    isLtr: true,
    isExternal: true,
  },
];
