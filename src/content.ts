import type { BiText } from './i18n'

export const BUSINESS = {
  companyEn: "FARMER'S FRIEND CO., LTD",
  nameEn: "Farmer's Friend Agri Business Group",
  shortNameEn: "Farmer's Friend",
  nameMy: 'တောင်သူမိတ်ဆွေ စိုက်ပျိုးရေးလုပ်ငန်းစု',
  shortNameMy: 'တောင်သူမိတ်ဆွေ',
  slogan: {
    my: 'ရွှေငွေတိုးလို့ ပြည့်ဖြိုးလျှံစေ တောင်သူမိတ်ဆွေ',
    en: 'Growing Golden Harvests & Prosperity Together — Farmer’s Friend',
  } as BiText,
  phonePrimaryDisplay: '09-40 8888 900',
  phonePrimaryHref: 'tel:+959408888900',
  phoneSecondaryDisplay: '09-40 8888 700',
  phoneSecondaryHref: 'tel:+959408888700',
  phoneDisplay: '09-40 8888 900',
  phoneHref: 'tel:+959408888900',
  email: 'agrorichworld.agri@gmail.com',
  facebookUrl: 'https://www.facebook.com/people/Farmers-Friend-Agri-Business-Group/61559115147735/',
  followersLabel: {
    my: 'Facebook တောင်သူအသိုင်းအဝိုင်း ၉,၁၀၀+ ဦး',
    en: '9.1K+ Active Myanmar Farmers on Facebook',
  } as BiText,
  address: {
    my: 'စံပယ်လမ်း၊ ရန်ကုန်မြို့၊ မြန်မာနိုင်ငံ',
    en: 'Sabal Street, Yangon, Myanmar',
  } as BiText,
  businessType: {
    my: 'စိုက်ပျိုးရေးသုံးပစ္စည်းများ ဖြန့်ဖြူးရောင်းချရေး',
    en: 'Agricultural Inputs & Supplies Distribution',
  } as BiText,
}

export const NAV_ITEMS: { id: string; label: BiText }[] = [
  { id: 'products', label: { my: 'ကုန်ပစ္စည်းများ', en: 'Products' } },
  { id: 'seasons', label: { my: 'ရာသီနှင့် ဉာဏ်စမ်း', en: 'Crop Guide' } },
  { id: 'distribution', label: { my: 'လက်ကားဖြန့်ဖြူးရေး', en: 'Wholesale' } },
  { id: 'faq', label: { my: 'မေးခွန်းများ', en: 'FAQ' } },
  { id: 'contact', label: { my: 'ဆက်သွယ်ရန်', en: 'Contact' } },
]

