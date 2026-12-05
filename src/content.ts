import type { BiText } from './i18n'

export const BUSINESS = {
  companyEn: "Farmer's Friend Co., Ltd",
  pageNameEn: "Farmer's Friend Agri Business Group",
  shortNameEn: "Farmer's Friend",
  nameMy: 'တောင်သူမိတ်ဆွေ စိုက်ပျိုးရေးလုပ်ငန်းစု',
  shortNameMy: 'တောင်သူမိတ်ဆွေ',
  slogan: {
    my: 'ရွှေငွေတိုးလို့ ပြည့်ဖြိုးလျှံစေ တောင်သူမိတ်ဆွေ',
    en: 'Growing abundant harvests across Myanmar',
  } as BiText,
  phonePrimaryDisplay: '09-40 8888 900',
  phonePrimaryHref: 'tel:+959408888900',
  phoneSecondaryDisplay: '09-40 8888 700',
  phoneSecondaryHref: 'tel:+959408888700',
  email: 'agrorichworld.agri@gmail.com',
  facebookUrl: 'https://www.facebook.com/people/Farmers-Friend-Agri-Business-Group/61559115147735/',
  address: {
    my: 'စံပယ်လမ်း၊ ရန်ကုန်မြို့',
    en: 'Sabal Street, Yangon, Myanmar',
  } as BiText,
  businessType: {
    my: 'စိုက်ပျိုးရေးသုံးပစ္စည်းများ ဖြန့်ဖြူးရောင်းချရေး',
    en: 'Agricultural inputs distribution',
  } as BiText,
}

export const NAV_ITEMS: { id: string; label: BiText }[] = [
  { id: 'overview', label: { my: 'လုပ်ငန်းအကြောင်း', en: 'Approach' } },
  { id: 'showcase', label: { my: 'ဟိုက်ပါဆိုးနစ်', en: 'Hyper Sonic' } },
  { id: 'products', label: { my: 'ကုန်ပစ္စည်းများ', en: 'Catalog' } },
  { id: 'seasons', label: { my: 'ရာသီနှင့် ဉာဏ်စမ်း', en: 'Field Notes' } },
  { id: 'contact', label: { my: 'ဆက်သွယ်ရန်', en: 'Contact' } },
]

export const HERO_COPY = {
  lines: [
    { my: 'ရွှေငွေတိုးလို့', en: 'Rooted in' },
    { my: 'ပြည့်ဖြိုးလျှံစေ', en: 'Myanmar soil.' },
    { my: 'တောင်သူမိတ်ဆွေ', en: 'Built to harvest.' },
  ] as BiText[],
  lead: {
    my: 'ဟိုက်ပါဆိုးနစ်နှင့် စစ်မှန်သော စိုက်ပျိုးရေးသုံးပစ္စည်းများကို တစ်နိုင်ငံလုံးသို့ တိုက်ရိုက်ဖြန့်ဖြူးပေးနေပါသည်။',
    en: 'Hyper Sonic nutrition, verified fertilizers, seeds, and crop protection dispatched directly from Sabal Street, Yangon.',
  } as BiText,
  primaryCta: {
    my: 'ဖုန်းဆက် မှာယူမည်',
    en: 'Order via desk',
  } as BiText,
  secondaryCta: {
    my: 'ကုန်ပစ္စည်းများ ကြည့်မည်',
    en: 'Browse catalog',
  } as BiText,
}

