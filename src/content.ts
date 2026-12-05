import type { BiText } from './i18n'

export const BUSINESS = {
  nameEn: "Farmer's Friend Agri Business Group",
  shortNameEn: "Farmer's Friend",
  nameMy: 'တောင်သူမိတ်ဆွေ စိုက်ပျိုးရေးလုပ်ငန်းစု',
  shortNameMy: 'တောင်သူမိတ်ဆွေ',
  phoneDisplay: '09 408 888 900',
  phoneHref: 'tel:+959408888900',
  email: 'agrorichworld.agri@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61559115147735',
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
  { id: 'seasons', label: { my: 'ရာသီအလိုက်လမ်းညွှန်', en: 'Crop Guide' } },
  { id: 'distribution', label: { my: 'လက်ကားဖြန့်ဖြူးရေး', en: 'Wholesale' } },
  { id: 'faq', label: { my: 'မေးလေ့ရှိသောမေးခွန်း', en: 'FAQ' } },
  { id: 'contact', label: { my: 'ဆက်သွယ်ရန်', en: 'Contact' } },
]

export const HERO_COPY = {
  eyebrow: {
    my: 'စံပယ်လမ်း၊ ရန်ကုန်  •  လက်ကားနှင့် လက်လီ',
    en: 'Sabal Street, Yangon  •  Wholesale & Retail',
  },
  titleLine1: {
    my: 'သီးနှံအထွက်တိုးဖို့',
    en: 'Dependable Inputs for',
  },
  titleLine2: {
    my: 'ယုံကြည်စိတ်ချရတဲ့',
    en: 'Stronger Harvests Across',
  },
  titleHighlight: {
    my: 'တောင်သူမိတ်ဆွေ',
    en: "Myanmar's Farmlands",
  },
  subtitle: {
    my: 'မြန်မာတောင်သူဦးကြီးများနှင့် နယ်မြို့အရောင်းကိုယ်စားလှယ်များအတွက် အရည်အသွေးစစ်မှန်သော မြေဩဇာ၊ သီးနှံကာကွယ်ဆေး၊ မျိုးစေ့နှင့် စိုက်ပျိုးရေးသုံးပစ္စည်းများကို ရန်ကုန်မှ တိုက်ရိုက် ဖြန့်ဖြူးရောင်းချပေးလျက်ရှိပါသည်။',
    en: 'Supplying verified fertilizers, crop protection, high-germination seeds, and essential farm inputs from our Yangon hub to growers and township agro-dealers nationwide.',
  },
  ctaPrimary: {
    my: 'ဖုန်းဆက် မှာယူရန်',
    en: 'Call / Viber Desk',
  },
  ctaSecondary: {
    my: 'ကုန်ပစ္စည်းများ ကြည့်ရန်',
    en: 'Browse Products',
  },
  cardBadge: {
    my: 'စစ်မှန်သော အရည်အသွေး အာမခံချက်',
    en: 'Verified Genuine Stock',
  },
  cardCaption: {
    my: 'စပါး၊ ပဲမျိုးစုံ၊ နှမ်း၊ ပြောင်းနှင့် ဟင်းသီးဟင်းရွက် စိုက်ခင်းများအတွက် စုံလင်စွာ ရရှိနိုင်ပါသည်။',
    en: 'Complete input programs for paddy, pulses, sesame, maize, and commercial horticulture.',
  },
  trustPoints: [
    {
      label: { my: 'စစ်မှန်သော ကုန်ပစ္စည်း', en: 'Authentic Inputs' },
      detail: { my: 'စံချိန်မီ တရားဝင်သွင်းကုန်များ', en: 'Quality-verified stock only' },
    },
    {
      label: { my: 'လက်ကား / လက်လီ', en: 'Dealer & Farm Direct' },
      detail: { my: 'ဆိုင်ခွဲများနှင့် တောင်သူတိုက်ရိုက်', en: 'Flexible wholesale & retail' },
    },
    {
      label: { my: 'တစ်နိုင်ငံလုံး ပို့ဆောင်ရေး', en: 'Nationwide Dispatch' },
      detail: { my: 'ရန်ကုန်မှ ကားဂိတ်အရောက် ပို့ဆောင်', en: 'Fast Yangon highway dispatch' },
    },
  ],
}

export type CategoryKey = 'all' | 'fertilizer' | 'protection' | 'seeds' | 'foliar' | 'equipment'