export const HERO_COPY = {
  eyebrow: {
    my: 'FARMER’S FRIEND CO., LTD • စံပယ်လမ်း၊ ရန်ကုန်',
    en: 'FARMER’S FRIEND CO., LTD • Sabal Street, Yangon',
  },
  titleLine1: {
    my: 'ရွှေငွေတိုးလို့',
    en: 'Rooted in Myanmar soil.',
  },
  titleLine2: {
    my: 'ပြည့်ဖြိုးလျှံစေ',
    en: 'Built for golden',
  },
  titleHighlight: {
    my: 'တောင်သူမိတ်ဆွေ',
    en: 'abundant harvests.',
  },
  subtitle: {
    my: 'ဟိုက်ပါဆိုးနစ် (Hyper Sonic) အပါအဝင် အရည်အသွေးစစ်မှန်သော မြေဩဇာ၊ သီးနှံကာကွယ်ဆေး၊ မျိုးစေ့နှင့် စိုက်ပျိုးရေးသုံးပစ္စည်းများကို တောင်သူဦးကြီးများနှင့် နယ်မြို့အရောင်းဆိုင်များထံ တိုက်ရိုက်ဖြန့်ဖြူးပေးနေပါသည်။',
    en: 'Featuring Hyper Sonic and verified fertilizers, crop protection, hybrid seeds, and agro-supplies distributed directly from Yangon to growers and township dealers nationwide.',
  },
  ctaPrimary: {
    my: 'ဖုန်းဆက် မှာယူရန်',
    en: 'Call / Viber Desk',
  },
  ctaSecondary: {
    my: 'ကုန်ပစ္စည်းများ ကြည့်ရန်',
    en: 'Explore Products',
  },
  cardBadge: {
    my: 'Facebook တောင်သူအသိုင်းအဝိုင်း ၉,၁၀၀+ ဦး',
    en: '9.1K+ Active Farmer Community',
  },
  cardCaption: {
    my: 'အပတ်စဉ် မိုးလေဝသခန့်မှန်းချက်၊ သီးနှံဗဟုသုတနှင့် ရာသီအလိုက် ကံစမ်းမဲအစီအစဉ်များဖြင့် တောင်သူများနှင့် အမြဲအတူရှိနေပါသည်။',
    en: 'Weekly farmer weather outlooks, crop Q&A tips, and seasonal customer reward campaigns active across Myanmar.',
  },
  trustPoints: [
    {
      label: { my: 'စစ်မှန်သော ကုန်ပစ္စည်း', en: 'Authentic Verified Stock' },
      detail: {
        my: 'ဟိုက်ပါဆိုးနစ် အပါအဝင် စံချိန်မီ စိုက်ပျိုးရေးသုံးပစ္စည်းများကို စိစစ်ဖြန့်ဖြူးပေးပါသည်။',
        en: 'Genuine Hyper Sonic nutrition, certified fertilizers, and sealed crop-protection inputs.',
      },
    },
    {
      label: { my: 'လက်ကားနှင့် လက်လီ နှစ်မျိုးလုံး', en: 'Agro-Dealer & Farm Direct' },
      detail: {
        my: 'နယ်မြို့ဆေးဆိုင်များအတွက် လက်ကားစျေးနှုန်းနှင့် တောင်သူတိုက်ရိုက် လက်လီဝန်ဆောင်မှု။',
        en: 'Dedicated wholesale dealer tiers plus friendly direct retail ordering from Yangon.',
      },
    },
    {
      label: { my: 'တစ်နိုင်ငံလုံး ကားဂိတ်ပို့ဆောင်ရေး', en: 'Nationwide Highway Dispatch' },
      detail: {
        my: 'ရန်ကုန်မှ တိုင်းနှင့်ပြည်နယ်အသီးသီးရှိ အဝေးပြေးကားဂိတ်များအရောက် စနစ်တကျ ပို့ဆောင်ပေးပါသည်။',
        en: 'Packed and dispatched daily from Sabal Street, Yangon to highway cargo gates nationwide.',
      },
    },
  ],
}

export type CategoryKey = 'all' | 'foliar' | 'fertilizer' | 'protection' | 'seeds' | 'equipment'

export const PRODUCT_CATEGORIES: { key: CategoryKey; label: BiText }[] = [
  { key: 'all', label: { my: 'အားလုံး', en: 'All Inputs' } },
  { key: 'foliar', label: { my: 'ဟိုက်ပါဆိုးနစ်နှင့် အားဆေး', en: 'Hyper Sonic & Foliar' } },
  { key: 'fertilizer', label: { my: 'မြေဩဇာများ', en: 'Fertilizers' } },
  { key: 'protection', label: { my: 'ပိုးနှင့်မှိုကာကွယ်ဆေး', en: 'Crop Protection' } },
  { key: 'seeds', label: { my: 'မျိုးစေ့များ', en: 'Seeds' } },
  { key: 'equipment', label: { my: 'စိုက်ခင်းသုံးပစ္စည်း', en: 'Farm Supplies' } },
]

export interface ProductLine {
  id: string
  category: Exclude<CategoryKey, 'all'>
  title: BiText
  meta: BiText
  status: BiText
  description: BiText
  tags: BiText[]
  colSpan?: number
  featured?: boolean
}