export const DIORAMA_COPY = {
  kicker: {
    my: 'စံပယ်လမ်း၊ ရန်ကုန်မှ တစ်နိုင်ငံလုံးသို့',
    en: 'From Sabal Street to every delta and highland',
  } as BiText,
  headlineLine1: {
    my: 'မြေဆီမှ အနှံပြည့်သည်အထိ',
    en: 'From living soil',
  } as BiText,
  headlineLine2: {
    my: 'တောင်သူနှင့်အတူ',
    en: 'to heavy grain.',
  } as BiText,
  manifestoSegments: [
    {
      my: 'တောင်သူဦးကြီးတစ်ဦးချင်းစီ၏ စိုက်ခင်းများ အထွက်နှုန်းတိုးတက်စေရန်',
      en: 'Every harvest begins with dependable inputs and clear field timing.',
    },
    {
      my: 'ဟိုက်ပါဆိုးနစ် အားတိုးဆေးရည်၊ စံချိန်မီ မြေဩဇာ၊ မျိုးစေ့နှင့် ပိုးသတ်ဆေးများကို',
      en: 'We supply sealed Hyper Sonic foliar nutrition, compound NPK, hybrid seeds, and crop care',
    },
    {
      my: 'နယ်မြို့ဆေးဆိုင်များနှင့် တောင်သူတိုက်ရိုက် လက်လီလက်ကား စနစ်တကျ ဖြန့်ဖြူးပေးနေပါသည်။',
      en: 'at both wholesale dealer rates and direct farm quantities with daily highway dispatch.',
    },
  ] as BiText[],
  pillars: [
    {
      title: { my: 'စစ်မှန်သော ကုန်ပစ္စည်း', en: 'Verified stock' },
      body: {
        my: 'ဟိုက်ပါဆိုးနစ် အပါအဝင် စံချိန်မီ စိုက်ပျိုးရေးသုံးပစ္စည်းများကို စိစစ်ဖြန့်ဖြူးပေးပါသည်။',
        en: 'Authentic sealed batches of Hyper Sonic, fertilizers, seeds, and crop protection.',
      },
    },
    {
      title: { my: 'လက်ကားနှင့် လက်လီ', en: 'Dealer and farm direct' },
      body: {
        my: 'နယ်မြို့ဆေးဆိုင်များအတွက် လက်ကားစျေးနှုန်းနှင့် တောင်သူတိုက်ရိုက် လက်လီဝန်ဆောင်မှု။',
        en: 'Wholesale sheets for township agro-dealers alongside single-farm orders.',
      },
    },
    {
      title: { my: 'Facebook အသိုင်းအဝိုင်း ၉,၁၀၀+', en: '9,100+ active growers' },
      body: {
        my: 'အပတ်စဉ် မိုးလေဝသခန့်မှန်းချက်၊ သီးနှံဉာဏ်စမ်းနှင့် ကံစမ်းမဲအစီအစဉ်များ မျှဝေပေးနေပါသည်။',
        en: 'Weekly Myanmar weather outlooks, crop quizzes, and seasonal customer rewards.',
      },
    },
  ],
}

export interface CinemaChapter {
  id: string
  image: string
  isMacro?: boolean
  label: BiText
  title: BiText
  body: BiText
  detail: BiText
}

