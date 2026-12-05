import React, { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Droplets,
  ExternalLink,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  ShieldCheck,
  Sparkles,
  Sprout,
  Truck,
  Wheat,
  Wrench,
  X,
} from 'lucide-react'
import { useLang } from './i18n'
import {
  BUSINESS,
  FAQ_ITEMS,
  HERO_COPY,
  NAV_ITEMS,
  PRODUCT_CATEGORIES,
  PRODUCT_LINES,
  SEASON_PROGRAMS,
  WHOLESALE_STEPS,
  type CategoryKey,
} from './content'
import { AgriBentoGrid } from './components/BentoGrid'
import { EditorialFaq } from './components/EditorialFaq'
import { cn } from './lib/utils'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function BrandMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="w-10 h-10 shrink-0"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#12372A" />
      <path
        d="M12 27.5C12 19.5 18.2 13 27.5 12C27 21 21 27.5 12 27.5Z"
        fill="#22C55E"
        fillOpacity="0.22"
        stroke="#4ADE80"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 27.5C16.5 23 20.5 19.2 25.5 14.5"
        stroke="#EAB308"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="26.5" cy="25.5" r="2.2" fill="#EAB308" />
    </svg>
  )
}

function getCategoryIcon(category: Exclude<CategoryKey, 'all'>) {
  switch (category) {
    case 'fertilizer':
      return <Wheat className="w-5 h-5" />
    case 'protection':
      return <ShieldCheck className="w-5 h-5" />
    case 'seeds':
      return <Sprout className="w-5 h-5" />
    case 'foliar':
      return <Droplets className="w-5 h-5" />
    case 'equipment':
      return <Wrench className="w-5 h-5" />
  }
}