export const PRODUCT_LINES: ProductLine[] = [
  {
    id: 'hyper-sonic',
    category: 'foliar',
    title: {
      my: 'ဟိုက်ပါဆိုးနစ် (Hyper Sonic) သီးနှံအားတိုးဆေးရည်',
      en: 'Hyper Sonic — Flagship Liquid Crop Nutrition',
    },
    meta: { my: 'တောင်သူမိတ်ဆွေ အထူးထုတ်ကုန်', en: 'FLAGSHIP SIGNATURE LINE' },
    status: { my: 'အရောင်းရဆုံး', en: 'Best Seller' },
    description: {
      my: 'တောင်သူဦးကြီးများ အထူးယုံကြည်အားထားရသည့် ဟိုက်ပါဆိုးနစ် (အစိမ်းဘူးနှင့် လိမ္မော်နီဘူး) — အပင်ကြီးထွားမှု၊ အပွင့်အသီးတင်နှုန်းနှင့် အနှံအစေ့ပြည့်ဝမှုကို သိသိသာသာ မြှင့်တင်ပေးပြီး ရာသီအလိုက် ကျေးဇူးတုံ့ပြန် ကံစမ်းမဲအစီအစဉ်များလည်း ပါဝင်ပါသည်။',
      en: 'Our signature dual-formula liquid plant booster (Green & Orange-Red variants) trusted by growers nationwide for vigorous canopy growth, flowering, and grain fill—backed by our seasonal instant-win customer promos.',
    },
    tags: [
      { my: 'ဟိုက်ပါဆိုးနစ်', en: 'Hyper Sonic' },
      { my: 'အပွင့်အသီးအားကောင်း', en: 'High Yield' },
      { my: 'ကံစမ်းမဲအစီအစဉ်', en: 'Promo Eligible' },
    ],
    colSpan: 2,
    featured: true,
  },
  {
    id: 'crop-protection',
    category: 'protection',
    title: {
      my: 'ပိုးသတ်ဆေး၊ မှိုသတ်ဆေးနှင့် ပေါင်းသတ်ဆေး',
      en: 'Insecticides, Fungicides & Herbicides',
    },
    meta: { my: 'သီးနှံကာကွယ်ရေး', en: 'CROP DEFENSE' },
    status: { my: 'စစ်မှန်မှုအာမခံ', en: 'Certified' },
    description: {
      my: 'ဆစ်ပိုး၊ ဖြုတ်ပိုး၊ ရွက်ခြောက်ရောဂါနှင့် ပေါင်းမြက်ပြဿနာများကို ထိရောက်စွာ ကာကွယ်နှိမ်နင်းနိုင်သော စိတ်ချရသည့် ဆေးဝါးအမျိုးမျိုး။',
      en: 'Targeted defense against stem borers, planthoppers, blast fungus, and weeds with clear, safe field-use dosage guidance.',
    },
    tags: [
      { my: 'ပိုးမွှားကာကွယ်', en: 'Pest Control' },
      { my: 'မှိုရောဂါ', en: 'Disease Care' },
    ],
    colSpan: 1,
  },
  {
    id: 'quality-seeds',
    category: 'seeds',
    title: {
      my: 'အပင်ပေါက်နှုန်းမြင့် မျိုးစေ့များ',
      en: 'High-Germination Hybrid & Crop Seeds',
    },
    meta: { my: 'ပဲ • နှမ်း • ပြောင်း • ဟင်းသီးဟင်းရွက်', en: 'PULSES • MAIZE • VEG' },
    status: { my: 'ရာသီသစ်ရောက်ရှိ', en: 'Fresh Lot' },
    description: {
      my: 'ရာသီဥတုဒဏ်ခံနိုင်ပြီး အထွက်နှုန်းမြင့်မားသော ပြောင်း၊ နှမ်း၊ ပဲမျိုးစုံနှင့် စီးပွားဖြစ် ဟင်းသီးဟင်းရွက် မျိုးစေ့ကောင်းများ။',
      en: 'Climate-resilient hybrid maize, sesame, pulses, and commercial vegetable seed lots stored for dependable field germination.',
    },
    tags: [
      { my: 'အထွက်တိုးမျိုး', en: 'High Yield' },
      { my: 'မျိုးသန့်', en: 'Pure Seed' },
    ],
    colSpan: 1,
  },
  {
    id: 'compound-fertilizers',
    category: 'fertilizer',
    title: {
      my: 'ကွန်ပေါင်းမြေဩဇာနှင့် အခြေခံမြေဩဇာများ',
      en: 'Compound NPK & Base Fertilizers',
    },
    meta: { my: 'NPK • ယူရီးယား • တီစူပါ', en: 'NPK • UREA • TSP' },
    status: { my: 'လက်ကားစျေး', en: 'Bulk Rates' },
    description: {
      my: 'မိုးစပါး၊ နွေစပါးနှင့် ယာသီးနှံများအတွက် အမြစ်ပွားနှုန်းကောင်းမွန်စေပြီး အပင်ကြီးထွားမှု ညီညာစေသည့် စံချိန်မီ မြေဩဇာအမျိုးမျိုးကို လက်ကား/လက်လီ ဖြန့်ဖြူးပေးပါသည်။',
      en: 'Balanced granular NPK blends, urea, and phosphorus nutrition tailored for Myanmar paddy deltas and upland farms—from single bags to truckloads.',
    },
    tags: [
      { my: 'မိုးစပါး', en: 'Monsoon Paddy' },
      { my: 'နွေစပါး', en: 'Summer Paddy' },
      { my: 'မြေဆီအားဖြည့်', en: 'Soil Fertility' },
    ],
    colSpan: 2,
  },
  {
    id: 'farm-equipment',
    category: 'equipment',
    title: {
      my: 'ဆေးဖျန်းပုံး၊ ပလတ်စတစ်မြေဖုံးစနှင့် စိုက်ခင်းသုံးပစ္စည်း',
      en: 'Sprayers, Mulch Film & Field Tools',
    },
    meta: { my: 'စိုက်ခင်းသုံးကိရိယာ', en: 'HARDWARE & TOOLS' },
    status: { my: 'အသင့်ရှိ', en: 'In Stock' },
    description: {
      my: 'ဘက်ထရီဆေးဖျန်းပုံးများ၊ မြေဖုံးစများ၊ ပျိုးအိတ်များနှင့် ရေသွင်းစနစ်ဆက်စပ်ပစ္စည်းများကို တစ်နေရာတည်းတွင် စုံလင်စွာ မှာယူနိုင်ပါသည်။',
      en: 'Battery knapsack sprayers, agricultural mulch films, nursery trays, and irrigation fittings stocked for single-invoice procurement.',
    },
    tags: [
      { my: 'ဆေးဖျန်းပုံး', en: 'Sprayers' },
      { my: 'ပျိုးအိတ်', en: 'Nursery' },
    ],
    colSpan: 1,
  },
  {
    id: 'dealer-packages',
    category: 'fertilizer',
    title: {
      my: 'နယ်မြို့စိုက်ပျိုးရေးဆေးဆိုင်များအတွက် လက်ကားကိုယ်စားလှယ် အစီအစဉ်',
      en: 'Township Agro-Dealer Wholesale Program',
    },
    meta: { my: 'B2B ကိုယ်စားလှယ်', en: 'B2B PARTNER TIER' },
    status: { my: 'လက်ကားအထူး', en: 'B2B Priority' },
    description: {
      my: 'ဧရာဝတီ၊ ပဲခူး၊ မန္တလေး၊ မကွေးနှင့် ရှမ်းပြည်နယ်ရှိ စိုက်ပျိုးရေးဆေးဆိုင်များအတွက် ဟိုက်ပါဆိုးနစ်နှင့် ကုန်ပစ္စည်းစုံလင်စွာကို အထူးလက်ကားနှုန်းထားဖြင့် ကားဂိတ်အရောက် ပို့ဆောင်ပေးပါသည်။',
      en: 'Wholesale price sheets, consolidated multi-item packing, and fast highway cargo dispatch serving Ayeyarwady, Bago, Mandalay, Magway, and Shan State.',
    },
    tags: [
      { my: 'နယ်ကားဂိတ်ပို့', en: 'Cargo Dispatch' },
      { my: 'ကိုယ်စားလှယ်စျေး', en: 'Dealer Rates' },
    ],
    colSpan: 2,
  },
]