export const CINEMA_CHAPTERS: CinemaChapter[] = [
  {
    id: 'hyper-sonic',
    image: './images/botanical-spotlight.jpg',
    isMacro: true,
    label: { my: 'အထူးထုတ်ကုန်', en: 'Signature line' },
    title: {
      my: 'ဟိုက်ပါဆိုးနစ် သီးနှံအားတိုးဆေးရည်',
      en: 'Hyper Sonic liquid nutrition',
    },
    body: {
      my: 'အစိမ်းဘူးနှင့် လိမ္မော်နီဘူး နှစ်မျိုးလုံးဖြင့် အပင်ကြီးထွားမှု၊ အပွင့်အသီးတင်နှုန်းနှင့် အနှံအစေ့ပြည့်ဝမှုကို အားဖြည့်ပေးပါသည်။',
      en: 'Dual green and orange-red formulations engineered for rapid canopy vigor, strong flowering, and heavier grain fill.',
    },
    detail: {
      my: 'ရာသီအလိုက် ကျေးဇူးတုံ့ပြန် ကံစမ်းမဲအစီအစဉ်များ ပါဝင်ပါသည်။',
      en: 'Eligible for seasonal Farmer’s Friend instant-win grower campaigns.',
    },
  },
  {
    id: 'field-agronomy',
    image: './images/agronomy-care.jpg',
    label: { my: 'စိုက်ခင်းအကြံပြုချက်', en: 'Field agronomy' },
    title: {
      my: 'သီးနှံအဆင့်အလိုက် မှန်ကန်သော ဆေးညွှန်း',
      en: 'Measured care at every growth stage',
    },
    body: {
      my: 'စပါး၊ ပဲမျိုးစုံ၊ နှမ်း၊ ပြောင်းနှင့် ဟင်းသီးဟင်းရွက်များအတွက် မြေပြင်ချိန်မှ ရိတ်သိမ်းချိန်အထိ လိုအပ်သောအာဟာရနှင့် ပိုးမွှားကာကွယ်ရေးကို အကြံပြုပေးပါသည်။',
      en: 'From basal paddy preparation to booting sprays and dry-season pulse pods, our team helps match dosage to your exact crop stage.',
    },
    detail: {
      my: 'အပတ်စဉ် မိုးလေဝသခန့်မှန်းချက်များကို Facebook စာမျက်နှာတွင် တင်ပေးလျက်ရှိသည်။',
      en: 'Backed by weekly township weather advisories on our official Facebook page.',
    },
  },
  {
    id: 'nationwide-dispatch',
    image: './images/supply-harvest.jpg',
    label: { my: 'တစ်နိုင်ငံလုံး ဖြန့်ဖြူးရေး', en: 'Yangon dispatch' },
    title: {
      my: 'စံပယ်လမ်းမှ အဝေးပြေးကားဂိတ်များအရောက်',
      en: 'Packed in Yangon, dispatched nationwide',
    },
    body: {
      my: 'ဧရာဝတီ၊ ပဲခူး၊ မန္တလေး၊ မကွေး၊ စစ်ကိုင်း၊ မွန်နှင့် ရှမ်းပြည်နယ်တို့ရှိ နယ်မြို့ဆေးဆိုင်များနှင့် တောင်သူများထံ နေ့စဉ် စနစ်တကျ ပို့ဆောင်ပေးပါသည်။',
      en: 'Consolidated single-invoice packing for agro-dealers and farms across Ayeyarwady, Bago, Mandalay, Magway, Sagaing, Mon, and Shan State.',
    },
    detail: {
      my: 'စံပယ်လမ်း၊ ရန်ကုန်ရုံးတွင်လည်း ကိုယ်တိုင်လာရောက် ဝယ်ယူနိုင်ပါသည်။',
      en: 'Direct pickup is also open at our Sabal Street office in Yangon.',
    },
  },
]

export type CategoryKey = 'all' | 'foliar' | 'fertilizer' | 'protection' | 'seeds' | 'equipment'

export const PRODUCT_CATEGORIES: { key: CategoryKey; label: BiText }[] = [
  { key: 'all', label: { my: 'အားလုံး', en: 'All' } },
  { key: 'foliar', label: { my: 'ဟိုက်ပါဆိုးနစ်', en: 'Hyper Sonic' } },
  { key: 'fertilizer', label: { my: 'မြေဩဇာ', en: 'Fertilizers' } },
  { key: 'protection', label: { my: 'ပိုးနှင့်မှိုဆေး', en: 'Crop Defense' } },
  { key: 'seeds', label: { my: 'မျိုးစေ့', en: 'Seeds' } },
  { key: 'equipment', label: { my: 'စိုက်ခင်းသုံးပစ္စည်း', en: 'Farm Tools' } },
]

export interface ProductLine {
  id: string
  category: Exclude<CategoryKey, 'all'>
  image: string
  title: BiText
  subtitle: BiText
  description: BiText
  usage: BiText
}