export default function App() {
  const { lang, setLang, t } = useLang()
  const pageRef = useRef<HTMLDivElement>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all')
  const [activeSeason, setActiveSeason] = useState(SEASON_PROGRAMS[0].id)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [copiedInquiry, setCopiedInquiry] = useState(false)

  // Quick Order / Dealer Inquiry state
  const [buyerType, setBuyerType] = useState<'farmer' | 'dealer'>('dealer')
  const [selectedInterest, setSelectedInterest] = useState<string>(PRODUCT_LINES[0].id)
  const [township, setTownship] = useState('')
  const [inquiryNote, setInquiryNote] = useState('')

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Subtle crisp transform lift on hero — keeps opacity solid so above-the-fold never flashes blank
        gsap.from('.hero-stagger', {
          y: 16,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform',
        })
        gsap.from('.hero-photo-frame', {
          y: 18,
          scale: 0.985,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform',
        })

        gsap.to('.agronomy-parallax', {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: '#seasons',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })

        ScrollTrigger.batch('.reveal-up', {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              y: 22,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform',
              overwrite: true,
            }),
        })
      })
    },
    { scope: pageRef }
  )

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => window.clearTimeout(id)
  }, [lang, activeCategory, activeSeason])

  const filteredProducts = useMemo(() => {
    const list =
      activeCategory === 'all'
        ? PRODUCT_LINES
        : PRODUCT_LINES.filter((item) => item.category === activeCategory)

    return list.map((item) => ({
      id: item.id,
      title: t(item.title),
      meta: t(item.meta),
      status: t(item.status),
      description: t(item.description),
      icon: getCategoryIcon(item.category),
      tags: item.tags.map((tg) => t(tg)),
      colSpan: activeCategory === 'all' ? item.colSpan : 1,
      featured: item.featured,
      ctaLabel: t({ my: 'စျေးနှုန်းမေးမြန်းရန်', en: 'Request Quote' }),
      onSelect: () => {
        setSelectedInterest(item.id)
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      },
    }))
  }, [activeCategory, lang])

  const currentSeason =
    SEASON_PROGRAMS.find((s) => s.id === activeSeason) ?? SEASON_PROGRAMS[0]

  const currentInterestProduct =
    PRODUCT_LINES.find((p) => p.id === selectedInterest) ?? PRODUCT_LINES[0]

  const formattedInquiry = useMemo(() => {
    const roleLabel =
      buyerType === 'dealer'
        ? t({ my: 'နယ်မြို့အရောင်းဆိုင် / လက်ကား', en: 'Agro-Dealer / Wholesale' })
        : t({ my: 'တောင်သူတိုက်ရိုက် / လက်လီ', en: 'Farm Direct / Retail' })

    const lines =
      lang === 'my'
        ? [
            `မင်္ဂလာပါ ${BUSINESS.nameMy} ခင်ဗျာ။`,
            `ဝယ်ယူသူအမျိုးအစား - ${roleLabel}`,
            `စိတ်ဝင်စားသောကုန်ပစ္စည်း - ${currentInterestProduct.title.my}`,
            township.trim() ? `မြို့နယ် / ပို့ဆောင်မည့်နေရာ - ${township.trim()}` : '',
            inquiryNote.trim() ? `အသေးစိတ်မှတ်ချက် - ${inquiryNote.trim()}` : '',
            'စျေးနှုန်းနှင့် ပစ္စည်းအခြေအနေ သိလိုပါသည်။',
          ]
        : [
            `Hello ${BUSINESS.nameEn},`,
            `Order Type: ${roleLabel}`,
            `Product Line: ${currentInterestProduct.title.en}`,
            township.trim() ? `Township / Delivery Destination: ${township.trim()}` : '',
            inquiryNote.trim() ? `Details: ${inquiryNote.trim()}` : '',
            'Please share current availability and pricing.',
          ]

    return lines.filter(Boolean).join('\n')
  }, [buyerType, currentInterestProduct, township, inquiryNote, lang])

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.phoneDisplay)
      setCopiedPhone(true)
      window.setTimeout(() => setCopiedPhone(false), 2200)
    } catch {
      // Fallback ignored in headless environments
    }
  }

  const copyInquiryMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedInquiry)
      setCopiedInquiry(true)
      window.setTimeout(() => setCopiedInquiry(false), 2400)
    } catch {
      // Fallback ignored in headless environments
    }
  }

  const mailtoHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    lang === 'my'
      ? `ကုန်ပစ္စည်းစျေးနှုန်းမေးမြန်းခြင်း - ${currentInterestProduct.title.my}`
      : `Product Inquiry - ${currentInterestProduct.title.en}`
  )}&body=${encodeURIComponent(formattedInquiry)}`

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F6F4EC] text-[#12372A] overflow-x-clip">
      {/* Top Announcement / Hotline Bar */}
      <div className="bg-[#12372A] text-[#E8F1E9] text-[11px] sm:text-[13px] py-2 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#EAB308] shrink-0" />
            <span className="truncate">{t(BUSINESS.address)}</span>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#FDE047] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-[#D4E2D4] hover:text-white transition-colors"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Editorial Navigation */}
      <header className="sticky top-0 z-40 bg-[#F6F4EC]/92 backdrop-blur-md border-b border-[#D4E2D4]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#top" className="flex items-center gap-2.5 min-w-0 group focus-visible:outline-none">
            <BrandMark />
            <div className="leading-tight min-w-0">
              <p className="font-editorial font-bold text-sm sm:text-lg text-[#12372A] tracking-tight truncate">
                {lang === 'my' ? BUSINESS.shortNameMy : BUSINESS.shortNameEn}
              </p>
              <p className="text-[11px] font-medium text-[#475569] hidden sm:block">
                {lang === 'my' ? 'Agri Business Group' : 'စိုက်ပျိုးရေးလုပ်ငန်းစု'}
              </p>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-medium text-[#2A493B] hover:text-[#15803D] transition-colors cursor-pointer"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Instant Burmese / English Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full p-0.5 sm:p-1 bg-[#EBF3EC] border border-[#D4E2D4]"
            >
              <button
                type="button"
                onClick={() => setLang('my')}
                className={cn(
                  'px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all cursor-pointer',
                  lang === 'my'
                    ? 'bg-[#12372A] text-white shadow-xs'
                    : 'text-[#2A493B] hover:text-[#12372A]'
                )}
              >
                မြန်မာ
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={cn(
                  'px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all cursor-pointer',
                  lang === 'en'
                    ? 'bg-[#12372A] text-white shadow-xs'
                    : 'text-[#2A493B] hover:text-[#12372A]'
                )}
              >
                EN
              </button>
            </div>

            <a
              href={BUSINESS.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#15803D] hover:bg-[#12372A] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t({ my: 'ဖုန်းဆက်ရန်', en: 'Call Now' })}</span>
            </a>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-xl border border-[#D4E2D4] bg-[#FCFBF7] text-[#12372A] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#D4E2D4] bg-[#FCFBF7] px-4 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 px-3 rounded-xl text-sm font-medium text-[#12372A] hover:bg-[#EBF3EC]"
              >
                {t(item.label)}
              </a>
            ))}
            <a
              href={BUSINESS.phoneHref}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#15803D] text-white text-sm font-semibold"
            >
              <Phone className="w-4 h-4" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO SECTION */}
        <section className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 field-grid-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="hero-stagger inline-flex max-w-full items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF3EC] border border-[#15803D]/25 text-xs font-semibold text-[#14532D]">
                  <Leaf className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                  <span className="truncate sm:whitespace-normal">{t(HERO_COPY.eyebrow)}</span>
                </div>

                <h1 className="hero-stagger font-editorial text-[34px] sm:text-5xl lg:text-[52px] font-bold text-[#12372A] tracking-tight leading-[1.22]">
                  <span className="block">{t(HERO_COPY.titleLine1)}</span>
                  <span className="block">{t(HERO_COPY.titleLine2)}</span>
                  <span className="block text-[#15803D] mt-1">
                    {t(HERO_COPY.titleHighlight)}
                  </span>
                </h1>

                <p className="hero-stagger text-base sm:text-lg text-[#3B5246] max-w-xl leading-relaxed">
                  {t(HERO_COPY.subtitle)}
                </p>

                <div className="hero-stagger flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#15803D] hover:bg-[#12372A] text-white font-semibold text-sm shadow-[0_12px_24px_-10px_rgba(21,128,61,0.55)] transition-all whitespace-nowrap cursor-pointer"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>
                      {t(HERO_COPY.ctaPrimary)} ({BUSINESS.phoneDisplay})
                    </span>
                  </a>
                  <a
                    href="#products"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#FCFBF7] hover:bg-[#EBF3EC] text-[#12372A] border border-[#12372A]/20 font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{t(HERO_COPY.ctaSecondary)}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>

                {/* Grounded Trust Strip */}
                <div className="hero-stagger pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#D4E2D4]">
                  {HERO_COPY.trustPoints.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#15803D] mt-1 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[#12372A]">{t(pt.label)}</p>
                        <p className="text-xs text-[#475569]">{t(pt.detail)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Bespoke Golden-Hour Myanmar Paddy Field Frame */}
              <div className="lg:col-span-6">
                <div className="hero-photo-frame relative">
                  <div className="relative rounded-[28px] overflow-hidden border border-[#12372A]/15 shadow-[0_28px_60px_-24px_rgba(18,55,42,0.35)] bg-[#12372A]">
                    <img
                      src="./images/hero-fields.jpg"
                      alt={t({
                        my: 'မြန်မာ့စိမ်းလန်းသော စပါးခင်းနှင့် စိုက်ပျိုးမြေမြင်ကွင်း',
                        en: 'Sunrise over lush irrigated Myanmar rice paddies and fertile farmland',
                      })}
                      className="w-full aspect-[16/11] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12372A]/75 via-[#12372A]/10 to-transparent" />

                    {/* Editorial Caption Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                      <div className="rounded-2xl bg-[#FCFBF7]/95 backdrop-blur-md p-4 sm:p-5 border border-white/60 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A16207]">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{t(HERO_COPY.cardBadge)}</span>
                          </div>
                          <p className="text-sm text-[#12372A] font-medium leading-snug max-w-md">
                            {t(HERO_COPY.cardCaption)}
                          </p>
                        </div>
                        <a
                          href="#contact"
                          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#12372A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>{t({ my: 'စျေးနှုန်းတောင်းရန်', en: 'Get Price List' })}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT CATALOG — 21st.dev Bento Grid + Interactive Category Filters */}
        <section id="products" className="py-16 lg:py-24 border-t border-[#D4E2D4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="reveal-up flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A16207]">
                  {t({ my: 'စိုက်ပျိုးရေးသုံး ကုန်ပစ္စည်းကဏ္ဍများ', en: 'AGRICULTURAL INPUT PORTFOLIO' })}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#12372A]">
                  {t({
                    my: 'စိုက်ခင်းအတွက် လိုအပ်သမျှ တစ်နေရာတည်းတွင် စုံလင်စွာ',
                    en: 'Complete Farm Inputs, Stocked for Every Crop Stage',
                  })}
                </h2>
                <p className="text-[#3B5246] text-base">
                  {t({
                    my: 'ကုန်ပစ္စည်းအမျိုးအစားကို ရွေးချယ်ကြည့်ရှုပြီး ကတ်တစ်ခုချင်းစီကို နှိပ်၍ စျေးနှုန်းတိုက်ရိုက်မေးမြန်းနိုင်ပါသည်။',
                    en: 'Filter by input category or click any card to pre-fill a direct wholesale or retail inquiry.',
                  })}
                </p>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product categories">
                {PRODUCT_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.key
                  return (
                    <button
                      key={cat.key}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setActiveCategory(cat.key)}
                      className={cn(
                        'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border',
                        active
                          ? 'bg-[#12372A] text-white border-[#12372A] shadow-xs'
                          : 'bg-[#FCFBF7] text-[#2A493B] border-[#D4E2D4] hover:border-[#15803D] hover:text-[#15803D]'
                      )}
                    >
                      {t(cat.label)}
                    </button>
                  )
                })}
              </div>
            </div>

            <AgriBentoGrid items={filteredProducts} />
          </div>
        </section>

        {/* SEASONAL CROP & AGRONOMY GUIDE */}
        <section id="seasons" className="py-16 lg:py-24 bg-[#EBF3EC]/65 border-y border-[#D4E2D4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Agronomy Photo with subtle GSAP ScrollTrigger Parallax */}
              <div className="lg:col-span-5 reveal-up">
                <div className="relative rounded-[28px] overflow-hidden border border-[#12372A]/15 shadow-xl bg-[#12372A]">
                  <img
                    src="./images/agronomy-care.jpg"
                    alt={t({
                      my: 'စိုက်ပျိုးရေးပညာရှင်က စိမ်းလန်းသော စပါးပင်နှင့် နှမ်းပင်များကို စစ်ဆေးနေပုံ',
                      en: 'Agronomist inspecting healthy dew-covered crops in fertile soil',
                    })}
                    className="agronomy-parallax w-full aspect-[4/3.6] object-cover scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12372A]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FDE047]">
                      {t({ my: 'လက်တွေ့စိုက်ပျိုးရေး အကြံပေးမှု', en: 'PRACTICAL CROP GUIDANCE' })}
                    </p>
                    <p className="font-editorial text-lg font-medium mt-1">
                      {t({
                        my: 'သီးနှံအမျိုးအစားနှင့် ရာသီအလိုက် မှန်ကန်သော ဆေးနှင့်မြေဩဇာ ရွေးချယ်မှု',
                        en: 'Right nutrition & protection matched to each Myanmar growing season',
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Interactive Seasonal Guide */}
              <div className="lg:col-span-7 space-y-6 reveal-up">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A16207]">
                    {t({ my: 'မြန်မာ့ရာသီအလိုက် စိုက်ပျိုးရေးအစီအစဉ်', en: 'SEASONAL CROP PROGRAMS' })}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#12372A]">
                    {t({
                      my: 'ရာသီအလိုက် အထွက်တိုးစေမည့် တွဲဖက်အသုံးပြုပုံများ',
                      en: 'Tailored Input Programs for Myanmar Seasons',
                    })}
                  </h2>
                </div>

                {/* Season Selector Tabs */}
                <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Myanmar crop seasons">
                  {SEASON_PROGRAMS.map((prog) => {
                    const active = prog.id === activeSeason
                    return (
                      <button
                        key={prog.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveSeason(prog.id)}
                        className={cn(
                          'px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border',
                          active
                            ? 'bg-[#15803D] text-white border-[#15803D] shadow-sm'
                            : 'bg-[#FCFBF7] text-[#12372A] border-[#D4E2D4] hover:border-[#15803D]'
                        )}
                      >
                        <span>{t(prog.tab)}</span>
                        <span
                          className={cn(
                            'ml-2 text-xs font-normal',
                            active ? 'text-[#DCFCE7]' : 'text-[#475569]'
                          )}
                        >
                          ({t(prog.window)})
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Active Season Card */}
                <div className="rounded-2xl bg-[#FCFBF7] border border-[#D4E2D4] p-6 sm:p-8 shadow-xs space-y-5">
                  <div className="space-y-2">
                    <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#A16207]/12 text-[#854D0E]">
                      {t(currentSeason.window)}
                    </span>
                    <h3 className="font-editorial text-2xl font-semibold text-[#12372A]">
                      {t(currentSeason.headline)}
                    </h3>
                    <p className="text-[15px] text-[#3B5246] leading-relaxed">
                      {t(currentSeason.summary)}
                    </p>
                  </div>

                  <ul className="space-y-3 pt-2">
                    {currentSeason.checklist.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#15803D]/12 text-[#15803D] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-sm sm:text-[15px] text-[#12372A] font-medium">
                          {t(step)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#12372A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Phone className="w-4 h-4" />
                      <span>
                        {t({
                          my: 'သီးနှံအလိုက် အကြံဉာဏ်တောင်းရန်',
                          en: 'Ask for Crop Recommendation',
                        })}
                      </span>
                    </a>
                    <span className="text-xs text-[#475569]">
                      {t({ my: 'ဖုန်း / Viber:', en: 'Direct Hotline:' })} {BUSINESS.phoneDisplay}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHOLESALE & NATIONWIDE DISTRIBUTION (Deep Heritage Forest Contrast Band) */}
        <section id="distribution" className="py-16 lg:py-24 bg-[#12372A] text-[#F6F4EC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 space-y-8 reveal-up">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAB308]">
                    {t({ my: 'လက်ကားကိုယ်စားလှယ်နှင့် နယ်ပို့ဆောင်ရေး', en: 'WHOLESALE & NATIONWIDE DISPATCH' })}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-white">
                    {t({
                      my: 'ရန်ကုန်မှ တစ်နိုင်ငံလုံးသို့ မြန်ဆန်စိတ်ချစွာ ဖြန့်ဖြူးပေးနေသည်',
                      en: 'Streamlined Wholesale Dispatch from Yangon to Every Township',
                    })}
                  </h2>
                  <p className="text-[#D4E2D4] text-base max-w-2xl leading-relaxed">
                    {t({
                      my: 'နယ်မြို့စိုက်ပျိုးရေးဆေးဆိုင်များနှင့် စိုက်ပျိုးရေးလုပ်ငန်းရှင်များအတွက် စာရင်းပေးပို့ရုံဖြင့် စနစ်တကျ ထုပ်ပိုးပြီး သက်ဆိုင်ရာကားဂိတ်အရောက် အမြန်ဆုံး စီစဉ်ပေးပါသည်။',
                      en: 'Built for agro-dealers and commercial growers: send one stock list, confirm transparent rates, and get consolidated cargo-gate dispatch from Yangon.',
                    })}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {WHOLESALE_STEPS.map((st) => (
                    <div
                      key={st.step}
                      className="rounded-2xl bg-white/6 border border-white/12 p-5 space-y-3 hover:bg-white/10 transition-colors"
                    >
                      <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#C9932E] text-[#12372A]">
                        {st.step}
                      </span>
                      <h3 className="font-editorial text-lg font-semibold text-white leading-snug">
                        {t(st.title)}
                      </h3>
                      <p className="text-sm text-[#D4E2D4] leading-relaxed">{t(st.desc)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-[#D4E2D4]">
                  <span className="inline-flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#4ADE80]" />
                    {t({ my: 'အဝေးပြေးကားဂိတ်အရောက် ပို့ဆောင်', en: 'Highway Cargo Terminal Drop-off' })}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#EAB308]" />
                    {t({ my: 'စနစ်တကျ ထုပ်ပိုးစစ်ဆေးပြီးမှ ပေးပို့', en: 'Checked & Sealed Bulk Packing' })}
                  </span>
                </div>
              </div>

              {/* Right Harvest Showcase Image */}
              <div className="lg:col-span-5 reveal-up">
                <div className="rounded-[28px] overflow-hidden border border-white/15 shadow-2xl">
                  <img
                    src="./images/supply-harvest.jpg"
                    alt={t({
                      my: 'စပါး၊ ပဲမျိုးစုံနှင့် စိုက်ပျိုးရေးမျိုးစေ့ထွက်ကုန်များ',
                      en: 'Golden Myanmar paddy grains, pulses, and healthy seedlings on weathered teak wood',
                    })}
                    className="w-full aspect-[4/3.6] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION — 21st.dev Slit-Type Editorial Accordion */}
        <section id="faq" className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-up">
            <EditorialFaq
              items={FAQ_ITEMS.map((item) => ({
                id: item.id,
                question: t(item.question),
                answer: t(item.answer),
                tag: t(item.tag),
              }))}
              eyebrow={t({ my: 'သိလိုသည်များ', en: 'FREQUENTLY ASKED QUESTIONS' })}
              heading={t({
                my: 'မှာယူခြင်းနှင့် ပို့ဆောင်ရေးဆိုင်ရာ အမေးများသောမေးခွန်းများ',
                en: 'Orders, Pricing & Nationwide Delivery',
              })}
              intro={t({
                my: 'လက်ကားစျေးနှုန်း၊ ကားဂိတ်ပို့ဆောင်ရေးနှင့် သီးနှံအကြံပြုချက်များအတွက် အောက်ပါမေးခွန်းများတွင် ရှာဖွေကြည့်ရှုနိုင်ပါသည်။',
                en: 'Search answers about wholesale agro-dealer pricing, regional cargo shipping, and genuine stock guarantees.',
              })}
              searchPlaceholder={t({ my: 'မေးခွန်းရှာရန်...', en: 'Search questions...' })}
              emptyLabel={t({
                my: 'ရှာဖွေထားသော စကားလုံးနှင့် ကိုက်ညီသော မေးခွန်းမရှိသေးပါ။ ဖုန်းဖြင့် တိုက်ရိုက်မေးမြန်းနိုင်ပါသည်။',
                en: 'No matching questions found. Call our desk directly for immediate help.',
              })}
              contactPrompt={t({
                my: 'အခြားသိလိုသည့် ကုန်ပစ္စည်း သို့မဟုတ် နေ့စဉ်ပေါက်စျေး ရှိပါသလား။',
                en: 'Need a specific fertilizer brand or live daily quote?',
              })}
              contactLabel={t({
                my: 'အောက်ပါ ဆက်သွယ်ရန်ပုံစံမှတစ်ဆင့် မေးမြန်းပါ →',
                en: 'Jump to direct inquiry desk →',
              })}
              contactHref="#contact"
            />
          </div>
        </section>

        {/* DIRECT CONTACT & INTERACTIVE ORDER COMPOSER */}
        <section id="contact" className="py-16 lg:py-24 bg-[#EBF3EC]/70 border-t border-[#D4E2D4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Direct Verified Contact Cards */}
              <div className="lg:col-span-5 space-y-6 reveal-up">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A16207]">
                    {t({ my: 'တိုက်ရိုက်ဆက်သွယ် မှာယူရန်', en: 'DIRECT ORDER & DEALER DESK' })}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#12372A]">
                    {t({
                      my: 'တောင်သူမိတ်ဆွေနှင့် ယနေ့ပဲ ဆက်သွယ်လိုက်ပါ',
                      en: "Connect with Farmer's Friend Today",
                    })}
                  </h2>
                  <p className="text-[#3B5246] text-base leading-relaxed">
                    {t({
                      my: 'လက်လီဝယ်ယူမှု၊ နယ်မြို့လက်ကားကိုယ်စားလှယ် ချိတ်ဆက်မှုနှင့် သီးနှံဆိုင်ရာ တိုင်ပင်ဆွေးနွေးမှုများအတွက် အောက်ပါလိပ်စာနှင့် ဖုန်းနံပါတ်သို့ တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်။',
                      en: 'Reach our Yangon distribution desk directly for retail purchases, agro-dealer wholesale rates, or crop input recommendations.',
                    })}
                  </p>
                </div>

                <div className="space-y-3.5">
                  {/* Phone / Viber Card */}
                  <div className="rounded-2xl bg-[#FCFBF7] border border-[#D4E2D4] p-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#15803D] text-white flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#475569]">
                          {t({ my: 'ဖုန်း / Viber အော်ဒါလိုင်း', en: 'Phone / Viber Hotline' })}
                        </p>
                        <a
                          href={BUSINESS.phoneHref}
                          className="text-lg font-bold text-[#12372A] hover:text-[#15803D]"
                        >
                          {BUSINESS.phoneDisplay}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={copyPhone}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EBF3EC] hover:bg-[#D4E2D4] text-xs font-semibold text-[#12372A] transition-colors cursor-pointer"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#15803D]" />
                          <span>{t({ my: 'ကူးပြီး', en: 'Copied' })}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t({ my: 'ကူးယူရန်', en: 'Copy' })}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Email Card */}
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="rounded-2xl bg-[#FCFBF7] border border-[#D4E2D4] hover:border-[#15803D]/50 p-5 flex items-center gap-4 transition-colors cursor-pointer"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#EBF3EC] text-[#15803D] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#475569]">
                        {t({ my: 'အီးမေးလ် (B2B / စျေးနှုန်းတောင်းရန်)', en: 'Email (B2B & Quotations)' })}
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-[#12372A] truncate">
                        {BUSINESS.email}
                      </p>
                    </div>
                  </a>

                  {/* Address Card */}
                  <div className="rounded-2xl bg-[#FCFBF7] border border-[#D4E2D4] p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#A16207]/12 text-[#A16207] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#475569]">
                        {t({ my: 'ရန်ကုန်ရုံးနှင့် ဖြန့်ဖြူးရေးလိပ်စာ', en: 'Yangon Distribution Address' })}
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-[#12372A]">
                        {t(BUSINESS.address)}
                      </p>
                    </div>
                  </div>

                  {/* Official Facebook Page Link */}
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl bg-[#12372A] hover:bg-[#15803D] text-white p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-xs text-[#D4E2D4]">
                        {t({ my: 'တရားဝင် Facebook စာမျက်နှာ', en: 'Official Facebook Page' })}
                      </p>
                      <p className="text-sm sm:text-base font-semibold mt-0.5">
                        {BUSINESS.nameEn}
                      </p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-[#EAB308] shrink-0" />
                  </a>
                </div>
              </div>

              {/* Interactive Quick Inquiry / Viber & Email Composer */}
              <div className="lg:col-span-7 reveal-up">
                <div className="rounded-[26px] bg-[#FCFBF7] border border-[#D4E2D4] p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="space-y-1.5">
                    <h3 className="font-editorial text-2xl font-semibold text-[#12372A]">
                      {t({
                        my: 'အမြန်စျေးနှုန်းမေးမြန်းရန် စာစီပုံစံ',
                        en: 'Quick Price & Stock Inquiry Composer',
                      })}
                    </h3>
                    <p className="text-sm text-[#475569]">
                      {t({
                        my: 'အောက်ပါအချက်များကို ရွေးချယ်ပြီး Viber/SMS ပို့ရန် စာသားကူးယူနိုင်သလို အီးမေးလ်ဖြင့် တိုက်ရိုက်ပေးပို့နိုင်ပါသည်။',
                        en: 'Select your order type and product line below to copy a ready-to-send Viber/SMS inquiry or open it directly in Email.',
                      })}
                    </p>
                  </div>

                  {/* Buyer Type Toggle */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      {t({ my: 'ဝယ်ယူမည့်အမျိုးအစား', en: 'Order Tier' })}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setBuyerType('dealer')}
                        className={cn(
                          'py-3 px-4 rounded-xl text-sm font-semibold border transition-all cursor-pointer',
                          buyerType === 'dealer'
                            ? 'bg-[#12372A] text-white border-[#12372A]'
                            : 'bg-[#F6F4EC] text-[#12372A] border-[#D4E2D4] hover:border-[#15803D]'
                        )}
                      >
                        {t({ my: 'လက်ကား / နယ်ဆိုင်', en: 'Wholesale / Agro-Dealer' })}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBuyerType('farmer')}
                        className={cn(
                          'py-3 px-4 rounded-xl text-sm font-semibold border transition-all cursor-pointer',
                          buyerType === 'farmer'
                            ? 'bg-[#12372A] text-white border-[#12372A]'
                            : 'bg-[#F6F4EC] text-[#12372A] border-[#D4E2D4] hover:border-[#15803D]'
                        )}
                      >
                        {t({ my: 'တောင်သူ / လက်လီ', en: 'Farmer / Retail' })}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="product-select"
                        className="text-xs font-semibold uppercase tracking-wider text-[#475569]"
                      >
                        {t({ my: 'ကုန်ပစ္စည်းအမျိုးအစား', en: 'Product Line' })}
                      </label>
                      <select
                        id="product-select"
                        value={selectedInterest}
                        onChange={(e) => setSelectedInterest(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F4EC] border border-[#D4E2D4] text-sm text-[#12372A] focus:outline-none focus:ring-2 focus:ring-[#15803D]"
                      >
                        {PRODUCT_LINES.map((p) => (
                          <option key={p.id} value={p.id}>
                            {t(p.title)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="township-input"
                        className="text-xs font-semibold uppercase tracking-wider text-[#475569]"
                      >
                        {t({ my: 'မြို့နယ် / ပို့ဆောင်မည့်ဒေသ', en: 'Township / Delivery Region' })}
                      </label>
                      <input
                        id="township-input"
                        type="text"
                        value={township}
                        onChange={(e) => setTownship(e.target.value)}
                        placeholder={t({
                          my: 'ဥပမာ - ပုသိမ် / ပဲခူး / မန္တလေး',
                          en: 'e.g. Pathein / Bago / Mandalay',
                        })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F4EC] border border-[#D4E2D4] text-sm text-[#12372A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#15803D]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="note-input"
                      className="text-xs font-semibold uppercase tracking-wider text-[#475569]"
                    >
                      {t({
                        my: 'သီးနှံအမျိုးအစား သို့မဟုတ် အရေအတွက် မှတ်ချက်',
                        en: 'Crop, Quantity, or Specific Brand Notes',
                      })}
                    </label>
                    <textarea
                      id="note-input"
                      rows={3}
                      value={inquiryNote}
                      onChange={(e) => setInquiryNote(e.target.value)}
                      placeholder={t({
                        my: 'ဥပမာ - မိုးစပါး ဧက ၂၀ အတွက် NPK အိတ် ၁၀ အိတ်နှင့် မှိုသတ်ဆေး စျေးနှုန်းသိလိုပါသည်',
                        en: 'e.g. Need quote for 20 bags compound NPK and fungicide for monsoon paddy',
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F4EC] border border-[#D4E2D4] text-sm text-[#12372A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#15803D]"
                    />
                  </div>

                  {/* Live Preview Box */}
                  <div className="rounded-xl bg-[#EBF3EC]/80 border border-[#D4E2D4] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#15803D] mb-1.5">
                      {t({ my: 'ပေးပို့မည့်စာသား နမူနာ', en: 'Message Preview' })}
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#12372A] leading-relaxed">
                      {formattedInquiry}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={copyInquiryMessage}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#15803D] hover:bg-[#12372A] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {copiedInquiry ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>
                            {t({
                              my: 'စာသားကူးပြီး — Viber/SMS တွင် ပို့နိုင်ပါပြီ',
                              en: 'Copied — Paste into Viber / SMS',
                            })}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>
                            {t({
                              my: 'Viber / SMS ပို့ရန် စာသားကူးယူပါ',
                              en: 'Copy Message for Viber / SMS',
                            })}
                          </span>
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#FCFBF7] hover:bg-[#EBF3EC] text-[#12372A] border border-[#12372A]/20 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Mail className="w-4 h-4 text-[#A16207]" />
                      <span>{t({ my: 'အီးမေးလ်ဖြင့်ပို့ရန်', en: 'Send via Email' })}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* EDITORIAL FOOTER */}
      <footer className="bg-[#12372A] text-[#D4E2D4] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/12">
            <div className="space-y-2 max-w-md">
              <div className="flex items-center gap-3">
                <BrandMark />
                <div>
                  <p className="font-editorial text-lg font-bold text-white">
                    {lang === 'my' ? BUSINESS.nameMy : BUSINESS.nameEn}
                  </p>
                  <p className="text-xs text-[#9CC5A6]">{t(BUSINESS.businessType)}</p>
                </div>
              </div>
              <p className="text-sm text-[#BFD6C5] pt-1">{t(BUSINESS.address)}</p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-[#D4E2D4] hover:text-white transition-colors"
                >
                  {t(item.label)}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9CC5A6]">
            <p>
              © {new Date().getFullYear()} {BUSINESS.nameEn}.{' '}
              {t({
                my: 'မြန်မာ့စိုက်ပျိုးရေးကဏ္ဍအတွက် ယုံကြည်စိတ်ချရသော မိတ်ဖက်။',
                en: 'Trusted agricultural input partner across Myanmar.',
              })}
            </p>
            <div className="flex items-center gap-4">
              <a href={BUSINESS.phoneHref} className="hover:text-white">
                {BUSINESS.phoneDisplay}
              </a>
              <span>•</span>
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-white">
                {BUSINESS.email}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