export const SEASON_PROGRAMS = [
  {
    id: 'monsoon-paddy',
    tab: { my: 'မိုးစပါး', en: 'Monsoon Paddy' },
    window: { my: 'ဇွန် – အောက်တိုဘာ', en: 'Jun – Oct' },
    headline: {
      my: 'မိုးစပါး ပင်ပွားကောင်းပြီး ရောဂါဒဏ်ခံနိုင်ရန်',
      en: 'Strong Tillering & Blast Protection for Monsoon Rice',
    },
    summary: {
      my: 'မိုးများသည့်ရာသီတွင် မှိုရောဂါနှင့် ရွက်ခြောက်ရောဂါ မဖြစ်ပွားစေရန် အခြေခံမြေဩဇာ၊ ဟိုက်ပါဆိုးနစ် အပင်အားတိုးဆေးနှင့် ကြိုတင်ကာကွယ်မှိုသတ်ဆေးများကို အချိန်ကိုက် တွဲဖက်အသုံးပြုနိုင်ပါသည်။',
      en: 'Heavy monsoon moisture increases blast and sheath blight risk. Pair balanced basal NPK with Hyper Sonic foliar nutrition and preventive fungicides.',
    },
    checklist: [
      { my: 'မြေပြင်ချိန် အခြေခံကွန်ပေါင်းနှင့် ဇင့်အာဟာရ', en: 'Basal NPK + Zinc nutrition at land preparation' },
      { my: 'ပင်ပွားချိန် ပေါင်းထိန်းချုပ်ရေးနှင့် ယူရီးယားအချိုးကျထည့်သွင်းခြင်း', en: 'Early weed control & split nitrogen at active tillering' },
      { my: 'မှို့ကပ်ချိန် မှိုသတ်ဆေးနှင့် ဟိုက်ပါဆိုးနစ် အနှံပြည့်အားဆေး', en: 'Preventive fungicide & Hyper Sonic foliar at booting stage' },
    ],
  },
  {
    id: 'winter-pulses',
    tab: { my: 'ပဲမျိုးစုံနှင့် နှမ်း', en: 'Pulses & Sesame' },
    window: { my: 'နိုဝင်ဘာ – ဖေဖော်ဝါရီ', en: 'Nov – Feb' },
    headline: {
      my: 'မတ်ပဲ၊ ပဲတီစိမ်းနှင့် နှမ်း အသီးအတောင့်ပြည့်ဝစေရန်',
      en: 'Uniform Flowering & Pod Fill for Pulses & Sesame',
    },
    summary: {
      my: 'ဆောင်းသီးနှံ ပဲမျိုးစုံအတွက် အမြစ်ဖုအားကောင်းဆေး၊ စုပ်စားပိုးကာကွယ်ဆေးနှင့် ပန်းပွင့်ချိန် ဗိုရွန်/ကယ်လ်စီယမ် အရွက်ဖျန်းဆေးများဖြင့် အသီးတင်နှုန်း မြှင့်တင်ပေးပါသည်။',
      en: 'Maximize export-grade pod weight in dry-season pulses with root-nodule support, sucking-pest protection, and boron-calcium flowering sprays.',
    },
    checklist: [
      { my: 'မျိုးစေ့လူးနယ်ဆေးဖြင့် အမြစ်ပုပ်ရောဂါ ကြိုတင်ကာကွယ်ခြင်း', en: 'Seed treatment for early damping-off & root vigor' },
      { my: 'စုပ်စားပိုးနှင့် ရွက်လိပ်ပိုး ကာကွယ်ရေး', en: 'Targeted sucking-pest & pod-borer management' },
      { my: 'ပန်းပွင့်ချိန် ဗိုရွန်နှင့် အသီးတင်အားဆေး', en: 'Boron + calcium foliar boost at flower initiation' },
    ],
  },
  {
    id: 'horticulture',
    tab: { my: 'ဟင်းသီးဟင်းရွက်', en: 'Vegetables & Fruit' },
    window: { my: 'တစ်နှစ်ပတ်လုံး', en: 'Year-Round' },
    headline: {
      my: 'စီးပွားဖြစ် ခြံထွက်သီးနှံများ အရောင်အဆင်းနှင့် အရည်အသွေးကောင်းစေရန်',
      en: 'Market-Grade Color, Shelf Life & Yield for Gardens',
    },
    summary: {
      my: 'ငရုတ်၊ ခရမ်းချဉ်၊ ဖရဲ၊ ဂေါ်ဖီနှင့် နှစ်ရှည်သီးပင်များအတွက် ရေပျော်မြေဩဇာ၊ မြေဖုံးစနှင့် ဟိုက်ပါဆိုးနစ် အာဟာရစုံ အရွက်ဖျန်းဆေးများ စုံလင်စွာ ရရှိနိုင်ပါသည်။',
      en: 'Water-soluble fertilizers, mulch film, high-germination vegetable seeds, and Hyper Sonic boosters crafted for high-value market produce.',
    },
    checklist: [
      { my: 'ပျိုးပင်သန်စွမ်းရန် ပျိုးအိတ်နှင့် အမြစ်ပွားအားဆေး', en: 'Nursery trays & rooting stimulants for vigorous transplants' },
      { my: 'ရေပျော်မြေဩဇာနှင့် မြေဆီလွှာ pH ထိန်းညှိဆေး', en: 'Water-soluble NPK & soil conditioners for steady uptake' },
      { my: 'အသီးအရည်အသွေးကောင်းရန် ကယ်လ်စီယမ်နှင့် ပိုတက်စီယမ်', en: 'Calcium & potassium finish for firm, transport-ready fruit' },
    ],
  },
]