export const PRODUCT_LINES: ProductLine[] = [
  {
    id: 'hyper-sonic',
    category: 'foliar',
    image: './images/botanical-spotlight.jpg',
    title: {
      my: 'ဟိုက်ပါဆိုးနစ် (Hyper Sonic) သီးနှံအားတိုးဆေးရည်',
      en: 'Hyper Sonic Liquid Plant Nutrition',
    },
    subtitle: {
      my: 'အစိမ်းဘူးနှင့် လိမ္မော်နီဘူး အထူးထုတ်ကုန်',
      en: 'Flagship green and orange-red foliar booster',
    },
    description: {
      my: 'တောင်သူဦးကြီးများ အထူးယုံကြည်အားထားရသည့် အရွက်ဖျန်းအားတိုးဆေးရည်။ အပင်သန်စွမ်းမှု၊ ပန်းပွင့်အသီးတင်နှုန်းနှင့် အနှံအစေ့ပြည့်ဝမှုကို မြှင့်တင်ပေးပါသည်။',
      en: 'Our flagship liquid plant nutrition trusted nationwide to drive vegetative vigor, uniform flowering, and dense grain fill.',
    },
    usage: {
      my: 'စပါး၊ ပဲမျိုးစုံ၊ နှမ်း၊ ပြောင်းနှင့် ဟင်းသီးဟင်းရွက်အားလုံး',
      en: 'Paddy, pulses, sesame, maize, and commercial horticulture',
    },
  },
  {
    id: 'compound-fertilizers',
    category: 'fertilizer',
    image: './images/farm-diorama-dark.jpg',
    title: {
      my: 'ကွန်ပေါင်းမြေဩဇာနှင့် အခြေခံမြေဩဇာများ',
      en: 'Compound NPK and Base Fertilizers',
    },
    subtitle: {
      my: 'NPK၊ ယူရီးယားနှင့် တီစူပါ လက်ကား/လက်လီ',
      en: 'Granular NPK, urea, and phosphorus blends',
    },
    description: {
      my: 'မိုးစပါး၊ နွေစပါးနှင့် ယာသီးနှံများအတွက် အမြစ်ပွားနှုန်းကောင်းမွန်စေပြီး အပင်ကြီးထွားမှု ညီညာစေသည့် စံချိန်မီ မြေဩဇာအမျိုးမျိုး။',
      en: 'Balanced granular NPK, nitrogen, and phosphorus nutrition supplied from individual farm bags to full dealer truckloads.',
    },
    usage: {
      my: 'မြေပြင်ချိန်နှင့် ပင်ပွားချိန် အခြေခံအာဟာရ',
      en: 'Basal land preparation and active tillering stages',
    },
  },
  {
    id: 'crop-protection',
    category: 'protection',
    image: './images/agronomy-care.jpg',
    title: {
      my: 'ပိုးသတ်ဆေး၊ မှိုသတ်ဆေးနှင့် ပေါင်းသတ်ဆေး',
      en: 'Insecticides, Fungicides, and Herbicides',
    },
    subtitle: {
      my: 'ဆစ်ပိုး၊ ဖြုတ်ပိုး၊ ရွက်ခြောက်နှင့် ပေါင်းမြက်ကာကွယ်ရေး',
      en: 'Targeted field defense against pests and blast',
    },
    description: {
      my: 'သီးနှံပျက်စီးစေသော ဆစ်ပိုး၊ ဖြုတ်ပိုး၊ မှိုရောဂါနှင့် ပေါင်းမြက်ပြဿနာများကို မှန်ကန်သောဆေးညွှန်းဖြင့် ထိရောက်စွာ ကာကွယ်နှိမ်နင်းပေးပါသည်။',
      en: 'Certified protection against stem borers, planthoppers, fungal blast, and early weed competition with clear dosage guidance.',
    },
    usage: {
      my: 'ကြိုတင်ကာကွယ်ခြင်းနှင့် ရောဂါကျရောက်ချိန် ကုသခြင်း',
      en: 'Preventive spraying and targeted outbreak control',
    },
  },
  {
    id: 'quality-seeds',
    category: 'seeds',
    image: './images/supply-harvest.jpg',
    title: {
      my: 'အပင်ပေါက်နှုန်းမြင့် မျိုးစေ့များ',
      en: 'High-Germination Crop and Vegetable Seeds',
    },
    subtitle: {
      my: 'ပြောင်း၊ နှမ်း၊ ပဲမျိုးစုံနှင့် စီးပွားဖြစ် ဟင်းသီးဟင်းရွက်',
      en: 'Climate-resilient pulses, sesame, maize, and greens',
    },
    description: {
      my: 'ရာသီဥတုဒဏ်ခံနိုင်ပြီး အထွက်နှုန်းမြင့်မားသော ပြောင်း၊ နှမ်း၊ ပဲမျိုးစုံနှင့် စီးပွားဖြစ် ဟင်းသီးဟင်းရွက် မျိုးစေ့သန့်များကို စနစ်တကျ သိုလှောင်ဖြန့်ဖြူးပေးပါသည်။',
      en: 'Fresh, climate-tested hybrid maize, sesame, pulse, and vegetable seed lots stored for dependable field germination.',
    },
    usage: {
      my: 'မိုးရာသီနှင့် ဆောင်းသီးနှံ စိုက်ပျိုးချိန်များ',
      en: 'Monsoon, cool-season, and year-round market planting',
    },
  },
  {
    id: 'farm-equipment',
    category: 'equipment',
    image: './images/hero-fields.jpg',
    title: {
      my: 'ဆေးဖျန်းပုံး၊ မြေဖုံးစနှင့် စိုက်ခင်းသုံးပစ္စည်း',
      en: 'Sprayers, Mulch Film, and Nursery Supplies',
    },
    subtitle: {
      my: 'ဘက်ထရီဆေးဖျန်းပုံး၊ ပျိုးအိတ်နှင့် ရေသွင်းဆက်စပ်ပစ္စည်း',
      en: 'Battery sprayers, agricultural mulch, and field gear',
    },
    description: {
      my: 'ဘက်ထရီဆေးဖျန်းပုံးများ၊ ပလတ်စတစ်မြေဖုံးစများ၊ ပျိုးအိတ်များနှင့် ရေသွင်းစနစ်ဆက်စပ်ပစ္စည်းများကို တစ်နေရာတည်းတွင် စုံလင်စွာ မှာယူနိုင်ပါသည်။',
      en: 'Durable knapsack sprayers, mulch films, nursery trays, and irrigation fittings stocked for single-invoice ordering.',
    },
    usage: {
      my: 'စီးပွားဖြစ် ခြံများနှင့် စိုက်ပျိုးရေးဆေးဆိုင်များ',
      en: 'Commercial gardens, farms, and township resellers',
    },
  },
  {
    id: 'dealer-program',
    category: 'fertilizer',
    image: './images/supply-harvest.jpg',
    title: {
      my: 'နယ်မြို့ဆေးဆိုင်များအတွက် လက်ကားကိုယ်စားလှယ် အစီအစဉ်',
      en: 'Township Agro-Dealer Wholesale Program',
    },
    subtitle: {
      my: 'အထူးလက်ကားစျေးနှုန်းနှင့် ကားဂိတ်အရောက် ပို့ဆောင်ရေး',
      en: 'Tiered wholesale sheets and daily cargo drop-off',
    },
    description: {
      my: 'ဧရာဝတီ၊ ပဲခူး၊ မန္တလေး၊ မကွေးနှင့် ရှမ်းပြည်နယ်ရှိ စိုက်ပျိုးရေးဆေးဆိုင်များအတွက် ဟိုက်ပါဆိုးနစ်နှင့် ကုန်ပစ္စည်းစုံလင်စွာကို အထူးလက်ကားစျေးနှုန်းဖြင့် ပို့ဆောင်ပေးပါသည်။',
      en: 'Dedicated dealer pricing, mixed-item consolidation, and reliable highway cargo dispatch to townships nationwide.',
    },
    usage: {
      my: 'တိုင်းနှင့်ပြည်နယ်အသီးသီးရှိ စိုက်ပျိုးရေးဆေးဆိုင်များ',
      en: 'Regional agro-dealers and bulk commercial estates',
    },
  },
]