export const PRODUCT_CATEGORIES: { key: CategoryKey; label: BiText }[] = [
  { key: 'all', label: { my: 'အားလုံး', en: 'All Inputs' } },
  { key: 'fertilizer', label: { my: 'မြေဩဇာများ', en: 'Fertilizers' } },
  { key: 'protection', label: { my: 'ပိုးနှင့်မှိုကာကွယ်ဆေး', en: 'Crop Protection' } },
  { key: 'seeds', label: { my: 'မျိုးစေ့များ', en: 'Seeds' } },
  { key: 'foliar', label: { my: 'အရွက်ဖျန်းအားဆေး', en: 'Foliar & Soil' } },
  { key: 'equipment', label: { my: 'စိုက်ပျိုးရေးသုံးပစ္စည်း', en: 'Farm Supplies' } },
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
    id: 'compound-fertilizers',
    category: 'fertilizer',
    title: {
      my: 'ကွန်ပေါင်းမြေဩဇာနှင့် အခြေခံမြေဩဇာများ',
      en: 'Compound NPK & Base Fertilizers',
    },
    meta: { my: 'NPK • ယူရီးယား • တီစူပါ', en: 'NPK • Urea • TSP' },
    status: { my: 'အရောင်းရဆုံး', en: 'Most Ordered' },
    description: {
      my: 'မိုးစပါး၊ နွေစပါးနှင့် ယာသီးနှံများအတွက် အမြစ်ပွားနှုန်းကောင်းမွန်စေပြီး အပင်ကြီးထွားမှု ညီညာစေသည့် စံချိန်မီ မြေဩဇာအမျိုးမျိုးကို လက်ကားစျေးနှုန်းဖြင့် ဖြန့်ဖြူးပေးပါသည်။',
      en: 'Balanced granular NPK blends, urea, and phosphorus nutrition tailored for Myanmar paddy deltas and dry-zone upland crops—available in single-bag retail or truckload dealer orders.',
    },
    tags: [
      { my: 'မိုးစပါး', en: 'Monsoon Paddy' },
      { my: 'နွေစပါး', en: 'Summer Paddy' },
      { my: 'လက်ကားစျေး', en: 'Bulk Pricing' },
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
    meta: { my: 'သီးနှံကာကွယ်ရေး', en: 'Crop Defense' },
    status: { my: 'စစ်မှန်မှုအာမခံ', en: 'Certified' },
    description: {
      my: 'ဆစ်ပိုး၊ ဖြုတ်ပိုး၊ ရွက်ခြောက်ရောဂါနှင့် ပေါင်းမြက်ပြဿနာများကို ထိရောက်စွာ ကာကွယ်နှိမ်နင်းနိုင်သော စိတ်ချရသည့် ဆေးဝါးအမျိုးမျိုး။',
      en: 'Targeted defense against stem borers, brown planthoppers, blast fungus, and early-season weeds with clear safe-use dosage guidance.',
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
    meta: { my: 'ပဲ • နှမ်း • ပြောင်း • ဟင်းသီးဟင်းရွက်', en: 'Pulses • Maize • Veg' },
    status: { my: 'ရာသီသစ်ရောက်ရှိ', en: 'Fresh Lot' },
    description: {
      my: 'ရာသီဥတုဒဏ်ခံနိုင်ပြီး အထွက်နှုန်းမြင့်မားသော ပြောင်း၊ နှမ်း၊ ပဲမျိုးစုံနှင့် စီးပွားဖြစ် ဟင်းသီးဟင်းရွက် မျိုးစေ့ကောင်းများ။',
      en: 'Climate-resilient hybrid maize, sesame, pulses, and commercial vegetable seed varieties stored in temperature-checked conditions for strong germination.',
    },
    tags: [
      { my: 'အထွက်တိုးမျိုး', en: 'High Yield' },
      { my: 'မျိုးသန့်', en: 'Pure Seed' },
    ],
    colSpan: 1,
  },
  {
    id: 'foliar-micronutrients',
    category: 'foliar',
    title: {
      my: 'အရွက်ဖျန်းအားဆေး၊ ဟော်မုန်းနှင့် မြေဆီလွှာပြုပြင်ဆေး',
      en: 'Foliar Micronutrients & Soil Conditioners',
    },
    meta: { my: 'အပွင့်အသီးအားကောင်းဆေး', en: 'Flowering & Grain Fill' },
    status: { my: 'အကြံပြုပစ္စည်း', en: 'Recommended' },
    description: {
      my: 'အပွင့်ပွင့်ချိန်နှင့် အနှံထွက်ချိန်တွင် အစေ့အဆန်ပြည့်ဝစေပြီး အပင်အားကောင်းစေရန် အနည်းလိုအာဟာရများ၊ ဟျူးမစ်အက်ဆစ်နှင့် သဘာဝမြေပြုပြင်ဆေးများ။',
      en: 'Chelated micronutrients, humic/fulvic soil enhancers, and flowering boosters engineered to improve grain weight, pod setting, and stress recovery.',
    },
    tags: [
      { my: 'အနှံပြည့်', en: 'Grain Fill' },
      { my: 'မြေဆီပြုပြင်', en: 'Soil Health' },
      { my: 'အာဟာရစုံ', en: 'Micronutrients' },
    ],
    colSpan: 2,
  },
  {
    id: 'farm-equipment',
    category: 'equipment',
    title: {
      my: 'ဆေးဖျန်းပုံး၊ ရေသွင်းပစ္စည်းနှင့် စိုက်ခင်းသုံးကိရိယာများ',
      en: 'Sprayers, Drip Irrigation & Field Tools',
    },
    meta: { my: 'စိုက်ခင်းသုံးပစ္စည်း', en: 'Hardware & Tools' },
    status: { my: 'အသင့်ရှိ', en: 'In Stock' },
    description: {
      my: 'ဘက်ထရီဆေးဖျန်းပုံးများ၊ ပလတ်စတစ်မြေဖုံးစများ၊ ပျိုးအိတ်များနှင့် ရေသွင်းစနစ်ဆက်စပ်ပစ္စည်းများကို တစ်နေရာတည်းတွင် စုံလင်စွာ မှာယူနိုင်ပါသည်။',
      en: 'Battery knapsack sprayers, agricultural mulch films, nursery trays, shade nets, and irrigation fittings stocked for single-invoice procurement.',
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
      my: 'နယ်မြို့အရောင်းဆိုင်များအတွက် စုပေါင်းလက်ကားအစီအစဉ်',
      en: 'Township Agro-Dealer Supply Packages',
    },
    meta: { my: 'B2B ကိုယ်စားလှယ်', en: 'B2B Partner Tier' },
    status: { my: 'လက်ကားအထူး', en: 'B2B Priority' },
    description: {
      my: 'ဧရာဝတီ၊ ပဲခူး၊ မန္တလေး၊ မကွေးနှင့် ရှမ်းပြည်နယ်ရှိ စိုက်ပျိုးရေးဆေးဆိုင်များအတွက် ကုန်ပစ္စည်းစုံလင်စွာဖြင့် မှန်ကန်သော လက်ကားနှုန်းထားနှင့် ကားဂိတ်အရောက် ပို့ဆောင်ဝန်ဆောင်မှု။',
      en: 'Dedicated wholesale price lists, consolidated multi-item packing, and fast dispatch to highway cargo terminals serving Ayeyarwady, Bago, Mandalay, Magway, and Shan State.',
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
      my: 'မိုးများသည့်ရာသီတွင် မှိုရောဂါနှင့် ရွက်ခြောက်ရောဂါ မဖြစ်ပွားစေရန် အခြေခံမြေဩဇာ၊ အပင်ပွားအားဆေးနှင့် ကြိုတင်ကာကွယ်မှိုသတ်ဆေးများကို အချိန်ကိုက် တွဲဖက်အသုံးပြုနိုင်ရန် အကြံပြုပေးပါသည်။',
      en: 'Heavy monsoon moisture increases blast and sheath blight pressure. Combine balanced basal NPK with timely fungicide protection and potassium-rich grain fillers.',
    },
    checklist: [
      { my: 'မြေပြင်ချိန် အခြေခံကွန်ပေါင်းနှင့် ဇင့်အာဟာရ', en: 'Basal NPK + Zinc nutrition at land preparation' },
      { my: 'ပင်ပွားချိန် ပေါင်းထိန်းချုပ်ရေးနှင့် ယူရီးယားအချိုးကျထည့်သွင်းခြင်း', en: 'Early weed control & split nitrogen at active tillering' },
      { my: 'မှို့ကပ်ချိန် မှိုသတ်ဆေးနှင့် အနှံပြည့်အရွက်ဖျန်းဆေး', en: 'Preventive fungicide & potassium foliar at booting stage' },
    ],
  },
  {
    id: 'winter-pulses',
    tab: { my: 'ပဲမျိုးစုံနှင့် နှမ်း', en: 'Pulses & Sesame' },
    window: { my: 'နိုဝင်ဘာ – ဖေဖော်ဝါရီ', en: 'Nov – Feb' },
    headline: {
      my: 'မတ်ပဲ၊ ပဲတီစိမ်းနှင့် နှမ်း အသီးအတောင့်ပြည့်ဝစေရန်',
      en: 'Uniform Flowering & Pod Fill for Black Gram, Green Gram & Sesame',
    },
    summary: {
      my: 'ဆောင်းသီးနှံ ပဲမျိုးစုံအတွက် အမြစ်ဖုအားကောင်းဆေး၊ ဖော့စဖရပ်စ်အားဖြည့်ဆေးနှင့် ပန်းပွင့်ချိန် ဗိုရွန်/ကယ်လ်စီယမ် အရွက်ဖျန်းဆေးများဖြင့် အသီးတင်နှုန်း မြှင့်တင်ပေးပါသည်။',
      en: 'Maximize export-grade pod weight in dry-season pulses with root-nodule support, phosphorus starters, sucking-pest protection, and boron-calcium foliar sprays.',
    },
    checklist: [
      { my: 'မျိုးစေ့လူးနယ်ဆေးဖြင့် အမြစ်ပုပ်ရောဂါ ကြိုတင်ကာကွယ်ခြင်း', en: 'Seed treatment for early damping-off & root vigor' },
      { my: 'စုပ်စားပိုးနှင့် ရွက်လိပ်ပိုး ကာကွယ်ရေး', en: 'Targeted sucking-pest & pod-borer management' },
      { my: 'ပန်းပွင့်ချိန် ဗိုရွန်နှင့် အသီးတင်အားဆေး', en: 'Boron + calcium foliar spray at flower initiation' },
    ],
  },
  {
    id: 'horticulture',
    tab: { my: 'ဟင်းသီးဟင်းရွက်', en: 'Vegetables & Fruit' },
    window: { my: 'တစ်နှစ်ပတ်လုံး', en: 'Year-Round' },
    headline: {
      my: 'စီးပွားဖြစ် ခြံထွက်သီးနှံများ အရောင်အဆင်းနှင့် အရည်အသွေးကောင်းစေရန်',
      en: 'Market-Grade Color, Shelf Life & Yield for Commercial Gardens',
    },
    summary: {
      my: 'ငရုတ်၊ ခရမ်းချဉ်၊ ဖရဲ၊ ဂေါ်ဖီနှင့် နှစ်ရှည်သီးပင်များအတွက် ရေပျော်မြေဩဇာ၊ ပလတ်စတစ်မြေဖုံးစနှင့် အာဟာရစုံ အရွက်ဖျန်းဆေးများ စုံလင်စွာ ရရှိနိုင်ပါသည်။',
      en: 'Water-soluble fertilizers, mulch film, high-germination vegetable seeds, and calcium-potassium boosters built for high-value market produce.',
    },
    checklist: [
      { my: 'ပျိုးပင်သန်စွမ်းရန် ပျိုးအိတ်နှင့် အမြစ်ပွားအားဆေး', en: 'Nursery trays & rooting stimulants for strong transplants' },
      { my: 'ရေပျော်မြေဩဇာနှင့် မြေဆီလွှာ pH ထိန်းညှိဆေး', en: 'Water-soluble NPK & soil conditioners for steady uptake' },
      { my: 'အသီးအရည်အသွေးကောင်းရန် ကယ်လ်စီယမ်နှင့် ပိုတက်စီယမ်', en: 'Calcium & potassium finish for firm, transport-ready produce' },
    ],
  },
]

export const WHOLESALE_STEPS = [
  {
    step: '01',
    title: { my: 'ဖုန်း သို့မဟုတ် Viber ဖြင့် စာရင်းပေးပို့ပါ', en: 'Share Your Stock List by Phone or Viber' },
    desc: {
      my: 'လိုအပ်သော မြေဩဇာ၊ ဆေးဝါး သို့မဟုတ် မျိုးစေ့စာရင်းနှင့် အရေအတွက်ကို 09 408 888 900 သို့ တိုက်ရိုက် ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။',
      en: 'Send your required inputs, quantities, or crop acreage directly to 09 408 888 900 for same-day quotation.',
    },
  },
  {
    step: '02',
    title: { my: 'စျေးနှုန်းနှင့် ကုန်ပစ္စည်းအသေးစိတ် အတည်ပြုပါ', en: 'Confirm Live Pricing & Authentic Stock' },
    desc: {
      my: 'လက်လီ သို့မဟုတ် ကိုယ်စားလှယ်လက်ကား စျေးနှုန်းများနှင့် သုံးစွဲနည်းအကြံပြုချက်များကို ရှင်းလင်းစွာ ပြန်လည်အကြောင်းကြားပေးပါသည်။',
      en: 'Receive transparent wholesale or farm-direct rates along with batch details and recommended application guidance.',
    },
  },
  {
    step: '03',
    title: { my: 'ရန်ကုန်မှ နယ်မြို့အရောက် အမြန်ပို့ဆောင်ပေးသည်', en: 'Fast Yangon Pickup or Highway Cargo Dispatch' },
    desc: {
      my: 'စံပယ်လမ်း၊ ရန်ကုန်ဆိုင်တွင် ကိုယ်တိုင်လာယူနိုင်သလို နယ်မြို့များအတွက် စိတ်ချရသော အဝေးပြေးကားဂိတ်များမှတစ်ဆင့် စနစ်တကျ ထုပ်ပိုးပို့ဆောင်ပေးပါသည်။',
      en: 'Collect directly from Sabal Street, Yangon, or have your order securely packed and delivered to your preferred highway cargo gate.',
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
      my: 'ရှိပါသည်။ နယ်မြို့စိုက်ပျိုးရေးဆေးဆိုင်များနှင့် ဧကများစွာစိုက်ပျိုးသော တောင်သူကြီးများအတွက် အထူးလက်ကားစျေးနှုန်းဖြင့် ဖြန့်ဖြူးပေးနေပါသည်။ 09 408 888 900 သို့ ဖုန်း သို့မဟုတ် Viber ဖြင့် ဆက်သွယ်ပြီး နေ့စဉ်ပေါက်စျေး မေးမြန်းနိုင်ပါသည်။',
      en: 'Yes. We offer tiered wholesale pricing for registered agro-dealers and commercial farms. Contact 09 408 888 900 via phone or Viber to receive current dealer price sheets.',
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
    id: 'authenticity',
    question: {
      my: 'ကုန်ပစ္စည်းအရည်အသွေး စစ်မှန်မှုအပေါ် မည်သို့အာမခံပေးပါသလား။',
      en: 'How do you guarantee product authenticity and freshness?',
    },
    answer: {
      my: 'တောင်သူမိတ်ဆွေ စိုက်ပျိုးရေးလုပ်ငန်းစုတွင် တရားဝင်တင်သွင်းဖြန့်ဖြူးခွင့်ရှိသော အရည်အသွေးစစ်မှန်သည့် မြေဩဇာ၊ သီးနှံကာကွယ်ဆေးနှင့် သက်တမ်းမကုန်သေးသော မျိုးစေ့သန့်များကိုသာ စိစစ်ရောင်းချပေးပါသည်။',
      en: 'We strictly source authentic, properly stored agricultural inputs with verified manufacturing dates and intact original seals—never expired or repackaged stock.',
    },
    tag: { my: 'အရည်အသွေး', en: 'Quality' },
  },
  {
    id: 'crop-advice',
    question: {
      my: 'မိမိစိုက်ခင်းနှင့် ကိုက်ညီမည့် ဆေးနှင့်မြေဩဇာကို တိုင်ပင်မေးမြန်းနိုင်ပါသလား။',
      en: 'Can I ask for guidance on which fertilizer or spray fits my crop stage?',
    },
    answer: {
      my: 'မေးမြန်းနိုင်ပါသည်။ စိုက်ပျိုးထားသော သီးနှံအမျိုးအစား၊ အပင်သက်တမ်းနှင့် ကြုံတွေ့နေရသော ပိုးမွှား/ရောဂါလက္ခဏာများကို ဖုန်း သို့မဟုတ် Facebook မှတစ်ဆင့် ပေးပို့တိုင်ပင်နိုင်ပါသည်။',
      en: 'Absolutely. Share your crop type, growth stage, and any pest or nutrient symptoms over phone, Viber, or our Facebook page and our team will suggest practical input options.',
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
      my: 'ရပါသည်။ လက်ကားအပြင် တောင်သူဦးကြီးများ တိုက်ရိုက်အသုံးပြုရန် လက်လီအရေအတွက်ဖြင့်လည်း စံပယ်လမ်း၊ ရန်ကုန်ဆိုင်တွင် ဝယ်ယူနိုင်သလို ဖုန်းဖြင့်မှာယူနိုင်ပါသည်။',
      en: 'Yes—both individual farmers and large dealers are welcome. Visit us on Sabal Street in Yangon or call 09 408 888 900 to arrange pickup or delivery.',
    },
    tag: { my: 'လက်လီ', en: 'Retail' },
  },
]