// Inspired by Farmer's Friend's real Facebook "ဦးကြီးတို့... ဖြေကြည့်ပါ" interactive farmer quizzes
export const FARMER_QUIZ = {
  eyebrow: { my: 'ဦးကြီးတို့... ဖြေကြည့်ပါ', en: 'INTERACTIVE FARMER QUIZ' },
  question: {
    my: 'စပါးပင် မှို့ကပ်ချိန်နှင့် အနှံထွက်ချိန်တွင် အစေ့အဆန်ပြည့်ဝပြီး အထွက်တိုးစေရန် အရေးအကြီးဆုံး အာဟာရမှာ အဘယ်နည်း။',
    en: 'During paddy booting and heading stage, which nutrient boost is most critical for heavy, fully filled grains?',
  },
  options: [
    {
      id: 'a',
      label: { my: 'ပိုတက်စီယမ်နှင့် အနည်းလိုအာဟာရစုံ (K + Micronutrients)', en: 'Potassium & Chelated Micronutrients' },
      correct: true,
      explanation: {
        my: 'မှန်ပါသည်! မှို့ကပ်ချိန်တွင် ပိုတက်စီယမ်နှင့် အရွက်ဖျန်းအာဟာရစုံ (ဟိုက်ပါဆိုးနစ်) တွဲဖက်အသုံးပြုခြင်းဖြင့် အနှံရှည်ပြီး အစေ့အဆန်ပြည့်ဝစေပါသည်။',
        en: 'Correct! Potassium paired with complete foliar micronutrients (such as Hyper Sonic) maximizes grain filling, panicle weight, and lodging resistance.',
      },
    },
    {
      id: 'b',
      label: { my: 'ယူရီးယား (နိုက်ထရိုဂျင်) တစ်မျိုးတည်း အလွန်အကျွံထည့်ခြင်း', en: 'Heavy excess Urea (Nitrogen) alone' },
      correct: false,
      explanation: {
        my: 'မှို့ကပ်ချိန်တွင် ယူရီးယားအလွန်အကျွံထည့်ပါက အပင်ယိုင်လဲလွယ်ပြီး မှိုရောဂါနှင့် ဖြုတ်ပိုးကျရောက်နိုင်ခြေ များစေပါသည်။ ပိုတက်စီယမ်နှင့် အာဟာရစုံ တွဲဖက်အသုံးပြုသင့်ပါသည်။',
        en: 'Excess urea at booting causes soft lush stems prone to lodging, blast fungus, and planthoppers. Switch to balanced potassium & foliar micronutrients instead.',
      },
    },
  ],
}