export const SEASON_PROGRAMS = [
  {
    id: 'monsoon-paddy',
    tab: { my: 'မိုးစပါး', en: 'Monsoon paddy' },
    window: { my: 'ဇွန် မှ အောက်တိုဘာ', en: 'June to October' },
    headline: {
      my: 'ပင်ပွားကောင်းပြီး ရောဂါဒဏ်ခံနိုင်သော မိုးစပါး',
      en: 'Strong tillering and blast resistance for monsoon rice',
    },
    summary: {
      my: 'မိုးများသည့်ရာသီတွင် ရွက်ခြောက်နှင့် မှိုရောဂါ မဖြစ်ပွားစေရန် အခြေခံမြေဩဇာ၊ ဟိုက်ပါဆိုးနစ်နှင့် ကြိုတင်ကာကွယ်မှိုသတ်ဆေးများကို အချိန်ကိုက် တွဲဖက်အသုံးပြုသင့်ပါသည်။',
      en: 'Heavy monsoon humidity raises blast and sheath-blight risk. Pair basal NPK with Hyper Sonic foliar sprays and timely preventive fungicides.',
    },
    checklist: [
      { my: 'မြေပြင်ချိန် အခြေခံကွန်ပေါင်းနှင့် ဇင့်အာဟာရ', en: 'Basal compound NPK and zinc at land preparation' },
      { my: 'ပင်ပွားချိန် ပေါင်းထိန်းချုပ်ရေးနှင့် ယူရီးယားအချိုးကျထည့်သွင်းခြင်း', en: 'Early weed control and split nitrogen during tillering' },
      { my: 'မှို့ကပ်ချိန် မှိုသတ်ဆေးနှင့် ဟိုက်ပါဆိုးနစ် အနှံပြည့်အားဆေး', en: 'Preventive fungicide and Hyper Sonic foliar boost at booting' },
    ],
  },
  {
    id: 'winter-pulses',
    tab: { my: 'ပဲမျိုးစုံနှင့် နှမ်း', en: 'Pulses and sesame' },
    window: { my: 'နိုဝင်ဘာ မှ ဖေဖော်ဝါရီ', en: 'November to February' },
    headline: {
      my: 'မတ်ပဲ၊ ပဲတီစိမ်းနှင့် နှမ်း အသီးအတောင့်ပြည့်ဝစေရန်',
      en: 'Uniform flowering and full pod weight in cool-season crops',
    },
    summary: {
      my: 'ဆောင်းသီးနှံ ပဲမျိုးစုံအတွက် အမြစ်ဖုအားကောင်းဆေး၊ စုပ်စားပိုးကာကွယ်ဆေးနှင့် ပန်းပွင့်ချိန် ဗိုရွန်နှင့် ကယ်လ်စီယမ် အရွက်ဖျန်းဆေးများဖြင့် အသီးတင်နှုန်း မြှင့်တင်ပေးပါသည်။',
      en: 'Protect export-grade pod weight with seed treatments, sucking-pest defense, and boron-calcium sprays at flower initiation.',
    },
    checklist: [
      { my: 'မျိုးစေ့လူးနယ်ဆေးဖြင့် အမြစ်ပုပ်ရောဂါ ကြိုတင်ကာကွယ်ခြင်း', en: 'Seed treatment for damping-off and early root vigor' },
      { my: 'စုပ်စားပိုးနှင့် ရွက်လိပ်ပိုး ကာကွယ်ရေး', en: 'Targeted sucking-pest and pod-borer management' },
      { my: 'ပန်းပွင့်ချိန် ဗိုရွန်နှင့် အသီးတင်အားဆေး', en: 'Boron and calcium foliar spray at flowering' },
    ],
  },
  {
    id: 'horticulture',
    tab: { my: 'ဟင်းသီးဟင်းရွက်', en: 'Vegetables and fruit' },
    window: { my: 'တစ်နှစ်ပတ်လုံး', en: 'Year-round' },
    headline: {
      my: 'စီးပွားဖြစ် ခြံထွက်သီးနှံများ အရောင်အဆင်းနှင့် အရည်အသွေးကောင်းစေရန်',
      en: 'Market-grade color, firmness, and steady yield',
    },
    summary: {
      my: 'ငရုတ်၊ ခရမ်းချဉ်၊ ဖရဲ၊ ဂေါ်ဖီနှင့် နှစ်ရှည်သီးပင်များအတွက် ရေပျော်မြေဩဇာ၊ မြေဖုံးစနှင့် ဟိုက်ပါဆိုးနစ် အာဟာရစုံ အရွက်ဖျန်းဆေးများ စုံလင်စွာ ရရှိနိုင်ပါသည်။',
      en: 'Water-soluble fertilizers, mulch film, high-germination vegetable seeds, and Hyper Sonic boosters stocked for commercial growers.',
    },
    checklist: [
      { my: 'ပျိုးပင်သန်စွမ်းရန် ပျိုးအိတ်နှင့် အမြစ်ပွားအားဆေး', en: 'Nursery trays and rooting stimulants for healthy transplants' },
      { my: 'ရေပျော်မြေဩဇာနှင့် မြေဆီလွှာ ထိန်းညှိဆေး', en: 'Water-soluble NPK and soil conditioners for steady uptake' },
      { my: 'အသီးအရည်အသွေးကောင်းရန် ကယ်လ်စီယမ်နှင့် ပိုတက်စီယမ်', en: 'Calcium and potassium finish for transport-ready produce' },
    ],
  },
]

