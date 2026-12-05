import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  Droplets,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  Package,
  Phone,
  ShieldCheck,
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
import { AmbientFieldCanvas } from './components/AmbientFieldCanvas'
import { SpotlightCatalog } from './components/SpotlightCatalog'
import { EditorialFaq } from './components/EditorialFaq'
import { cn } from './lib/utils'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn(compact ? 'w-8 h-8' : 'w-9 h-9', 'shrink-0')}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#0F2C20" stroke="#34D399" strokeOpacity="0.35" />
      <path
        d="M12 27.5C12 19.5 18.2 13 27.5 12C27 21 21 27.5 12 27.5Z"
        fill="#34D399"
        fillOpacity="0.24"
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
        // Above-the-fold crisp transform lift (keeps solid opacity for zero blank flashes)
        gsap.from('.hero-lift', {
          y: 20,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        })

        // Full-bleed Hero Ken-Burns scroll scrub (Altitude + Pear style)
        gsap.fromTo(
          '.hero-bg-media',
          { scale: 1.09, yPercent: 0 },
          {
            scale: 1.0,
            yPercent: 9,
            ease: 'none',
            scrollTrigger: {
              trigger: '#hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        )

        // Monumental watermark horizontal drift on scroll (Ultra + Weblove style)
        gsap.to('.hero-watermark', {
          xPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        })

        // Dark studio botanical centerpiece scale scrub (Apple Ultra / Pear focal reveal)
        gsap.fromTo(
          '.botanical-stage-img',
          { scale: 0.93 },
          {
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: '#craft',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        )

        // Agronomy photo gentle parallax
        gsap.to('.agronomy-parallax', {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#seasons',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })

        // Subtle section upward motion without hiding content at opacity 0
        ScrollTrigger.batch('.cinematic-rise', {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              y: 24,
              duration: 0.6,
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

    return list.map((item, idx) => ({
      id: item.id,
      indexLabel: String(idx + 1).padStart(2, '0'),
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
      // ignore in headless mode
    }
  }

  const copyInquiryMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedInquiry)
      setCopiedInquiry(true)
      window.setTimeout(() => setCopiedInquiry(false), 2400)
    } catch {
      // ignore in headless mode
    }
  }

  const mailtoHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    lang === 'my'
      ? `ကုန်ပစ္စည်းစျေးနှုန်းမေးမြန်းခြင်း - ${currentInterestProduct.title.my}`
      : `Product Inquiry - ${currentInterestProduct.title.en}`
  )}&body=${encodeURIComponent(formattedInquiry)}`

  return (
    <div ref={pageRef} className="min-h-screen bg-[#07140F] text-[#F6F4EC] overflow-x-clip">
      {/* WHISPER-THIN FLOATING GLASS HEADER (Mobile-First) */}
      <header className="fixed top-3 inset-x-3 sm:top-4 sm:inset-x-6 z-50 pointer-events-none">
        <div className="pointer-events-auto max-w-6xl mx-auto h-13 sm:h-15 px-3 sm:px-5 rounded-full bg-[#07140F]/72 backdrop-blur-xl border border-white/14 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.7)] flex items-center justify-between gap-2">
          <a href="#hero" className="flex items-center gap-2.5 min-w-0 focus-visible:outline-none">
            <BrandMark compact />
            <div className="leading-tight min-w-0">
              <p className="font-editorial font-bold text-sm sm:text-base text-white tracking-tight truncate">
                {lang === 'my' ? BUSINESS.shortNameMy : BUSINESS.shortNameEn}
              </p>
              <p className="text-[10px] tracking-[0.14em] uppercase text-[#9CC5A6] hidden sm:block">
                Agri Business Group
              </p>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs xl:text-sm font-medium text-white/78 hover:text-[#F3D185] transition-colors cursor-pointer"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {/* Instant Burmese / English Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full p-0.5 bg-white/10 border border-white/14"
            >
              <button
                type="button"
                onClick={() => setLang('my')}
                className={cn(
                  'px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer',
                  lang === 'my'
                    ? 'bg-[#F6F4EC] text-[#07140F]'
                    : 'text-white/75 hover:text-white'
                )}
              >
                မြန်မာ
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={cn(
                  'px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer',
                  lang === 'en'
                    ? 'bg-[#F6F4EC] text-[#07140F]'
                    : 'text-white/75 hover:text-white'
                )}
              >
                EN
              </button>
            </div>

            <a
              href={BUSINESS.phoneHref}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6F4EC] hover:bg-[#F3D185] text-[#07140F] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden w-9 h-9 rounded-full bg-white/10 border border-white/14 flex items-center justify-center text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Sleek Full-Width Mobile Glass Sheet */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto lg:hidden mt-2 max-w-6xl mx-auto rounded-3xl bg-[#091A13]/96 backdrop-blur-2xl border border-white/14 p-4 shadow-2xl space-y-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3 px-4 rounded-2xl text-sm font-medium text-white/90 hover:bg-white/10"
              >
                <span>{t(item.label)}</span>
                <ArrowRight className="w-4 h-4 text-[#D4A13E]" />
              </a>
            ))}
            <div className="pt-2 grid grid-cols-2 gap-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#F6F4EC] text-[#07140F] text-xs font-bold"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-white/10 text-white text-xs font-semibold border border-white/14"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ============================================================ */}
        {/* ACT I — FULL-BLEED 100SVH CINEMATIC HERO (Ref 3 + Ref 4)     */}
        {/* ============================================================ */}
        <section
          id="hero"
          className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#07140F]"
        >
          {/* Full-bleed edge-to-edge sunrise Myanmar paddy field photography */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="./images/hero-fields.jpg"
              alt={t({
                my: 'မြန်မာ့ရွှေရောင်နံနက်ခင်း စပါးခင်းနှင့် စိုက်ပျိုးမြေမြင်ကွင်း',
                en: 'Golden-hour sunrise over lush irrigated Myanmar rice paddies',
              })}
              className="hero-bg-media w-full h-full object-cover object-center will-change-transform"
            />
            {/* Cinematic gradient scrims: top clarity for floating nav, deep forest fade at bottom */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#07140F]/72 via-[#07140F]/22 to-[#07140F]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07140F]/82 via-[#07140F]/35 to-transparent" />
          </div>

          {/* Lightweight 60fps floating golden pollen & morning dew motes */}
          <AmbientFieldCanvas className="opacity-85" />

          {/* Monumental Architectural Watermark across upper horizon (Ref 1 + Ref 2) */}
          <div
            aria-hidden="true"
            className="hero-watermark pointer-events-none select-none absolute top-[18%] sm:top-[16%] inset-x-0 flex justify-center overflow-hidden"
          >
            <span className="font-editorial font-bold uppercase tracking-[-0.04em] text-[15vw] sm:text-[12vw] leading-none text-white/[0.08] whitespace-nowrap">
              FARMER&apos;S FRIEND
            </span>
          </div>

          {/* Lower-Left Anchored Editorial Typography (Mobile-First Safe Padding) */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 sm:pb-14 lg:pb-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl space-y-5">
                <div className="hero-lift inline-flex max-w-full items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/18 text-[11px] sm:text-xs font-semibold tracking-wide text-[#F3D185]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{t(HERO_COPY.eyebrow)}</span>
                </div>

                <h1 className="hero-lift font-editorial font-bold tracking-tight text-white text-[36px] sm:text-[54px] lg:text-[66px] leading-[1.15]">
                  {lang === 'my' ? (
                    <>
                      <span className="block">{HERO_COPY.titleLine1.my}</span>
                      <span className="block">{HERO_COPY.titleLine2.my}</span>
                      <span className="block text-[#F3D185] mt-1">{HERO_COPY.titleHighlight.my}</span>
                    </>
                  ) : (
                    <>
                      <span className="block">Rooted in trust.</span>
                      <span className="block">
                        Built for{' '}
                        <em className="font-normal italic text-[#F3D185]">stronger harvests.</em>
                      </span>
                    </>
                  )}
                </h1>

                <p className="hero-lift text-sm sm:text-base lg:text-lg text-[#D8E7DC] max-w-xl leading-relaxed">
                  {t(HERO_COPY.subtitle)}
                </p>

                <div className="hero-lift flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={BUSINESS.phoneHref}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#F6F4EC] hover:bg-[#F3D185] text-[#07140F] font-bold text-sm shadow-[0_14px_34px_-10px_rgba(243,209,133,0.45)] transition-all cursor-pointer"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>
                      {t(HERO_COPY.ctaPrimary)} — {BUSINESS.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href="#products"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md text-white border border-white/22 font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <span>{t(HERO_COPY.ctaSecondary)}</span>
                    <ArrowDown className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Right Minimal Live Coordinates & Scroll Cue (Desktop) */}
              <div className="hero-lift hidden lg:flex flex-col items-end text-right gap-4 shrink-0 pb-1">
                <div className="rounded-2xl bg-[#0B1E16]/75 backdrop-blur-xl border border-white/14 px-5 py-4 max-w-xs space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4ADE80]">
                    {t(HERO_COPY.cardBadge)}
                  </p>
                  <p className="text-xs text-[#D4E6D9] leading-relaxed">
                    {t(HERO_COPY.cardCaption)}
                  </p>
                </div>
                <a
                  href="#craft"
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-white/60 hover:text-[#F3D185] transition-colors"
                >
                  <span>{t({ my: 'အောက်သို့ဆွဲကြည့်ရန်', en: 'Scroll to explore' })}</span>
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* ACT II — DARK STUDIO BOTANICAL SPOTLIGHT (Ref 1 + Ref 4)     */}
        {/* ============================================================ */}
        <section
          id="craft"
          className="relative py-20 sm:py-28 lg:py-32 bg-[#07140F] ambient-grid-dark overflow-hidden"
        >
          {/* Ambient radial golden-emerald studio glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[820px] sm:h-[520px] rounded-full opacity-35 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(212,161,62,0.34) 0%, rgba(21,128,61,0.22) 48%, transparent 74%)',
            }}
          />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-14 cinematic-rise">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A13E]">
                {t({
                  my: 'စစ်မှန်သော အရည်အသွေး  •  မြန်မာ့စိုက်ပျိုးရေးမိတ်ဖက်',
                  en: 'ENGINEERED FOR FIELD RELIABILITY',
                })}
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-white leading-tight">
                {lang === 'my' ? (
                  <>
                    စိုက်ခင်းတိုင်းအတွက်{' '}
                    <span className="text-[#F3D185]">စိတ်ချရသော စံနှုန်း</span>
                  </>
                ) : (
                  <>
                    Every bag verified.{' '}
                    <em className="font-normal italic text-[#F3D185]">Every season ready.</em>
                  </>
                )}
              </h2>
            </div>

            {/* Dramatic Rim-Lit Botanical Studio Centerpiece */}
            <div className="relative max-w-4xl mx-auto mb-14 sm:mb-20">
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 flex items-center justify-center"
              >
                <span className="font-editorial font-bold uppercase tracking-[-0.04em] text-[20vw] sm:text-[148px] text-white/[0.045] leading-none">
                  HARVEST
                </span>
              </div>

              <div className="relative rounded-[32px] overflow-hidden radial-fade-mask">
                <img
                  src="./images/botanical-spotlight.jpg"
                  alt={t({
                    my: 'ရွှေရောင်စပါးနှံများနှင့် စိမ်းလန်းသော စပါးရွက်များ',
                    en: 'Studio spotlight of golden ripe Myanmar paddy panicles and dew-kissed green leaves',
                  })}
                  className="botanical-stage-img w-full aspect-[16/10] sm:aspect-[16/9] object-cover will-change-transform"
                />
              </div>
            </div>

            {/* 3 Hairline Editorial Pillars (Apple / Swiss Minimalism) */}
            <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/12 cinematic-rise">
              {HERO_COPY.trustPoints.map((pt, i) => (
                <div key={i} className="py-7 md:py-8 md:px-7 first:md:pl-0 last:md:pr-0 space-y-2">
                  <span className="font-mono text-xs font-semibold text-[#D4A13E]">
                    0{i + 1}
                  </span>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                    {t(pt.label)}
                  </h3>
                  <p className="text-sm text-[#A9C4B3] leading-relaxed">{t(pt.detail)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* ACT III — INTERACTIVE SPOTLIGHT PRODUCT CATALOG (21st.dev)   */}
        {/* ============================================================ */}
        <section id="products" className="relative py-18 sm:py-24 bg-[#091812] border-t border-white/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="cinematic-rise flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#4ADE80]">
                  {t({ my: 'စိုက်ပျိုးရေးသုံး ကုန်ပစ္စည်းကဏ္ဍများ', en: 'AGRICULTURAL INPUT PORTFOLIO' })}
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {t({
                    my: 'စိုက်ခင်းအတွက် လိုအပ်သမျှ တစ်နေရာတည်းတွင် စုံလင်စွာ',
                    en: 'Complete Inputs for Every Crop Stage',
                  })}
                </h2>
                <p className="text-sm sm:text-base text-[#B0C9BA]">
                  {t({
                    my: 'ကုန်ပစ္စည်းအမျိုးအစား ရွေးချယ်ကြည့်ရှုပြီး ကတ်တစ်ခုချင်းစီကို နှိပ်၍ စျေးနှုန်းတိုက်ရိုက်မေးမြန်းနိုင်ပါသည်။',
                    en: 'Filter by input category or tap any card to pre-fill a direct wholesale or farm-direct inquiry.',
                  })}
                </p>
              </div>

              {/* Mobile-First Horizontal Scroll-Snap Category Tabs */}
              <div
                role="tablist"
                aria-label="Product categories"
                className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap pb-1 sm:pb-0"
              >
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
                        'shrink-0 min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border whitespace-nowrap',
                        active
                          ? 'bg-[#F6F4EC] text-[#07140F] border-[#F6F4EC] shadow-md'
                          : 'bg-white/6 text-[#C6DFCC] border-white/12 hover:border-[#D4A13E]/60 hover:text-white'
                      )}
                    >
                      {t(cat.label)}
                    </button>
                  )
                })}
              </div>
            </div>

            <SpotlightCatalog items={filteredProducts} />
          </div>
        </section>

        {/* ============================================================ */}
        {/* ACT IV — LIGHT EDITORIAL GALLERY SHIFT (Ref 2 + Ref 4)       */}
        {/* ============================================================ */}
        <div className="bg-[#F6F4EC] text-[#12372A]">
          {/* SEASONAL MYANMAR CROP PROGRAMS */}
          <section id="seasons" className="py-18 sm:py-24 lg:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Full-Bleed Architectural Agronomy Photograph */}
                <div className="lg:col-span-5 cinematic-rise">
                  <div className="relative rounded-[28px] overflow-hidden border border-[#12372A]/12 shadow-[0_28px_60px_-24px_rgba(18,55,42,0.3)] bg-[#12372A]">
                    <img
                      src="./images/agronomy-care.jpg"
                      alt={t({
                        my: 'စိုက်ပျိုးရေးပညာရှင်က စိမ်းလန်းသော စပါးပင်နှင့် နှမ်းပင်များကို စစ်ဆေးနေပုံ',
                        en: 'Agronomist inspecting healthy dew-covered crops in fertile soil',
                      })}
                      className="agronomy-parallax w-full aspect-[4/3.4] sm:aspect-[4/3.8] object-cover scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07140F]/82 via-[#07140F]/15 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F3D185]">
                        {t({ my: 'လက်တွေ့စိုက်ပျိုးရေး အကြံပေးမှု', en: 'FIELD AGRONOMY SUPPORT' })}
                      </p>
                      <p className="font-editorial text-lg font-medium mt-1 leading-snug">
                        {t({
                          my: 'သီးနှံအမျိုးအစားနှင့် ရာသီအလိုက် မှန်ကန်သော ဆေးနှင့်မြေဩဇာ ရွေးချယ်မှု',
                          en: 'Right nutrition & protection matched to every Myanmar growing season',
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Interactive Seasonal Guide */}
                <div className="lg:col-span-7 space-y-6 cinematic-rise">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A16207]">
                      {t({ my: 'မြန်မာ့ရာသီအလိုက် စိုက်ပျိုးရေးအစီအစဉ်', en: 'SEASONAL CROP PROGRAMS' })}
                    </p>
                    <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#12372A] leading-tight">
                      {t({
                        my: 'ရာသီအလိုက် အထွက်တိုးစေမည့် တွဲဖက်အသုံးပြုပုံများ',
                        en: 'Tailored Programs for Myanmar Growing Seasons',
                      })}
                    </h2>
                  </div>

                  {/* Mobile-Friendly Swipeable Season Tabs */}
                  <div
                    role="tablist"
                    aria-label="Myanmar crop seasons"
                    className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
                  >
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
                            'shrink-0 min-h-[44px] px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border whitespace-nowrap',
                            active
                              ? 'bg-[#12372A] text-white border-[#12372A] shadow-sm'
                              : 'bg-[#FCFBF7] text-[#12372A] border-[#D4E2D4] hover:border-[#15803D]'
                          )}
                        >
                          <span>{t(prog.tab)}</span>
                          <span
                            className={cn(
                              'ml-1.5 text-[11px] font-normal',
                              active ? 'text-[#C6DFCC]' : 'text-[#475569]'
                            )}
                          >
                            ({t(prog.window)})
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="rounded-[24px] bg-[#FCFBF7] border border-[#D4E2D4] p-5 sm:p-8 shadow-xs space-y-5">
                    <div className="space-y-2">
                      <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#A16207]/12 text-[#854D0E]">
                        {t(currentSeason.window)}
                      </span>
                      <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#12372A]">
                        {t(currentSeason.headline)}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#3B5246] leading-relaxed">
                        {t(currentSeason.summary)}
                      </p>
                    </div>

                    <ul className="space-y-3 pt-1">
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

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <a
                        href={BUSINESS.phoneHref}
                        className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#12372A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <Phone className="w-4 h-4" />
                        <span>
                          {t({
                            my: 'သီးနှံအလိုက် အကြံဉာဏ်တောင်းရန်',
                            en: 'Ask for Crop Advice',
                          })}
                        </span>
                      </a>
                      <span className="text-xs font-medium text-[#475569]">
                        Viber / Hotline: {BUSINESS.phoneDisplay}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* EDITORIAL INK-FLOOD FAQ (21st.dev kedhareswer/slit-type-faq) */}
          <section id="faq" className="py-16 sm:py-24 border-t border-[#D4E2D4]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 cinematic-rise">
              <EditorialFaq
                items={FAQ_ITEMS.map((item) => ({
                  id: item.id,
                  question: t(item.question),
                  answer: t(item.answer),
                  tag: t(item.tag),
                }))}
                eyebrow={t({ my: 'သိလိုသည်များ', en: 'FREQUENTLY ASKED QUESTIONS' })}
                heading={t({
                  my: 'မှာယူခြင်းနှင့် ပို့ဆောင်ရေးဆိုင်ရာ မေးခွန်းများ',
                  en: 'Orders, Pricing & Nationwide Delivery',
                })}
                intro={t({
                  my: 'လက်ကားစျေးနှုန်း၊ ကားဂိတ်ပို့ဆောင်ရေးနှင့် သီးနှံအကြံပြုချက်များအတွက် အောက်ပါမေးခွန်းများတွင် ရှာဖွေနိုင်ပါသည်။',
                  en: 'Search answers about wholesale agro-dealer pricing, regional highway cargo, and stock guarantees.',
                })}
                searchPlaceholder={t({ my: 'မေးခွန်းရှာရန်...', en: 'Search questions...' })}
                emptyLabel={t({
                  my: 'ကိုက်ညီသော မေးခွန်းမရှိသေးပါ။ 09 408 888 900 သို့ တိုက်ရိုက်မေးမြန်းနိုင်ပါသည်။',
                  en: 'No matching questions found. Call 09 408 888 900 directly.',
                })}
                contactPrompt={t({
                  my: 'အခြားသိလိုသည့် ကုန်ပစ္စည်း သို့မဟုတ် နေ့စဉ်ပေါက်စျေး ရှိပါသလား။',
                  en: 'Need a specific fertilizer brand or live daily quote?',
                })}
                contactLabel={t({
                  my: 'အောက်ပါ အော်ဒါပုံစံမှတစ်ဆင့် မေးမြန်းပါ →',
                  en: 'Jump to direct inquiry desk →',
                })}
                contactHref="#contact"
              />
            </div>
          </section>
        </div>

        {/* ============================================================ */}
        {/* ACT V — DARK WHOLESALE SHOWCASE & BOLD FINALE (Ref 2)        */}
        {/* ============================================================ */}
        <section id="distribution" className="relative py-20 sm:py-28 bg-[#07140F] text-[#F6F4EC] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full opacity-25 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(212,161,62,0.45) 0%, rgba(21,128,61,0.18) 55%, transparent 75%)',
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 space-y-8 cinematic-rise">
                <div className="space-y-3">
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A13E]">
                    {t({ my: 'လက်ကားကိုယ်စားလှယ်နှင့် နယ်ပို့ဆောင်ရေး', en: 'WHOLESALE & NATIONWIDE DISPATCH' })}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                    {t({
                      my: 'ရန်ကုန်မှ တစ်နိုင်ငံလုံးသို့ မြန်ဆန်စိတ်ချစွာ ဖြန့်ဖြူးပေးနေသည်',
                      en: 'Yangon Dispatch to Every Township in Myanmar',
                    })}
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8CFC0] max-w-2xl leading-relaxed">
                    {t({
                      my: 'နယ်မြို့စိုက်ပျိုးရေးဆေးဆိုင်များနှင့် စိုက်ပျိုးရေးလုပ်ငန်းရှင်များအတွက် စာရင်းပေးပို့ရုံဖြင့် စနစ်တကျ ထုပ်ပိုးပြီး သက်ဆိုင်ရာကားဂိတ်အရောက် အမြန်ဆုံး စီစဉ်ပေးပါသည်။',
                      en: 'Built for agro-dealers and commercial growers: send one stock list, confirm live rates, and get consolidated highway cargo-gate dispatch from Yangon.',
                    })}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {WHOLESALE_STEPS.map((st) => (
                    <div
                      key={st.step}
                      className="rounded-2xl bg-[#0D2119] border border-white/10 p-5 space-y-3 hover:border-[#D4A13E]/40 transition-colors"
                    >
                      <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#D4A13E] text-[#07140F]">
                        {st.step}
                      </span>
                      <h3 className="font-editorial text-lg font-semibold text-white leading-snug">
                        {t(st.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A9C4B3] leading-relaxed">
                        {t(st.desc)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#C6DFCC]">
                  <span className="inline-flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#4ADE80]" />
                    {t({ my: 'အဝေးပြေးကားဂိတ်အရောက် ပို့ဆောင်', en: 'Highway Cargo Gate Drop-off' })}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#D4A13E]" />
                    {t({ my: 'စနစ်တကျ ထုပ်ပိုးစစ်ဆေးပြီးမှ ပေးပို့', en: 'Verified & Sealed Packing' })}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 cinematic-rise">
                <div className="rounded-[28px] overflow-hidden border border-white/14 shadow-2xl">
                  <img
                    src="./images/supply-harvest.jpg"
                    alt={t({
                      my: 'စပါး၊ ပဲမျိုးစုံနှင့် စိုက်ပျိုးရေးမျိုးစေ့ထွက်ကုန်များ',
                      en: 'Golden Myanmar paddy grains, pulses, and healthy seedlings on weathered teak wood',
                    })}
                    className="w-full aspect-[4/3.4] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOLD FINALE CONTACT & VIBER/EMAIL ORDER CONCIERGE */}
        <section
          id="contact"
          className="relative py-20 sm:py-28 bg-gradient-to-b from-[#07140F] via-[#0B2219] to-[#07140F] border-t border-white/10 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-28 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(212,161,62,0.45) 0%, rgba(21,128,61,0.28) 52%, transparent 75%)',
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Bold Finale & Verified Contacts */}
              <div className="lg:col-span-5 space-y-6 cinematic-rise">
                <div className="space-y-3">
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#F3D185]">
                    {t({ my: 'တိုက်ရိုက်ဆက်သွယ် မှာယူရန်', en: 'DIRECT ORDER & DEALER DESK' })}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-white leading-[1.15]">
                    {lang === 'my' ? (
                      <>
                        သီးနှံအထွက်တိုးဖို့{' '}
                        <span className="text-[#F3D185]">ယနေ့ပဲ ဆက်သွယ်လိုက်ပါ</span>
                      </>
                    ) : (
                      <>
                        Let&apos;s grow your{' '}
                        <em className="font-normal italic text-[#F3D185]">best season yet.</em>
                      </>
                    )}
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8CFC0] leading-relaxed">
                    {t({
                      my: 'လက်လီဝယ်ယူမှု၊ နယ်မြို့လက်ကားကိုယ်စားလှယ် ချိတ်ဆက်မှုနှင့် သီးနှံဆိုင်ရာ တိုင်ပင်ဆွေးနွေးမှုများအတွက် တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်။',
                      en: 'Reach our Yangon hub directly for retail purchases, agro-dealer wholesale rates, or seasonal crop recommendations.',
                    })}
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Direct Phone Card */}
                  <div className="rounded-2xl bg-[#0D2119]/90 border border-white/12 p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-[#D4A13E] text-[#07140F] flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-[#9CC5A6]">
                          {t({ my: 'ဖုန်း / Viber အော်ဒါလိုင်း', en: 'Phone / Viber Hotline' })}
                        </p>
                        <a
                          href={BUSINESS.phoneHref}
                          className="text-lg font-bold text-white hover:text-[#F3D185] block truncate"
                        >
                          {BUSINESS.phoneDisplay}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={copyPhone}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/18 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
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
                    className="rounded-2xl bg-[#0D2119]/90 border border-white/12 hover:border-[#D4A13E]/50 p-4 sm:p-5 flex items-center gap-3.5 transition-colors cursor-pointer"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white/8 text-[#4ADE80] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#9CC5A6]">
                        {t({ my: 'အီးမေးလ် (B2B / စျေးနှုန်းတောင်းရန်)', en: 'Email (B2B & Quotes)' })}
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white truncate">
                        {BUSINESS.email}
                      </p>
                    </div>
                  </a>

                  {/* Address Card */}
                  <div className="rounded-2xl bg-[#0D2119]/90 border border-white/12 p-4 sm:p-5 flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-white/8 text-[#F3D185] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#9CC5A6]">
                        {t({ my: 'ရန်ကုန် ဖြန့်ဖြူးရေးလိပ်စာ', en: 'Yangon Distribution Hub' })}
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white">
                        {t(BUSINESS.address)}
                      </p>
                    </div>
                  </div>

                  {/* Official Facebook Page */}
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-2xl bg-[#F6F4EC] hover:bg-[#F3D185] text-[#07140F] p-4 sm:p-5 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-[#3B5246]">
                        {t({ my: 'တရားဝင် Facebook စာမျက်နှာ', en: 'Official Facebook Page' })}
                      </p>
                      <p className="text-sm sm:text-base font-bold mt-0.5">{BUSINESS.nameEn}</p>
                    </div>
                    <ExternalLink className="w-5 h-5 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Right Obsidian Glass Interactive Quick Inquiry Composer */}
              <div className="lg:col-span-7 cinematic-rise">
                <div className="rounded-[28px] bg-[#0D2119]/92 backdrop-blur-xl border border-white/14 p-5 sm:p-8 shadow-2xl space-y-5">
                  <div className="space-y-1.5">
                    <h3 className="font-editorial text-2xl font-semibold text-white">
                      {t({
                        my: 'အမြန်စျေးနှုန်းမေးမြန်းရန် စာစီပုံစံ',
                        en: 'Quick Price & Stock Inquiry Composer',
                      })}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A9C4B3]">
                      {t({
                        my: 'အောက်ပါအချက်များကို ရွေးချယ်ပြီး Viber/SMS ပို့ရန် စာသားကူးယူနိုင်သလို အီးမေးလ်ဖြင့် တိုက်ရိုက်ပို့နိုင်ပါသည်။',
                        en: 'Pick your order tier & product line to copy a ready-to-send Viber/SMS message or email directly.',
                      })}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-[#9CC5A6]">
                      {t({ my: 'ဝယ်ယူမည့်အမျိုးအစား', en: 'Order Tier' })}
                    </label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setBuyerType('dealer')}
                        className={cn(
                          'min-h-[44px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer',
                          buyerType === 'dealer'
                            ? 'bg-[#F6F4EC] text-[#07140F] border-[#F6F4EC]'
                            : 'bg-white/6 text-[#D4E6D9] border-white/12 hover:border-[#D4A13E]/60'
                        )}
                      >
                        {t({ my: 'လက်ကား / နယ်ဆိုင်', en: 'Wholesale / Dealer' })}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBuyerType('farmer')}
                        className={cn(
                          'min-h-[44px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer',
                          buyerType === 'farmer'
                            ? 'bg-[#F6F4EC] text-[#07140F] border-[#F6F4EC]'
                            : 'bg-white/6 text-[#D4E6D9] border-white/12 hover:border-[#D4A13E]/60'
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
                        className="text-[11px] font-semibold uppercase tracking-wider text-[#9CC5A6]"
                      >
                        {t({ my: 'ကုန်ပစ္စည်းအမျိုးအစား', en: 'Product Line' })}
                      </label>
                      <select
                        id="product-select"
                        value={selectedInterest}
                        onChange={(e) => setSelectedInterest(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#07140F] border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#D4A13E]"
                      >
                        {PRODUCT_LINES.map((p) => (
                          <option key={p.id} value={p.id} className="bg-[#07140F] text-white">
                            {t(p.title)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="township-input"
                        className="text-[11px] font-semibold uppercase tracking-wider text-[#9CC5A6]"
                      >
                        {t({ my: 'မြို့နယ် / ပို့ဆောင်မည့်ဒေသ', en: 'Township / Region' })}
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
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#07140F] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#D4A13E]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="note-input"
                      className="text-[11px] font-semibold uppercase tracking-wider text-[#9CC5A6]"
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
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#07140F] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#D4A13E]"
                    />
                  </div>

                  <div className="rounded-xl bg-[#07140F]/85 border border-white/10 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F3D185] mb-1.5">
                      {t({ my: 'ပေးပို့မည့်စာသား နမူနာ', en: 'Message Preview' })}
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#D8E7DC] leading-relaxed">
                      {formattedInquiry}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={copyInquiryMessage}
                      className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#D4A13E] hover:bg-[#F3D185] text-[#07140F] text-sm font-bold transition-colors cursor-pointer"
                    >
                      {copiedInquiry ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>
                            {t({
                              my: 'စာသားကူးပြီး — Viber/SMS ပို့နိုင်ပါပြီ',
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
                              en: 'Copy for Viber / SMS',
                            })}
                          </span>
                        </>
                      )}
                    </button>

                    <a
                      href={mailtoHref}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/8 hover:bg-white/15 text-white border border-white/15 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Mail className="w-4 h-4 text-[#F3D185]" />
                      <span>{t({ my: 'အီးမေးလ်ဖြင့်ပို့ရန်', en: 'Send Email' })}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* EDITORIAL FOOTER (extra mobile bottom padding to clear sticky dock) */}
      <footer className="bg-[#050E0A] text-[#9CC5A6] border-t border-white/8 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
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
              <p className="text-sm text-[#B8CFC0] pt-1">{t(BUSINESS.address)}</p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-[#C6DFCC] hover:text-[#F3D185] transition-colors"
                >
                  {t(item.label)}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7FA68B]">
            <p>© {new Date().getFullYear()} {BUSINESS.nameEn}.</p>
            <div className="flex flex-wrap items-center gap-3">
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

      {/* STICKY MOBILE-FIRST THUMB-ZONE QUICK ACTION DOCK */}
      <div
        aria-label="Quick mobile actions"
        className="md:hidden fixed bottom-3 inset-x-3 z-50"
      >
        <div className="rounded-2xl bg-[#07140F]/92 backdrop-blur-xl border border-white/16 p-1.5 shadow-[0_18px_40px_-8px_rgba(0,0,0,0.85)] grid grid-cols-3 gap-1.5">
          <a
            href={BUSINESS.phoneHref}
            className="min-h-[44px] rounded-xl bg-[#D4A13E] text-[#07140F] flex items-center justify-center gap-1.5 text-xs font-bold"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>{t({ my: 'ဖုန်းဆက်ရန်', en: 'Call Now' })}</span>
          </a>
          <a
            href="#contact"
            className="min-h-[44px] rounded-xl bg-white/10 text-white flex items-center justify-center gap-1.5 text-xs font-semibold"
          >
            <MessageSquareText className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
            <span>{t({ my: 'စျေးနှုန်းမေး', en: 'Quote' })}</span>
          </a>
          <a
            href={BUSINESS.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] rounded-xl bg-white/10 text-white flex items-center justify-center gap-1.5 text-xs font-semibold"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#F3D185] shrink-0" />
            <span>Facebook</span>
          </a>
        </div>
      </div>
    </div>
  )
}