export const WHOLESALE_STEPS = [
  {
    step: '01',
    title: { my: 'ဖုန်း သို့မဟုတ် Viber ဖြင့် စာရင်းပေးပို့ပါ', en: 'Send Your List by Phone or Viber' },
    desc: {
      my: '09-40 8888 700 သို့မဟုတ် 09-40 8888 900 သို့ လိုအပ်သော မြေဩဇာ၊ ဟိုက်ပါဆိုးနစ်နှင့် ဆေးဝါးစာရင်းကို တိုက်ရိုက်ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။',
      en: 'Call or Viber 09-40 8888 700 or 09-40 8888 900 with your required input list or acreage for a fast same-day quote.',
    },
  },
  {
    step: '02',
    title: { my: 'စျေးနှုန်းနှင့် ကုန်ပစ္စည်းအသေးစိတ် အတည်ပြုပါ', en: 'Confirm Live Rates & Stock' },
    desc: {
      my: 'လက်လီ သို့မဟုတ် ကိုယ်စားလှယ်လက်ကား စျေးနှုန်းများနှင့် သုံးစွဲနည်းအကြံပြုချက်များကို ရှင်းလင်းစွာ ပြန်လည်အကြောင်းကြားပေးပါသည်။',
      en: 'Receive transparent wholesale or retail pricing plus authentic batch confirmation and crop application guidance.',
    },
  },
  {
    step: '03',
    title: { my: 'ရန်ကုန်မှ နယ်မြို့အရောက် အမြန်ပို့ဆောင်ပေးသည်', en: 'Yangon Pickup or Highway Dispatch' },
    desc: {
      my: 'စံပယ်လမ်း၊ ရန်ကုန်ရုံးတွင် လာယူနိုင်သလို နယ်မြို့များအတွက် စိတ်ချရသော အဝေးပြေးကားဂိတ်များမှတစ်ဆင့် စနစ်တကျ ပို့ဆောင်ပေးပါသည်။',
      en: 'Collect from Sabal Street, Yangon or get securely sealed orders dropped at your preferred highway cargo gate.',
    },
  },
]