export const FARMER_QUIZ = {
  heading: { my: 'ဦးကြီးတို့... ဖြေကြည့်ပါ', en: 'Quick field check' },
  question: {
    my: 'စပါးပင် မှို့ကပ်ချိန်တွင် အနှံအစေ့ပြည့်ဝစေရန် အရေးကြီးဆုံး အာဟာရမှာ အဘယ်နည်း။',
    en: 'At paddy booting and heading, which nutrient combination is most critical for heavy, fully filled grain?',
  },
  options: [
    {
      id: 'a',
      label: {
        my: 'ပိုတက်စီယမ်နှင့် အနည်းလိုအာဟာရစုံ (K + Micronutrients)',
        en: 'Potassium and complete foliar micronutrients',
      },
      correct: true,
      explanation: {
        my: 'မှန်ပါသည်။ မှို့ကပ်ချိန်တွင် ပိုတက်စီယမ်နှင့် ဟိုက်ပါဆိုးနစ်ကဲ့သို့ အရွက်ဖျန်းအာဟာရစုံ တွဲဖက်အသုံးပြုခြင်းဖြင့် အနှံရှည်ပြီး အစေ့အဆန်ပြည့်ဝစေပါသည်။',
        en: 'Correct. Potassium paired with complete foliar nutrition such as Hyper Sonic drives panicle weight, grain filling, and stem strength.',
      },
    },
    {
      id: 'b',
      label: {
        my: 'ယူရီးယား (နိုက်ထရိုဂျင်) တစ်မျိုးတည်း အလွန်အကျွံထည့်ခြင်း',
        en: 'Heavy excess Urea (Nitrogen) alone',
      },
      correct: false,
      explanation: {
        my: 'မှို့ကပ်ချိန်တွင် ယူရီးယားအလွန်အကျွံထည့်ပါက အပင်ယိုင်လဲလွယ်ပြီး မှိုရောဂါနှင့် ဖြုတ်ပိုးကျရောက်နိုင်ခြေ များစေပါသည်။ ပိုတက်စီယမ်နှင့် အာဟာရစုံ တွဲဖက်သင့်ပါသည်။',
        en: 'Excess urea at booting produces soft stems vulnerable to lodging, blast fungus, and planthoppers. Balance with potassium and micronutrients instead.',
      },
    },
  ],
}

