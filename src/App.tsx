import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  ArrowDown,
  ArrowRight,
  Award,
  Check,
  CloudSun,
  Copy,
  Droplets,
  ExternalLink,
  HelpCircle,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  Package,
  Phone,
  ShieldCheck,
  Sprout,
  Truck,
  Users,
  Wheat,
  Wrench,
  X,
} from 'lucide-react'
import { useLang } from './i18n'
import {
  BUSINESS,
  FAQ_ITEMS,
  FARMER_QUIZ,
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

/** Real Farmer's Friend Co., Ltd circular emblem logo featuring their farmer & advisor mascots */
function RealBrandLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dims =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-11 h-11'
  return (
    <div
      className={cn(
        dims,
        'rounded-full bg-white p-0.5 ring-2 ring-[#78C832]/55 shadow-[0_6px_18px_-4px_rgba(0,0,0,0.55)] overflow-hidden shrink-0'
      )}
    >
      <img
        src="./images/real-logo.jpg"
        alt="Farmer's Friend Co., Ltd official logo with Myanmar farmer and agricultural advisor mascots"
        className="w-full h-full object-cover rounded-full"
      />
    </div>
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
  const [quizChoice, setQuizChoice] = useState<string | null>(null)
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null)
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
        // 1. Scrubbed Top Reading Progress Hairline
        gsap.fromTo(
          '.scroll-progress-bar',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: pageRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.25,
            },
          }
        )

        // 2. Hero Crisp Entrance Lift (solid opacity so never flashes blank)
        gsap.from('.hero-lift', {
          y: 22,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        })

        // 3. Full-bleed Hero Ken-Burns Zoom + Parallax Scrub
        gsap.fromTo(
          '.hero-bg-media',
          { scale: 1.1, yPercent: 0 },
          {
            scale: 1.0,
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: '#hero',
              start: 'top top',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        )

        // 4. Monumental Hero Watermark Horizontal Scrub Drift
        gsap.to('.hero-watermark', {
          xPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.85,
          },
        })

        // 5. Scroll-Scrubbed Kinetic Slogan Marquee Ribbon
        gsap.fromTo(
          '.slogan-marquee-track',
          { xPercent: 0 },
          {
            xPercent: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: '.slogan-marquee-wrap',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        )

        // 6. Dark Studio Botanical Centerpiece 3D Perspective Tilt + Scale Scrub
        gsap.fromTo(
          '.botanical-stage-img',
          { scale: 0.9, rotateX: 9, y: 24 },
          {
            scale: 1.05,
            rotateX: 0,
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: '#craft',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          }
        )

        // 7. Scroll-Scrubbed Clip-Path Photo Curtain Reveals (Pear / Awwwards style)
        gsap.utils.toArray<HTMLElement>('.curtain-frame').forEach((frame) => {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(10% 3% 0% 3% round 32px)', y: 26 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 28px)',
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top 92%',
                end: 'top 36%',
                scrub: 0.7,
              },
            }
          )
        })

        // 8. Agronomy Image Smooth Inner Parallax
        gsap.to('.agronomy-parallax', {
          yPercent: -7,
          ease: 'none',
          scrollTrigger: {
            trigger: '#seasons',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        })

        // 9. Staggered Section, Card & Timeline Lifts (never leaves invisible at opacity 0)
        ScrollTrigger.batch('.cinematic-rise', {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              y: 28,
              scale: 0.985,
              duration: 0.65,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform',
              overwrite: true,
            }),
        })

        ScrollTrigger.batch('.wholesale-step-card', {
          start: 'top 90%',
          once: true,
          onEnter: (batch) =>
            gsap.from(batch, {
              y: 34,
              rotateX: 8,
              duration: 0.7,
              stagger: 0.12,
              ease: 'power3.out',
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
            `Hello ${BUSINESS.companyEn},`,
            `Order Type: ${roleLabel}`,
            `Product Line: ${currentInterestProduct.title.en}`,
            township.trim() ? `Township / Delivery Destination: ${township.trim()}` : '',
            inquiryNote.trim() ? `Details: ${inquiryNote.trim()}` : '',
            'Please share current availability and pricing.',
          ]

    return lines.filter(Boolean).join('\n')
  }, [buyerType, currentInterestProduct, township, inquiryNote, lang])

  const copyPhone = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num)
      setCopiedPhone(num)
      window.setTimeout(() => setCopiedPhone(null), 2200)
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

  const selectedQuizOpt = FARMER_QUIZ.options.find((o) => o.id === quizChoice)

  return (
    <div ref={pageRef} className="min-h-screen bg-[#07140F] text-[#F6F4EC] overflow-x-clip">
      {/* SCRUBBED GOLDEN-LIME SCROLL PROGRESS HAIRLINE */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar fixed top-0 inset-x-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-[#78C832] via-[#E6B83C] to-[#4ADE80]"
      />

      {/* FLOATING GLASS HEADER WITH REAL LOGO (Mobile-First) */}
      <header className="fixed top-3 inset-x-3 sm:top-4 sm:inset-x-6 z-50 pointer-events-none">
        <div className="pointer-events-auto max-w-6xl mx-auto h-14 sm:h-16 px-2.5 sm:px-5 rounded-full bg-[#07140F]/76 backdrop-blur-xl border border-white/14 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.75)] flex items-center justify-between gap-2">
          <a href="#hero" className="flex items-center gap-2.5 min-w-0 focus-visible:outline-none">
            <RealBrandLogo size="sm" />
            <div className="leading-tight min-w-0">
              <p className="font-display-mm text-sm sm:text-base text-white truncate">
                {lang === 'my' ? BUSINESS.shortNameMy : BUSINESS.shortNameEn}
              </p>
              <p className="text-[10px] tracking-[0.12em] uppercase text-[#9BE25C] hidden sm:block">
                FARMER&apos;S FRIEND CO., LTD
              </p>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs xl:text-sm font-medium text-white/80 hover:text-[#F3D185] transition-colors cursor-pointer"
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
              href={BUSINESS.phonePrimaryHref}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6F4EC] hover:bg-[#E6B83C] text-[#07140F] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BUSINESS.phonePrimaryDisplay}</span>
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
                <ArrowRight className="w-4 h-4 text-[#E6B83C]" />
              </a>
            ))}
            <div className="pt-2 grid grid-cols-2 gap-2">
              <a
                href={BUSINESS.phonePrimaryHref}
                className="inline-flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-[#F6F4EC] text-[#07140F] text-xs font-bold"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{BUSINESS.phonePrimaryDisplay}</span>
              </a>
              <a
                href={BUSINESS.phoneSecondaryHref}
                className="inline-flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-white/10 text-white text-xs font-semibold border border-white/14"
              >
                <Phone className="w-3.5 h-3.5 text-[#78C832]" />
                <span>{BUSINESS.phoneSecondaryDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ============================================================ */}
        {/* ACT I — FULL-BLEED 100SVH CINEMATIC HERO                     */}
        {/* ============================================================ */}
        <section
          id="hero"
          className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-[#07140F]"
        >
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="./images/hero-fields.jpg"
              alt={t({
                my: 'မြန်မာ့ရွှေရောင်နံနက်ခင်း စပါးခင်းနှင့် စိုက်ပျိုးမြေမြင်ကွင်း',
                en: 'Golden-hour sunrise over lush irrigated Myanmar rice paddies',
              })}
              className="hero-bg-media w-full h-full object-cover object-center will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#07140F]/76 via-[#07140F]/24 to-[#07140F]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#07140F]/86 via-[#07140F]/38 to-transparent" />
          </div>

          <AmbientFieldCanvas className="opacity-85" />

          {/* Monumental Architectural Watermark */}
          <div
            aria-hidden="true"
            className="hero-watermark pointer-events-none select-none absolute top-[17%] sm:top-[15%] inset-x-0 flex justify-center overflow-hidden"
          >
            <span className="font-editorial font-bold uppercase tracking-[-0.03em] text-[14vw] sm:text-[11.5vw] leading-none text-white/[0.08] whitespace-nowrap">
              FARMER&apos;S FRIEND
            </span>
          </div>

          {/* Lower-Left Editorial Typography (Custom MM Nayone Display Font + Generous Spacing) */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 sm:pb-14 lg:pb-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl space-y-5">
                <div className="hero-lift inline-flex max-w-full items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#78C832]/35 text-[11px] sm:text-xs font-semibold text-[#E6B83C]">
                  <MapPin className="w-3.5 h-3.5 text-[#78C832] shrink-0" />
                  <span className="truncate">{t(HERO_COPY.eyebrow)}</span>
                </div>

                <h1 className="hero-lift font-display-mm text-white text-[34px] sm:text-[52px] lg:text-[62px] py-1">
                  {lang === 'my' ? (
                    <>
                      <span className="block">{HERO_COPY.titleLine1.my}</span>
                      <span className="block">{HERO_COPY.titleLine2.my}</span>
                      <span className="block text-[#E6B83C] drop-shadow-[0_4px_20px_rgba(230,184,60,0.3)]">
                        {HERO_COPY.titleHighlight.my}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="block font-bold">Rooted in Myanmar soil.</span>
                      <span className="block">
                        Built for{' '}
                        <em className="font-normal italic text-[#E6B83C]">golden harvests.</em>
                      </span>
                    </>
                  )}
                </h1>

                <p className="hero-lift text-sm sm:text-base lg:text-[17px] text-[#DAE9DE] max-w-xl leading-relaxed">
                  {t(HERO_COPY.subtitle)}
                </p>

                <div className="hero-lift flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={BUSINESS.phonePrimaryHref}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#F6F4EC] hover:bg-[#E6B83C] text-[#07140F] font-bold text-sm shadow-[0_14px_34px_-10px_rgba(230,184,60,0.45)] transition-all cursor-pointer"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>
                      {t(HERO_COPY.ctaPrimary)} — {BUSINESS.phonePrimaryDisplay}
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

              {/* Right Verified Facebook Community Card (Desktop) */}
              <div className="hero-lift hidden lg:flex flex-col items-end text-right gap-4 shrink-0 pb-1">
                <div className="rounded-2xl bg-[#0B1E16]/82 backdrop-blur-xl border border-white/14 p-5 max-w-xs space-y-2.5 text-left">
                  <div className="flex items-center gap-3">
                    <RealBrandLogo size="sm" />
                    <div>
                      <p className="text-[11px] font-bold text-[#9BE25C]">
                        {t(HERO_COPY.cardBadge)}
                      </p>
                      <p className="text-[11px] text-white/60">
                        {BUSINESS.phoneSecondaryDisplay} • {BUSINESS.phonePrimaryDisplay}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#D4E6D9] leading-relaxed">
                    {t(HERO_COPY.cardCaption)}
                  </p>
                </div>
                <a
                  href="#craft"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase text-white/60 hover:text-[#E6B83C] transition-colors"
                >
                  <span>{t({ my: 'အောက်သို့ဆွဲကြည့်ရန်', en: 'Scroll to explore' })}</span>
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* SCROLL-SCRUBBED KINETIC SLOGAN MARQUEE RIBBON                */}
        {/* ============================================================ */}
        <div className="slogan-marquee-wrap relative py-4 bg-[#0D2218] border-y border-white/10 overflow-hidden">
          <div className="slogan-marquee-track flex items-center gap-10 whitespace-nowrap will-change-transform">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="flex items-center gap-10 shrink-0">
                <span className="font-display-mm text-base sm:text-lg text-[#E6B83C]">
                  {BUSINESS.slogan.my}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#78C832]" />
                <span className="text-xs sm:text-sm font-semibold uppercase text-white/80">
                  {BUSINESS.companyEn}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#E6B83C]" />
                <span className="text-xs sm:text-sm font-semibold text-[#9BE25C]">
                  {BUSINESS.phoneSecondaryDisplay}  •  {BUSINESS.phonePrimaryDisplay}
                </span>
                <span className="w-2 h-2 rounded-full bg-[#78C832]" />
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* ACT II — REAL MASCOT CREST & DARK STUDIO SPOTLIGHT           */}
        {/* ============================================================ */}
        <section
          id="craft"
          className="relative py-20 sm:py-28 lg:py-32 bg-[#07140F] ambient-grid-dark overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] sm:w-[820px] sm:h-[520px] rounded-full opacity-35 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(230,184,60,0.34) 0%, rgba(120,200,50,0.18) 48%, transparent 74%)',
            }}
          />

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Real Brand Mascot Logo + Heritage Crest Header */}
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto space-y-4 mb-10 sm:mb-14 cinematic-rise">
              <RealBrandLogo size="lg" />
              <p className="text-xs font-semibold text-[#9BE25C]">
                {t(BUSINESS.followersLabel)}
              </p>
              <h2 className="font-display-mm text-3xl sm:text-5xl text-white">
                {lang === 'my' ? (
                  <>
                    <span className="block sm:inline">စိုက်ခင်းတိုင်းအတွက်</span>{' '}
                    <span className="inline-block text-[#E6B83C]">စိတ်ချရသော စံနှုန်း</span>
                  </>
                ) : (
                  <>
                    Every bottle verified.{' '}
                    <em className="font-editorial font-normal italic text-[#E6B83C]">
                      Every season ready.
                    </em>
                  </>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#B8CFC0]">
                {t({
                  my: 'တောင်သူဦးကြီးနှင့် စိုက်ပျိုးရေးအကြံပေး မိတ်ဖက်အဖြစ် ရန်ကုန်မှတစ်ဆင့် မြန်မာတစ်နိုင်ငံလုံးရှိ စိုက်ခင်းများသို့ စစ်မှန်သော စိုက်ပျိုးရေးသုံးပစ္စည်းများ ဖြန့်ဖြူးပေးလျက်ရှိပါသည်။',
                  en: 'Standing side-by-side with Myanmar growers as trusted field advisors—delivering authentic agro-inputs from Yangon to every farming township.',
                })}
              </p>
            </div>

            {/* Dramatic 3D Perspective-Tilting Botanical Studio Centerpiece */}
            <div className="stage-perspective relative max-w-4xl mx-auto mb-14 sm:mb-20">
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 flex items-center justify-center"
              >
                <span className="font-editorial font-bold uppercase text-[20vw] sm:text-[148px] text-white/[0.045] leading-none">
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

            {/* 3 Hairline Editorial Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/12 divide-y md:divide-y-0 md:divide-x divide-white/12 cinematic-rise">
              {HERO_COPY.trustPoints.map((pt, i) => (
                <div key={i} className="py-7 md:py-8 md:px-7 first:md:pl-0 last:md:pr-0 space-y-2.5">
                  <span className="font-mono text-xs font-semibold text-[#78C832]">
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
        {/* ACT III — INTERACTIVE SPOTLIGHT PRODUCT CATALOG              */}
        {/* ============================================================ */}
        <section id="products" className="relative py-18 sm:py-24 bg-[#091812] border-t border-white/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="cinematic-rise flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold text-[#9BE25C]">
                  {t({ my: 'စိုက်ပျိုးရေးသုံး ကုန်ပစ္စည်းကဏ္ဍများ', en: 'AGRICULTURAL INPUT PORTFOLIO' })}
                </p>
                <h2 className="font-display-mm text-3xl sm:text-4xl lg:text-5xl text-white">
                  {t({
                    my: 'စိုက်ခင်းအတွက် လိုအပ်သမျှ တစ်နေရာတည်းတွင်',
                    en: 'Complete Inputs for Every Crop Stage',
                  })}
                </h2>
                <p className="text-sm sm:text-base text-[#B0C9BA]">
                  {t({
                    my: 'ဟိုက်ပါဆိုးနစ် အပါအဝင် ကုန်ပစ္စည်းအမျိုးအစား ရွေးချယ်ကြည့်ရှုပြီး ကတ်ကိုနှိပ်၍ စျေးနှုန်းတိုက်ရိုက်မေးမြန်းနိုင်ပါသည်။',
                    en: 'Filter by input category or tap any card to pre-fill a direct wholesale or farm-direct inquiry.',
                  })}
                </p>
              </div>

              {/* Mobile-First Horizontal Swipeable Filter Pills */}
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
                        'shrink-0 min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border whitespace-nowrap',
                        active
                          ? 'bg-[#F6F4EC] text-[#07140F] border-[#F6F4EC] shadow-md'
                          : 'bg-white/6 text-[#C6DFCC] border-white/12 hover:border-[#78C832]/60 hover:text-white'
                      )}
                    >
                      {t(cat.label)}
                    </button>
                  )
                })}
              </div>
            </div>

            <SpotlightCatalog items={filteredProducts} />

            {/* Real Facebook Community Programs Strip (Weather + Rewards + Quiz) */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 cinematic-rise">
              <div className="rounded-2xl bg-[#0D2119] border border-white/10 p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#78C832]/15 text-[#9BE25C] flex items-center justify-center shrink-0">
                  <CloudSun className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-sm text-white">
                    {t({ my: 'အပတ်စဉ် မိုးလေဝသခန့်မှန်းချက်', en: 'Weekly Farmer Weather Outlook' })}
                  </p>
                  <p className="text-xs text-[#A9C4B3] leading-relaxed">
                    {t({
                      my: 'စိုက်ပျိုးချိန်နှင့် ဆေးဖျန်းချိန် မှန်ကန်စေရန် အပတ်စဉ် မိုးလေဝသသတင်းများ တင်ပေးပါသည်။',
                      en: 'Regular weekly rainfall & regional field outlooks shared on our official Facebook page.',
                    })}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#0D2119] border border-white/10 p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#E6B83C]/15 text-[#E6B83C] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-sm text-white">
                    {t({ my: 'ရာသီအလိုက် ကံစမ်းမဲနှင့် ဆုလက်ဆောင်များ', en: 'Seasonal Farmer Reward Promos' })}
                  </p>
                  <p className="text-xs text-[#A9C4B3] leading-relaxed">
                    {t({
                      my: 'ဟိုက်ပါဆိုးနစ် ဝယ်ယူသူများနှင့် အားပေးသော တောင်သူများအတွက် ကျေးဇူးတုံ့ပြန် ကံစမ်းမဲအစီအစဉ်များ။',
                      en: 'Instant-win cash prizes and festival giveaway programs appreciating loyal Myanmar growers.',
                    })}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#0D2119] border border-white/10 p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#4ADE80] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-sm text-white">
                    {t({ my: 'ဦးကြီးတို့... ဖြေကြည့်ပါ ဗဟုသုတကဏ္ဍ', en: 'Interactive Farmer Knowledge Q&A' })}
                  </p>
                  <p className="text-xs text-[#A9C4B3] leading-relaxed">
                    {t({
                      my: 'သီးနှံပိုးမွှားနှင့် အာဟာရဆိုင်ရာ လက်တွေ့မေးခွန်းများကို တောင်သူ ၉,၁၀၀+ နှင့်အတူ ဆွေးနွေးနိုင်ပါသည်။',
                      en: 'Practical crop-care quizzes and community tips shared with 9,100+ Myanmar farmers.',
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* ACT IV — LIGHT EDITORIAL GALLERY SHIFT + INTERACTIVE QUIZ    */}
        {/* ============================================================ */}
        <div className="bg-[#F6F4EC] text-[#12372A]">
          <section id="seasons" className="py-18 sm:py-24 lg:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Clip-Path Scrubbed Curtain Reveal Photography */}
                <div className="lg:col-span-5">
                  <div className="curtain-frame relative rounded-[28px] overflow-hidden border border-[#12372A]/12 shadow-[0_28px_60px_-24px_rgba(18,55,42,0.3)] bg-[#12372A] will-change-transform">
                    <img
                      src="./images/agronomy-care.jpg"
                      alt={t({
                        my: 'စိုက်ပျိုးရေးပညာရှင်က စိမ်းလန်းသော စပါးပင်နှင့် နှမ်းပင်များကို စစ်ဆေးနေပုံ',
                        en: 'Agronomist inspecting healthy dew-covered crops in fertile soil',
                      })}
                      className="agronomy-parallax w-full aspect-[4/3.4] sm:aspect-[4/3.8] object-cover scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07140F]/84 via-[#07140F]/15 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <p className="text-xs font-semibold text-[#E6B83C]">
                        {t({ my: 'လက်တွေ့စိုက်ပျိုးရေး အကြံပေးမှု', en: 'FIELD AGRONOMY SUPPORT' })}
                      </p>
                      <p className="font-editorial text-lg font-medium mt-1">
                        {t({
                          my: 'သီးနှံအမျိုးအစားနှင့် ရာသီအလိုက် မှန်ကန်သော ဆေးနှင့်မြေဩဇာ ရွေးချယ်မှု',
                          en: 'Right nutrition & protection matched to every Myanmar growing season',
                        })}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Seasonal Guide + Interactive Quiz */}
                <div className="lg:col-span-7 space-y-6 cinematic-rise">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-[#A16207]">
                      {t({ my: 'မြန်မာ့ရာသီအလိုက် စိုက်ပျိုးရေးအစီအစဉ်', en: 'SEASONAL CROP PROGRAMS' })}
                    </p>
                    <h2 className="font-display-mm text-3xl sm:text-4xl lg:text-[42px] text-[#12372A]">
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
                              : 'bg-[#FCFBF7] text-[#12372A] border-[#D4E2D4] hover:border-[#146632]'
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

                  <div className="rounded-[24px] bg-[#FCFBF7] border border-[#D4E2D4] p-5 sm:p-7 shadow-xs space-y-5">
                    <div className="space-y-2">
                      <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-[#146632]/10 text-[#146632]">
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
                          <span className="w-6 h-6 rounded-full bg-[#146632]/12 text-[#146632] flex items-center justify-center shrink-0 mt-1">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-sm sm:text-[15px] text-[#12372A] font-medium">
                            {t(step)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive "ဦးကြီးတို့... ဖြေကြည့်ပါ" Mini Crop Quiz */}
                  <div className="rounded-[24px] bg-[#EBF3EC] border border-[#146632]/20 p-5 sm:p-6 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#146632]">
                      <HelpCircle className="w-4 h-4 shrink-0" />
                      <span>{t(FARMER_QUIZ.eyebrow)}</span>
                    </div>
                    <p className="font-editorial text-base sm:text-lg font-semibold text-[#12372A]">
                      {t(FARMER_QUIZ.question)}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {FARMER_QUIZ.options.map((opt) => {
                        const chosen = quizChoice === opt.id
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setQuizChoice(opt.id)}
                            className={cn(
                              'min-h-[48px] text-left px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer',
                              chosen
                                ? opt.correct
                                  ? 'bg-[#146632] text-white border-[#146632]'
                                  : 'bg-[#991B1B] text-white border-[#991B1B]'
                                : 'bg-[#FCFBF7] text-[#12372A] border-[#D4E2D4] hover:border-[#146632]'
                            )}
                          >
                            {t(opt.label)}
                          </button>
                        )
                      })}
                    </div>
                    {selectedQuizOpt && (
                      <div className="rounded-xl bg-[#FCFBF7] border border-[#146632]/25 p-4 text-xs sm:text-sm text-[#12372A] leading-relaxed">
                        {t(selectedQuizOpt.explanation)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* EDITORIAL INK-FLOOD FAQ */}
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
                  my: 'လက်ကားစျေးနှုန်း၊ ကားဂိတ်ပို့ဆောင်ရေးနှင့် ဟိုက်ပါဆိုးနစ် အစီအစဉ်များအတွက် အောက်ပါမေးခွန်းများတွင် ရှာဖွေနိုင်ပါသည်။',
                  en: 'Search answers about wholesale agro-dealer pricing, regional highway cargo, and Hyper Sonic programs.',
                })}
                searchPlaceholder={t({ my: 'မေးခွန်းရှာရန်...', en: 'Search questions...' })}
                emptyLabel={t({
                  my: 'ကိုက်ညီသော မေးခွန်းမရှိသေးပါ။ 09-40 8888 900 သို့ တိုက်ရိုက်မေးမြန်းနိုင်ပါသည်။',
                  en: 'No matching questions found. Call 09-40 8888 900 directly.',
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
        {/* ACT V — DARK WHOLESALE SHOWCASE & BOLD FINALE                */}
        {/* ============================================================ */}
        <section id="distribution" className="relative py-20 sm:py-28 bg-[#07140F] text-[#F6F4EC] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full opacity-25 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(120,200,50,0.4) 0%, rgba(230,184,60,0.22) 55%, transparent 75%)',
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-3 cinematic-rise">
                  <p className="text-xs font-semibold text-[#E6B83C]">
                    {t({ my: 'လက်ကားကိုယ်စားလှယ်နှင့် နယ်ပို့ဆောင်ရေး', en: 'WHOLESALE & NATIONWIDE DISPATCH' })}
                  </p>
                  <h2 className="font-display-mm text-3xl sm:text-4xl lg:text-5xl text-white">
                    {t({
                      my: 'ရန်ကုန်မှ တစ်နိုင်ငံလုံးသို့ မြန်ဆန်စိတ်ချစွာ',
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

                <div className="stage-perspective grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {WHOLESALE_STEPS.map((st) => (
                    <div
                      key={st.step}
                      className="wholesale-step-card rounded-2xl bg-[#0D2119] border border-white/10 p-5 space-y-3 hover:border-[#78C832]/45 transition-colors will-change-transform"
                    >
                      <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#E6B83C] text-[#07140F]">
                        {st.step}
                      </span>
                      <h3 className="font-editorial text-lg font-semibold text-white">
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
                    <Truck className="w-4 h-4 text-[#78C832]" />
                    {t({ my: 'အဝေးပြေးကားဂိတ်အရောက် ပို့ဆောင်', en: 'Highway Cargo Gate Drop-off' })}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#E6B83C]" />
                    {t({ my: 'စနစ်တကျ ထုပ်ပိုးစစ်ဆေးပြီးမှ ပေးပို့', en: 'Verified & Sealed Packing' })}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="curtain-frame rounded-[28px] overflow-hidden border border-white/14 shadow-2xl will-change-transform">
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
                'radial-gradient(circle, rgba(230,184,60,0.42) 0%, rgba(120,200,50,0.22) 52%, transparent 75%)',
            }}
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Verified Contacts (BOTH real cover-photo hotlines!) */}
              <div className="lg:col-span-5 space-y-6 cinematic-rise">
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#E6B83C]">
                    {t({ my: 'တိုက်ရိုက်ဆက်သွယ် မှာယူရန်', en: 'DIRECT ORDER & DEALER DESK' })}
                  </p>
                  <h2 className="font-display-mm text-3xl sm:text-5xl text-white">
                    {lang === 'my' ? (
                      <>
                        သီးနှံအထွက်တိုးဖို့{' '}
                        <span className="text-[#E6B83C]">ယနေ့ပဲ ဆက်သွယ်လိုက်ပါ</span>
                      </>
                    ) : (
                      <>
                        Let&apos;s grow your{' '}
                        <em className="font-editorial font-normal italic text-[#E6B83C]">
                          best season yet.
                        </em>
                      </>
                    )}
                  </h2>
                  <p className="text-sm sm:text-base text-[#B8CFC0] leading-relaxed">
                    {t(BUSINESS.slogan)}
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Dual Verified Phone Hotlines */}
                  {[
                    {
                      label: { my: 'ဖုန်း / Viber အော်ဒါလိုင်း (၁)', en: 'Order & Viber Hotline 1' },
                      num: BUSINESS.phonePrimaryDisplay,
                      href: BUSINESS.phonePrimaryHref,
                    },
                    {
                      label: { my: 'ဖုန်း / Viber အော်ဒါလိုင်း (၂)', en: 'Order & Viber Hotline 2' },
                      num: BUSINESS.phoneSecondaryDisplay,
                      href: BUSINESS.phoneSecondaryHref,
                    },
                  ].map((line, i) => (
                    <div
                      key={i}
                      className="rounded-2xl bg-[#0D2119]/90 border border-white/12 p-4 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={cn(
                            'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
                            i === 0 ? 'bg-[#E6B83C] text-[#07140F]' : 'bg-[#78C832] text-[#07140F]'
                          )}
                        >
                          <Phone className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-[#9CC5A6]">{t(line.label)}</p>
                          <a
                            href={line.href}
                            className="text-base sm:text-lg font-bold text-white hover:text-[#E6B83C] block truncate"
                          >
                            {line.num}
                          </a>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyPhone(line.num)}
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/18 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
                      >
                        {copiedPhone === line.num ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#78C832]" />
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
                  ))}

                  {/* Email Card */}
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="rounded-2xl bg-[#0D2119]/90 border border-white/12 hover:border-[#E6B83C]/50 p-4 flex items-center gap-3.5 transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/8 text-[#9BE25C] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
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
                  <div className="rounded-2xl bg-[#0D2119]/90 border border-white/12 p-4 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white/8 text-[#E6B83C] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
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
                    className="rounded-2xl bg-[#F6F4EC] hover:bg-[#E6B83C] text-[#07140F] p-4 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <RealBrandLogo size="sm" />
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-[#3B5246]">
                          {t(BUSINESS.followersLabel)}
                        </p>
                        <p className="text-sm font-bold truncate">{BUSINESS.nameEn}</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Right Obsidian Glass Interactive Quick Inquiry Composer */}
              <div className="lg:col-span-7 cinematic-rise">
                <div className="rounded-[28px] bg-[#0D2119]/92 backdrop-blur-xl border border-white/14 p-5 sm:p-8 shadow-2xl space-y-5">
                  <div className="space-y-1.5">
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
                      {t({
                        my: 'အမြန်စျေးနှုန်းမေးမြန်းရန်',
                        en: 'Quick Price & Stock Inquiry',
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
                    <label className="text-xs font-semibold text-[#9CC5A6]">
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
                            : 'bg-white/6 text-[#D4E6D9] border-white/12 hover:border-[#78C832]/60'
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
                            : 'bg-white/6 text-[#D4E6D9] border-white/12 hover:border-[#78C832]/60'
                        )}
                      >
                        {t({ my: 'တောင်သူ / လက်လီ', en: 'Farmer / Retail' })}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="product-select" className="text-xs font-semibold text-[#9CC5A6]">
                        {t({ my: 'ကုန်ပစ္စည်းအမျိုးအစား', en: 'Product Line' })}
                      </label>
                      <select
                        id="product-select"
                        value={selectedInterest}
                        onChange={(e) => setSelectedInterest(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#07140F] border border-white/15 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#E6B83C]"
                      >
                        {PRODUCT_LINES.map((p) => (
                          <option key={p.id} value={p.id} className="bg-[#07140F] text-white">
                            {t(p.title)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="township-input" className="text-xs font-semibold text-[#9CC5A6]">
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
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#07140F] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#E6B83C]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="note-input" className="text-xs font-semibold text-[#9CC5A6]">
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
                        my: 'ဥပမာ - ဟိုက်ပါဆိုးနစ် ၁ ဖာနှင့် မိုးစပါးမြေဩဇာ စျေးနှုန်းသိလိုပါသည်',
                        en: 'e.g. Need wholesale quote for Hyper Sonic cases and compound NPK',
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#07140F] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:ring-2 focus:ring-[#E6B83C]"
                    />
                  </div>

                  <div className="rounded-xl bg-[#07140F]/85 border border-white/10 p-4">
                    <p className="text-xs font-semibold text-[#E6B83C] mb-1.5">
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
                      className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#E6B83C] hover:bg-[#F3D185] text-[#07140F] text-sm font-bold transition-colors cursor-pointer"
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
                      <Mail className="w-4 h-4 text-[#E6B83C]" />
                      <span>{t({ my: 'အီးမေးလ်ဖြင့်ပို့ရန်', en: 'Send Email' })}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* EDITORIAL FOOTER */}
      <footer className="bg-[#050E0A] text-[#9CC5A6] border-t border-white/8 pb-24 md:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
            <div className="space-y-2 max-w-md">
              <div className="flex items-center gap-3">
                <RealBrandLogo size="md" />
                <div>
                  <p className="font-display-mm text-lg text-white">
                    {lang === 'my' ? BUSINESS.nameMy : BUSINESS.companyEn}
                  </p>
                  <p className="text-xs text-[#9BE25C]">{t(BUSINESS.slogan)}</p>
                </div>
              </div>
              <p className="text-sm text-[#B8CFC0] pt-1">{t(BUSINESS.address)}</p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-[#C6DFCC] hover:text-[#E6B83C] transition-colors"
                >
                  {t(item.label)}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7FA68B]">
            <p>© {new Date().getFullYear()} {BUSINESS.companyEn}.</p>
            <div className="flex flex-wrap items-center gap-3">
              <a href={BUSINESS.phoneSecondaryHref} className="hover:text-white">
                {BUSINESS.phoneSecondaryDisplay}
              </a>
              <span>•</span>
              <a href={BUSINESS.phonePrimaryHref} className="hover:text-white">
                {BUSINESS.phonePrimaryDisplay}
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
      <div aria-label="Quick mobile actions" className="md:hidden fixed bottom-3 inset-x-3 z-50">
        <div className="rounded-2xl bg-[#07140F]/94 backdrop-blur-xl border border-white/16 p-1.5 shadow-[0_18px_40px_-8px_rgba(0,0,0,0.85)] grid grid-cols-3 gap-1.5">
          <a
            href={BUSINESS.phonePrimaryHref}
            className="min-h-[44px] rounded-xl bg-[#E6B83C] text-[#07140F] flex items-center justify-center gap-1.5 text-xs font-bold"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" />
            <span>{t({ my: 'ဖုန်းဆက်ရန်', en: 'Call Now' })}</span>
          </a>
          <a
            href="#contact"
            className="min-h-[44px] rounded-xl bg-white/10 text-white flex items-center justify-center gap-1.5 text-xs font-semibold"
          >
            <MessageSquareText className="w-3.5 h-3.5 text-[#78C832] shrink-0" />
            <span>{t({ my: 'စျေးနှုန်းမေး', en: 'Quote' })}</span>
          </a>
          <a
            href={BUSINESS.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] rounded-xl bg-white/10 text-white flex items-center justify-center gap-1.5 text-xs font-semibold"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#E6B83C] shrink-0" />
            <span>Facebook</span>
          </a>
        </div>
      </div>
    </div>
  )
}