export const FAQ_ITEMS = [
  {
    id: 'wholesale-min',
    question: {
      my: 'လက်ကားဝယ်ယူလိုသော နယ်မြို့အရောင်းဆိုင်များအတွက် အထူးစျေးနှုန်း ရှိပါသလား။',
      en: 'Do you offer wholesale pricing for township agro-dealers and bulk farms?',
    },
    answer: {
      my: 'ရှိပါသည်။ နယ်မြို့စိုက်ပျိုးရေးဆေးဆိုင်များနှင့် ဧကများစွာစိုက်ပျိုးသော တောင်သူကြီးများအတွက် အထူးလက်ကားစျေးနှုန်းဖြင့် ဖြန့်ဖြူးပေးနေပါသည်။ 09-40 8888 700 နှင့် 09-40 8888 900 သို့ ဆက်သွယ်ပြီး နေ့စဉ်ပေါက်စျေး မေးမြန်းနိုင်ပါသည်။',
      en: 'Yes. We provide tiered wholesale pricing for agro-dealers and commercial farms. Contact 09-40 8888 700 or 09-40 8888 900 via phone or Viber for current dealer sheets.',
    },
    tag: { my: 'လက်ကားစျေး', en: 'Wholesale' },
  },
  {
    id: 'delivery-regions',
    question: {
      my: 'ရန်ကုန်ပြင်ပ အခြားတိုင်းနှင့် ပြည်နယ်များသို့ ပို့ဆောင်ပေးပါသလား။',
      en: 'Can you deliver outside Yangon to other regions and states?',
    },
    answer: {
      my: 'ပို့ဆောင်ပေးပါသည်။ ဧရာဝတီ၊ ပဲခူး၊ မန္တလေး၊ မကွေး၊ စစ်ကိုင်း၊ မွန်နှင့် ရှမ်းပြည်နယ်တို့အပါအဝင် မြန်မာနိုင်ငံအနှံ့သို့ ရန်ကုန်အဝေးပြေးကားဂိတ်များမှတစ်ဆင့် စနစ်တကျ ထုပ်ပိုးပို့ဆောင်ပေးလျက်ရှိပါသည်။',
      en: 'Yes. We pack and dispatch daily via Yangon highway cargo terminals to Ayeyarwady, Bago, Mandalay, Magway, Sagaing, Mon, and Shan State.',
    },
    tag: { my: 'ပို့ဆောင်ရေး', en: 'Delivery' },
  },
  {
    id: 'hypersonic-promo',
    question: {
      my: 'ဟိုက်ပါဆိုးနစ် (Hyper Sonic) နှင့် ရာသီအလိုက် ကံစမ်းမဲအစီအစဉ်များကို မည်သို့သိရှိနိုင်မလဲ။',
      en: 'How can I stay updated on Hyper Sonic promos and weekly farmer weather alerts?',
    },
    answer: {
      my: 'တောင်သူမိတ်ဆွေ တရားဝင် Facebook စာမျက်နှာတွင် အပတ်စဉ် မိုးလေဝသခန့်မှန်းချက်များ၊ သီးနှံဉာဏ်စမ်းမေးခွန်းများနှင့် ဟိုက်ပါဆိုးနစ် ကံစမ်းမဲအစီအစဉ်များကို အမြဲတင်ပေးလျက်ရှိပါသည်။',
      en: 'Follow our official Farmer’s Friend Agri Business Group Facebook page (9.1K+ followers) for weekly weather forecasts, farmer quizzes, and active Hyper Sonic reward campaigns.',
    },
    tag: { my: 'အစီအစဉ်', en: 'Community' },
  },
  {
    id: 'crop-advice',
    question: {
      my: 'မိမိစိုက်ခင်းနှင့် ကိုက်ညီမည့် ဆေးနှင့်မြေဩဇာကို တိုင်ပင်မေးမြန်းနိုင်ပါသလား။',
      en: 'Can I ask for guidance on which fertilizer or spray fits my crop stage?',
    },
    answer: {
      my: 'မေးမြန်းနိုင်ပါသည်။ စိုက်ပျိုးထားသော သီးနှံအမျိုးအစား၊ အပင်သက်တမ်းနှင့် ပိုးမွှား/ရောဂါလက္ခဏာများကို ဖုန်း သို့မဟုတ် Facebook မှတစ်ဆင့် ပေးပို့တိုင်ပင်နိုင်ပါသည်။',
      en: 'Absolutely. Share your crop type, growth stage, and any symptoms via phone, Viber, or our Facebook page and our agronomy team will guide you.',
    },
    tag: { my: 'အကြံပြုချက်', en: 'Advisory' },
  },
  {
    id: 'retail-orders',
    question: {
      my: 'တောင်သူတစ်ဦးချင်း လက်လီအနည်းငယ်လည်း ဝယ်ယူလို့ရပါသလား။',
      en: 'Are small retail orders for individual farmers welcome?',
    },
    answer: {
      my: 'ရပါသည်။ လက်ကားအပြင် တောင်သူဦးကြီးများ တိုက်ရိုက်အသုံးပြုရန် လက်လီအရေအတွက်ဖြင့်လည်း စံပယ်လမ်း၊ ရန်ကုန်ရုံးတွင် ဝယ်ယူနိုင်သလို ဖုန်းဖြင့်မှာယူနိုင်ပါသည်။',
      en: 'Yes—both individual farmers and township dealers are welcome. Visit us on Sabal Street in Yangon or call 09-40 8888 700 / 09-40 8888 900.',
    },
    tag: { my: 'လက်လီ', en: 'Retail' },
  },
]