export const ORDER_STEPS = [
  {
    step: '1',
    title: { my: 'စာရင်းပေးပို့ မေးမြန်းပါ', en: 'Share your list' },
    desc: {
      my: '09-40 8888 900 သို့မဟုတ် 09-40 8888 700 သို့ ဖုန်း/Viber ဖြင့် လိုအပ်သော ကုန်ပစ္စည်းစာရင်း ပေးပို့ပါ။',
      en: 'Call or message 09-40 8888 900 or 09-40 8888 700 on Viber with your item list or farm acreage.',
    },
  },
  {
    step: '2',
    title: { my: 'စျေးနှုန်းနှင့် ဆေးညွှန်း အတည်ပြုပါ', en: 'Confirm live rates' },
    desc: {
      my: 'လက်လီ သို့မဟုတ် နယ်မြို့ကိုယ်စားလှယ် လက်ကားစျေးနှုန်းနှင့် သုံးစွဲနည်းများကို ရှင်းလင်းစွာ ပြန်ကြားပေးပါသည်။',
      en: 'Get same-day retail or wholesale pricing along with batch confirmation and dosage guidance.',
    },
  },
  {
    step: '3',
    title: { my: 'ရန်ကုန်ရုံး သို့မဟုတ် ကားဂိတ်ပို့ဆောင်ရေး', en: 'Pickup or highway dispatch' },
    desc: {
      my: 'စံပယ်လမ်း၊ ရန်ကုန်ရုံးတွင် ကိုယ်တိုင်ယူနိုင်သလို နယ်မြို့အဝေးပြေးကားဂိတ်များသို့ စနစ်တကျ ပို့ဆောင်ပေးပါသည်။',
      en: 'Collect on Sabal Street, Yangon or receive sealed packages at your regional highway cargo gate.',
    },
  },
]
