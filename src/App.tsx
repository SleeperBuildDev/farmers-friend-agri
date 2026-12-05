import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight, Check, Copy, Menu, Phone, X } from 'lucide-react'
import {
  BUSINESS,
  DIORAMA_COPY,
  FARMER_QUIZ,
  HERO_COPY,
  NAV_ITEMS,
  ORDER_STEPS,
  PRODUCT_CATEGORIES,
  PRODUCT_LINES,
  SEASON_PROGRAMS,
  type CategoryKey,
} from './content'
import { PinnedCinema } from './components/PinnedCinema'
import {
  ScrollFrameCanvas,
  type ScrollFrameCanvasHandle,
} from './components/ScrollFrameCanvas'
import { useLang } from './i18n'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const { lang, setLang, t } = useLang()

  const rootRef = useRef<HTMLDivElement>(null)
  const heroTrackRef = useRef<HTMLElement>(null)
  const heroCanvasWrapRef = useRef<HTMLDivElement>(null)
  const heroCanvasRef = useRef<ScrollFrameCanvasHandle>(null)
  const heroPrimaryCopyRef = useRef<HTMLDivElement>(null)
  const heroFlightCaptionRef = useRef<HTMLDivElement>(null)
  const heroFlightBarRef = useRef<HTMLDivElement>(null)

  const dioramaStageRef = useRef<HTMLDivElement>(null)
  const dioramaWrapRef = useRef<HTMLDivElement>(null)
  const dioramaCanvasRef = useRef<ScrollFrameCanvasHandle>(null)
  const dioramaOrbitBarRef = useRef<HTMLDivElement>(null)

  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Catalog state
  const [category, setCategory] = useState<CategoryKey>('all')
  const [activeProductId, setActiveProductId] = useState<string>(PRODUCT_LINES[0].id)

  // Season & quiz state
  const [seasonId, setSeasonId] = useState<string>(SEASON_PROGRAMS[0].id)
  const [quizChoice, setQuizChoice] = useState<string | null>(null)

  // Contact inquiry composer state
  const [buyerName, setBuyerName] = useState('')
  const [buyerTown, setBuyerTown] = useState('')
  const [buyerOrder, setBuyerOrder] = useState('')
  const [copied, setCopied] = useState(false)

  const visibleProducts = useMemo(() => {
    if (category === 'all') return PRODUCT_LINES
    return PRODUCT_LINES.filter((p) => p.category === category)
  }, [category])

  const activeProduct = useMemo(() => {
    return (
      visibleProducts.find((p) => p.id === activeProductId) ??
      visibleProducts[0] ??
      PRODUCT_LINES[0]
    )
  }, [visibleProducts, activeProductId])

  const activeSeason = useMemo(() => {
    return SEASON_PROGRAMS.find((s) => s.id === seasonId) ?? SEASON_PROGRAMS[0]
  }, [seasonId])

  const selectedQuizOption = useMemo(() => {
    return FARMER_QUIZ.options.find((o) => o.id === quizChoice) ?? null
  }, [quizChoice])

  // Track dark glass header state + post-hero mobile sticky bar
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 48)
      const heroEnd = (heroTrackRef.current?.offsetHeight ?? window.innerHeight) - window.innerHeight * 0.35
      setPastHero(y > Math.max(window.innerHeight * 0.85, heroEnd))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Refresh ScrollTrigger once web fonts settle or language switches
  useEffect(() => {
    let active = true
    const refresh = () => {
      if (active) ScrollTrigger.refresh()
    }
    const timer = window.setTimeout(refresh, 160)
    document.fonts?.ready.then(refresh).catch(() => {})
    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [lang])

  // 60fps GSAP scroll-scrubbed Veo videos (Hero Fly-Through + 3D Diorama Orbit) + mouse depth
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Scrubbed top scroll progress hairline
        gsap.to('.scroll-hairline', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        })

        // 2. Act I — Scroll-scrubbed 80-frame Gemini Veo Sunrise Rice-Field Drone Fly-Through
        if (heroTrackRef.current) {
          const heroState = { progress: 0 }
          gsap.to(heroState, {
            progress: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: heroTrackRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.35,
            },
            onUpdate: () => {
              const p = heroState.progress
              heroCanvasRef.current?.setProgress(p)
              if (heroFlightBarRef.current) {
                heroFlightBarRef.current.style.transform = `scaleX(${Math.max(0.06, p)})`
              }
              if (heroPrimaryCopyRef.current) {
                const fadeOut = Math.max(0, Math.min(1, (p - 0.16) / 0.34))
                heroPrimaryCopyRef.current.style.opacity = String(1 - fadeOut)
                heroPrimaryCopyRef.current.style.transform = `translate3d(0, ${-fadeOut * 44}px, 0)`
              }
              if (heroFlightCaptionRef.current) {
                const fadeIn = Math.max(0, Math.min(1, (p - 0.52) / 0.24))
                const fadeEnd = Math.max(0, Math.min(1, (p - 0.88) / 0.12))
                const vis = fadeIn * (1 - fadeEnd * 0.5)
                heroFlightCaptionRef.current.style.opacity = String(vis)
                heroFlightCaptionRef.current.style.transform = `translate3d(0, ${(1 - fadeIn) * 28}px, 0)`
              }
            },
          })
        }

        // 3. Act II — Scroll-scrubbed 80-frame Gemini Veo 3D Isometric Myanmar Farm Turntable Orbit
        if (dioramaStageRef.current) {
          const dioState = { progress: 0 }
          gsap.to(dioState, {
            progress: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: dioramaStageRef.current,
              start: 'top 86%',
              end: 'bottom 14%',
              scrub: 0.4,
            },
            onUpdate: () => {
              const p = dioState.progress
              dioramaCanvasRef.current?.setProgress(p)
              if (dioramaOrbitBarRef.current) {
                dioramaOrbitBarRef.current.style.transform = `scaleX(${Math.max(0.08, p)})`
              }
            },
          })

          if (dioramaWrapRef.current) {
            gsap.fromTo(
              dioramaWrapRef.current,
              { y: 20, scale: 0.96 },
              {
                y: -14,
                scale: 1.03,
                ease: 'none',
                scrollTrigger: {
                  trigger: dioramaStageRef.current,
                  start: 'top 88%',
                  end: 'bottom 12%',
                  scrub: 0.7,
                },
              },
            )
          }
        }

        // 4. Scrub-illuminated manifesto reading reveal (0.38 -> 1, always readable!)
        gsap.utils.toArray<HTMLElement>('.scrub-line').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0.38 },
            {
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                end: 'top 52%',
                scrub: true,
              },
            },
          )
        })

        // 5. Gentle architectural transform-only lift (never opacity: 0!)
        gsap.utils.toArray<HTMLElement>('.arch-lift').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 20 },
            {
              y: 0,
              duration: 0.75,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            },
          )
        })
      })

      // Desktop live pointer parallax on Hero & 3D Diorama
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const heroEl = heroTrackRef.current
        const heroWrap = heroCanvasWrapRef.current
        const dioEl = dioramaStageRef.current
        const dioWrap = dioramaWrapRef.current

        const cleanups: (() => void)[] = []

        if (heroEl && heroWrap) {
          const qx = gsap.quickTo(heroWrap, 'x', { duration: 0.85, ease: 'power3.out' })
          const qy = gsap.quickTo(heroWrap, 'y', { duration: 0.85, ease: 'power3.out' })
          const onMove = (e: PointerEvent) => {
            const rect = heroEl.getBoundingClientRect()
            const nx = (e.clientX - rect.left) / rect.width - 0.5
            const ny = (e.clientY - rect.top) / window.innerHeight - 0.5
            qx(-nx * 14)
            qy(-ny * 9)
          }
          const onLeave = () => {
            qx(0)
            qy(0)
          }
          heroEl.addEventListener('pointermove', onMove)
          heroEl.addEventListener('pointerleave', onLeave)
          cleanups.push(() => {
            heroEl.removeEventListener('pointermove', onMove)
            heroEl.removeEventListener('pointerleave', onLeave)
          })
        }

        if (dioEl && dioWrap) {
          const qRx = gsap.quickTo(dioWrap, 'rotationX', { duration: 0.65, ease: 'power3.out' })
          const qRy = gsap.quickTo(dioWrap, 'rotationY', { duration: 0.65, ease: 'power3.out' })
          const onMove = (e: PointerEvent) => {
            const rect = dioEl.getBoundingClientRect()
            const nx = (e.clientX - rect.left) / rect.width - 0.5
            const ny = (e.clientY - rect.top) / rect.height - 0.5
            qRy(nx * 8)
            qRx(-ny * 6)
          }
          const onLeave = () => {
            qRy(0)
            qRx(0)
          }
          dioEl.addEventListener('pointermove', onMove)
          dioEl.addEventListener('pointerleave', onLeave)
          cleanups.push(() => {
            dioEl.removeEventListener('pointermove', onMove)
            dioEl.removeEventListener('pointerleave', onLeave)
          })
        }

        return () => cleanups.forEach((fn) => fn())
      })

      return () => mm.revert()
    },
    { scope: rootRef, dependencies: [lang] },
  )

  const handleAskPrice = (productTitle: string) => {
    setBuyerOrder(
      lang === 'my'
        ? `${productTitle} အတွက် စျေးနှုန်းနှင့် လက်ကား/လက်လီ အသေးစိတ် သိလိုပါသည်။`
        : `Please share current pricing and availability for ${productTitle}.`,
    )
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const composedMessage = useMemo(() => {
    const header =
      lang === 'my'
        ? 'တောင်သူမိတ်ဆွေ (Farmer’s Friend Co., Ltd) သို့ စုံစမ်းမေးမြန်းချက်'
        : "Order inquiry for Farmer's Friend Co., Ltd"
    const lines = [
      header,
      buyerName ? `${lang === 'my' ? 'အမည်' : 'Name'}: ${buyerName}` : '',
      buyerTown ? `${lang === 'my' ? 'မြို့နယ်' : 'Township'}: ${buyerTown}` : '',
      buyerOrder
        ? `${lang === 'my' ? 'မှာယူလိုသည်များ' : 'Items'}: ${buyerOrder}`
        : lang === 'my'
          ? 'ဟိုက်ပါဆိုးနစ်နှင့် စိုက်ပျိုးရေးသုံးပစ္စည်း စျေးနှုန်းစာရင်း သိလိုပါသည်။'
          : 'Please share Hyper Sonic and agricultural input pricing.',
    ].filter(Boolean)
    return lines.join('\n')
  }, [lang, buyerName, buyerTown, buyerOrder])

  const handleCopyViber = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    } catch {
      setCopied(false)
    }
  }

  const mailtoHref = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
    lang === 'my' ? 'တောင်သူမိတ်ဆွေ ကုန်ပစ္စည်းမေးမြန်းချက်' : "Farmer's Friend Inquiry",
  )}&body=${encodeURIComponent(composedMessage)}`

  return (
    <div ref={rootRef} className="min-h-screen bg-[#040D08] text-[#F2F5F0]">
      {/* Scrubbed 2px leaf-lime scroll progress hairline */}
      <div
        aria-hidden="true"
        className="scroll-hairline fixed left-0 top-0 z-50 h-[2px] w-full origin-left scale-x-0 bg-[#76C436]"
      />

      {/* Whisper-quiet dark frosted glass architectural header */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#040D08]/88 text-white backdrop-blur-xl'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-4 sm:px-8 lg:h-[72px] lg:px-12">
          {/* Brand mark with real circular mascot logo */}
          <a href="#top" className="flex items-center gap-3 focus:outline-none">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-white/25">
              <img
                src="./images/real-logo.jpg"
                alt={BUSINESS.companyEn}
                className="h-9 w-9 object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-semibold text-white sm:text-base">
                {lang === 'my' ? BUSINESS.shortNameMy : BUSINESS.shortNameEn}
              </span>
              <span className="mt-1 text-[11px] text-white/70">
                {lang === 'my' ? BUSINESS.companyEn : BUSINESS.shortNameMy}
              </span>
            </span>
          </a>

          {/* Frosted glass architectural desktop nav strip */}
          <nav
            aria-label="Primary"
            className={`hidden items-center gap-6 px-5 py-2 text-sm transition-colors lg:flex ${
              scrolled
                ? 'text-white/78'
                : 'bg-black/26 text-white backdrop-blur-md'
            }`}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-[#76C436]"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          {/* Right actions: language toggle + desktop hotline / mobile menu */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center border border-white/24 bg-black/28 text-xs font-medium backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setLang('my')}
                className={`px-2.5 py-1.5 transition-colors ${
                  lang === 'my'
                    ? 'bg-[#146331] text-white'
                    : 'text-white/78 hover:text-white'
                }`}
              >
                မြန်မာ
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1.5 transition-colors ${
                  lang === 'en'
                    ? 'bg-[#146331] text-white'
                    : 'text-white/78 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={BUSINESS.phonePrimaryHref}
              className="hidden items-center gap-2 bg-[#146331] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1A7A3D] lg:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{BUSINESS.phonePrimaryDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-black/28 text-white backdrop-blur-md lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Deep obsidian frosted mobile drawer */}
        {menuOpen && (
          <div className="border-t border-white/10 bg-[#05110A]/96 px-5 py-6 text-white backdrop-blur-xl lg:hidden">
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-base font-medium text-white/90 hover:text-[#76C436]"
                >
                  {t(item.label)}
                </a>
              ))}
            </div>
            <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5 text-sm">
              <a
                href={BUSINESS.phonePrimaryHref}
                className="flex items-center justify-between bg-[#146331] px-4 py-3 font-semibold text-white"
              >
                <span>{BUSINESS.phonePrimaryDisplay}</span>
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.phoneSecondaryHref}
                className="flex items-center justify-between border border-white/20 bg-white/5 px-4 py-3 font-medium text-white"
              >
                <span>{BUSINESS.phoneSecondaryDisplay}</span>
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ACT I — SCROLL-SCRUBBED GEMINI VEO HERO FLY-THROUGH (245svh track, sticky 100svh 60fps canvas) */}
      <section
        id="top"
        ref={heroTrackRef}
        className="relative h-[215svh] w-full bg-[#040D08] sm:h-[245svh]"
      >
        <div className="sticky top-0 h-[100svh] min-h-[620px] max-h-[1080px] w-full overflow-hidden bg-[#040D08]">
          {/* Live 80-frame Gemini Veo Sunrise Rice-Field Drone Fly-Through */}
          <div
            ref={heroCanvasWrapRef}
            className="absolute -inset-3 will-change-transform"
          >
            <ScrollFrameCanvas
              ref={heroCanvasRef}
              folder="./frames/hero"
              frameCount={80}
              fit="cover"
              eager
            />
          </div>

          {/* Whisper-thin sky scrim for top bar readability only */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#040D08]/52 via-[#040D08]/18 to-transparent"
          />

          {/* Localized bottom legibility scrim blending seamlessly into Act II obsidian #040D08 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#040D08] via-[#040D08]/44 to-transparent"
          />

          <div className="relative z-10 mx-auto flex h-full max-w-[1380px] flex-col justify-end px-5 pb-10 pt-24 sm:px-8 sm:pb-14 lg:px-12 lg:pb-16">
            {/* Opening monumental hero typography & CTA (visible immediately at scrollY=0, glides away during flight) */}
            <div ref={heroPrimaryCopyRef} className="grid items-end gap-8 will-change-transform lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="type-display text-[2.2rem] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.34)] sm:text-[3.4rem] lg:text-[4.65rem]">
                  {HERO_COPY.lines.map((line, i) => (
                    <span key={i} className="block">
                      {t(line)}
                    </span>
                  ))}
                </h1>

                <p className="mt-4 max-w-lg text-[15px] text-white/90 sm:mt-5 sm:text-base">
                  {t(HERO_COPY.lead)}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5 sm:mt-8">
                  <a
                    href="#contact"
                    className="inline-flex min-h-[48px] items-center justify-between gap-8 bg-[#146331] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#197A3D]"
                  >
                    <span>{t(HERO_COPY.primaryCta)}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>

                  <a
                    href="#products"
                    className="border-b border-white/65 pb-1 text-sm font-medium text-white transition-colors hover:border-[#76C436] hover:text-[#76C436]"
                  >
                    {t(HERO_COPY.secondaryCta)}
                  </a>
                </div>
              </div>

              <div className="hidden text-right text-sm text-white/82 lg:col-span-4 lg:block">
                <p className="font-medium text-white">{t(BUSINESS.businessType)}</p>
                <p className="mt-1 text-white/75">{t(BUSINESS.address)}</p>
                <p className="mt-2 font-medium text-[#8CE04B]">
                  {BUSINESS.phoneSecondaryDisplay} / {BUSINESS.phonePrimaryDisplay}
                </p>
              </div>
            </div>

            {/* Mid-flight architectural caption that appears smoothly as the drone flies forward */}
            <div
              ref={heroFlightCaptionRef}
              className="pointer-events-none absolute inset-x-5 bottom-24 opacity-0 will-change-transform sm:inset-x-8 sm:bottom-28 lg:inset-x-12 lg:bottom-28"
            >
              <p className="text-sm font-medium text-[#8CE04B]">
                {BUSINESS.companyEn}
              </p>
              <p className="type-display mt-3 max-w-2xl text-[1.65rem] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)] sm:text-[2.4rem] lg:text-[3rem]">
                {lang === 'my' ? (
                  <>
                    <span className="block">စံပယ်လမ်း၊ ရန်ကုန်မှ</span>
                    <span className="block">မြန်မာနိုင်ငံအနှံ့ စိုက်ခင်းများဆီသို့</span>
                  </>
                ) : (
                  'Flying straight from Yangon to every harvest across Myanmar.'
                )}
              </p>
            </div>

            {/* Subtle live flight scrubber indicator */}
            <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-3 text-xs text-white/68 sm:mt-8">
              <span>
                {lang === 'my' ? 'အောက်သို့ဆွဲ၍ စိုက်ခင်းထဲ ပျံသန်းကြည့်ပါ' : 'Scroll to fly through'}
              </span>
              <div className="h-[2px] w-24 overflow-hidden bg-white/20 sm:w-32">
                <div
                  ref={heroFlightBarRef}
                  className="h-full origin-left scale-x-[0.06] bg-[#76C436]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACT II — DARK VOLUMETRIC 3D DIORAMA TURNTABLE STAGE (80-frame Gemini Veo 3D Orbit on Scroll) */}
      <section
        id="overview"
        ref={dioramaStageRef}
        className="relative overflow-hidden bg-[#040D08] py-20 text-[#F2F5F0] sm:py-28 lg:py-32"
      >
        {/* Architectural coordinate grid + warm golden-emerald studio aura */}
        <div aria-hidden="true" className="ambient-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_54%_50%_at_70%_42%,rgba(230,184,60,0.12),rgba(20,99,49,0.10)_42%,transparent_74%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left 5 cols: real mascot crest illuminated cleanly + scrub-lit manifesto */}
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="flex items-center gap-4">
                <span className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1.5 shadow-[0_0_32px_rgba(118,196,54,0.22)] ring-2 ring-[#76C436]/35 sm:h-24 sm:w-24">
                  <img
                    src="./images/real-logo.jpg"
                    alt={BUSINESS.companyEn}
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#8CE04B]">
                    {BUSINESS.companyEn}
                  </p>
                  <p className="mt-1 text-sm text-[#9EB0A4]">
                    {t(DIORAMA_COPY.kicker)}
                  </p>
                </div>
              </div>

              <h2 className="type-display mt-8 text-[1.9rem] text-white sm:text-[2.45rem] lg:text-[2.85rem]">
                <span className="block">{t(DIORAMA_COPY.headlineLine1)}</span>
                <span className="block">{t(DIORAMA_COPY.headlineLine2)}</span>
              </h2>

              <div className="type-editorial mt-7 space-y-3 text-lg text-[#E8EFEA] sm:text-xl lg:text-[1.42rem]">
                {DIORAMA_COPY.manifestoSegments.map((seg, i) => (
                  <p key={i} className="scrub-line">
                    {t(seg)}
                  </p>
                ))}
              </div>
            </div>

            {/* Right 7 cols: Live 80-frame Gemini Veo 3D Isometric Myanmar Farm Orbital Video */}
            <div className="stage-3d order-1 lg:order-2 lg:col-span-7">
              <div
                ref={dioramaWrapRef}
                className="relative mx-auto w-full max-w-[900px] will-change-transform lg:scale-[1.06]"
              >
                <div className="obsidian-feather aspect-video w-full overflow-hidden">
                  <ScrollFrameCanvas
                    ref={dioramaCanvasRef}
                    folder="./frames/diorama"
                    frameCount={80}
                    fit="cover"
                  />
                </div>
                {/* Subtle 3D scroll turntable progress hairline */}
                <div className="mx-auto mt-3 flex max-w-xs items-center justify-between gap-3 text-[11px] text-white/48">
                  <span>{lang === 'my' ? '3D စိုက်ခင်းပုံစံ လှည့်ကြည့်ရန် ဆွဲပါ' : '3D scroll orbit'}</span>
                  <div className="h-[2px] flex-1 overflow-hidden bg-white/14">
                    <div
                      ref={dioramaOrbitBarRef}
                      className="h-full origin-left scale-x-[0.08] bg-[#76C436]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 quiet architectural pillars along 1px luminous hairlines */}
          <div className="mt-16 grid gap-8 sm:mt-24 md:grid-cols-3 lg:gap-12">
            {DIORAMA_COPY.pillars.map((pillar, i) => (
              <div
                key={i}
                className="arch-lift border-t border-white/15 pt-6"
              >
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  {t(pillar.title)}
                </h3>
                <p className="mt-3 text-sm text-[#A5B7AC] sm:text-[15px]">
                  {t(pillar.body)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT III — PINNED OBSIDIAN CINEMA STAGE (#020B08) */}
      <PinnedCinema />

      {/* ACT IV — DEEP FOREST CANOPY ARCHITECTURAL CATALOG (#081710 — rich emerald depth, zero white!) */}
      <section
        id="products"
        className="relative overflow-hidden border-t border-white/10 bg-[#081710] py-20 text-[#F2F5F0] sm:py-28 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_18%_15%,rgba(20,99,49,0.28),transparent_68%),radial-gradient(ellipse_50%_45%_at_88%_82%,rgba(230,184,60,0.08),transparent_70%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm font-medium text-[#76C436]">
                {lang === 'my' ? 'ကုန်ပစ္စည်းအမျိုးအစားများ' : 'Product lines'}
              </p>
              <h2 className="type-display mt-4 text-[1.9rem] text-white sm:text-[2.5rem] lg:text-[3rem]">
                {lang === 'my' ? (
                  <>
                    <span className="inline-block">စိုက်ခင်းတိုင်းအတွက်</span>{' '}
                    <span className="inline-block">စစ်မှန်သော ကုန်ပစ္စည်းများ</span>
                  </>
                ) : (
                  'Complete inputs for every season'
                )}
              </h2>
            </div>

            {/* Full-width hairline category filter */}
            <div className="flex items-center gap-7 overflow-x-auto border-b border-white/14 pb-3.5 no-scrollbar">
              {PRODUCT_CATEGORIES.map((cat) => {
                const isSelected = category === cat.key
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => {
                      setCategory(cat.key)
                      const next =
                        cat.key === 'all'
                          ? PRODUCT_LINES[0]
                          : PRODUCT_LINES.find((p) => p.category === cat.key)
                      if (next) setActiveProductId(next.id)
                    }}
                    className={`relative shrink-0 pb-1 text-sm transition-colors ${
                      isSelected
                        ? 'font-semibold text-[#8CE04B]'
                        : 'text-white/58 hover:text-white'
                    }`}
                  >
                    {t(cat.label)}
                    <span
                      className={`absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#76C436] transition-transform duration-200 origin-left ${
                        isSelected ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
            {/* Desktop sticky editorial visual preview */}
            <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
              <div className="overflow-hidden bg-[#040D08] ring-1 ring-white/12">
                <img
                  key={activeProduct.id}
                  src={activeProduct.image}
                  alt={t(activeProduct.title)}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700"
                />
              </div>
              <div className="mt-5 border-t border-white/14 pt-5">
                <p className="text-xs font-medium text-[#9EB0A4]">
                  {lang === 'my' ? 'အသုံးပြုရန် သီးနှံ' : 'Recommended crops'}
                </p>
                <p className="mt-1.5 text-sm font-medium text-white">
                  {t(activeProduct.usage)}
                </p>
                <button
                  type="button"
                  onClick={() => handleAskPrice(t(activeProduct.title))}
                  className="mt-5 inline-flex items-center gap-3 bg-[#146331] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#1A7A3D]"
                >
                  <span>{lang === 'my' ? 'စျေးနှုန်းမေးမြန်းမည်' : 'Request price list'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Hairline architectural product index */}
            <div className="border-b border-white/14 lg:col-span-7">
              {visibleProducts.map((item) => {
                const isOpen = activeProduct.id === item.id
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setActiveProductId(item.id)}
                    className="border-t border-white/14"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProductId(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 py-6 text-left transition-colors"
                    >
                      <div>
                        <h3
                          className={`text-lg font-semibold transition-colors sm:text-xl ${
                            isOpen ? 'text-[#8CE04B]' : 'text-white'
                          }`}
                        >
                          {t(item.title)}
                        </h3>
                        <p className="mt-1 text-sm text-[#9EB0A4]">
                          {t(item.subtitle)}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-1 shrink-0 text-xl leading-none transition-transform duration-300 ${
                          isOpen ? 'rotate-45 text-[#8CE04B]' : 'text-white/45'
                        }`}
                      >
                        +
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-7">
                        {/* Mobile visual preview inside active row */}
                        <div className="mb-4 overflow-hidden bg-[#040D08] ring-1 ring-white/12 lg:hidden">
                          <img
                            src={item.image}
                            alt={t(item.title)}
                            className="aspect-[16/10] w-full object-cover"
                          />
                        </div>
                        <p className="max-w-xl text-sm text-[#C7D4CC] sm:text-[15px]">
                          {t(item.description)}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pt-2">
                          <span className="text-xs text-[#9EB0A4] lg:hidden">
                            {t(item.usage)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAskPrice(t(item.title))}
                            className="inline-flex items-center gap-2 border-b border-[#76C436] pb-0.5 text-sm font-semibold text-[#8CE04B] transition-opacity hover:opacity-80"
                          >
                            <span>
                              {lang === 'my' ? 'ဤပစ္စည်း စျေးနှုန်းမေးမည်' : 'Inquire about this line'}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ACT V — FULL-BLEED PHOTO-LAYERED ATMOSPHERIC FIELD NOTES, QUIZ & 3-STEP FLOW */}
      <section
        id="seasons"
        className="relative overflow-hidden border-t border-white/10 bg-[#06120B] py-20 text-[#F2F5F0] sm:py-28 lg:py-32"
      >
        {/* Atmospheric full-bleed Myanmar paddy care photography beneath deep emerald cinema veil */}
        <img
          src="./images/agronomy-care.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover object-center opacity-24 blur-[2px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06120B]/88 via-[#07160E]/82 to-[#030906]/96"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 cols: Seasonal crop guide */}
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#76C436]">
                {lang === 'my' ? 'ရာသီအလိုက် စိုက်ပျိုးရေးလမ်းညွှန်' : 'Seasonal crop notes'}
              </p>

              <div className="mt-5 flex items-center gap-6 overflow-x-auto border-b border-white/15 pb-3.5 no-scrollbar">
                {SEASON_PROGRAMS.map((s) => {
                  const isActive = s.id === activeSeason.id
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSeasonId(s.id)}
                      className={`relative shrink-0 pb-1 text-sm transition-colors ${
                        isActive
                          ? 'font-semibold text-white'
                          : 'text-white/55 hover:text-white'
                      }`}
                    >
                      {t(s.tab)}
                      <span
                        className={`absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#76C436] transition-transform duration-200 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>

              <p className="mt-6 text-xs font-medium text-[#9EB0A4]">
                {t(activeSeason.window)}
              </p>
              <h2 className="type-display mt-3 text-[1.75rem] text-white sm:text-[2.25rem]">
                {t(activeSeason.headline)}
              </h2>
              <p className="mt-4 max-w-xl text-sm text-[#C7D4CC] sm:text-[15px]">
                {t(activeSeason.summary)}
              </p>

              <ul className="mt-7 divide-y divide-white/12 border-y border-white/12">
                {activeSeason.checklist.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 py-3.5 text-sm text-[#F2F5F0] sm:text-[15px]"
                  >
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#76C436]" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right 5 cols: Real Facebook "ဦးကြီးတို့... ဖြေကြည့်ပါ" interactive quiz */}
            <div className="border-t border-white/15 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-sm font-semibold text-[#76C436]">
                {t(FARMER_QUIZ.heading)}
              </p>
              <h3 className="type-editorial mt-5 text-xl text-white sm:text-2xl">
                {t(FARMER_QUIZ.question)}
              </h3>

              <div className="mt-6 space-y-3">
                {FARMER_QUIZ.options.map((opt) => {
                  const picked = quizChoice === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setQuizChoice(opt.id)}
                      className={`w-full border px-4 py-3.5 text-left text-sm backdrop-blur-sm transition-colors ${
                        picked
                          ? opt.correct
                            ? 'border-[#76C436] bg-[#146331] text-white'
                            : 'border-[#E6B83C] bg-[#E6B83C]/15 text-white'
                          : 'border-white/20 bg-white/[0.04] text-white/90 hover:border-[#76C436]/75 hover:bg-white/[0.08]'
                      }`}
                    >
                      {t(opt.label)}
                    </button>
                  )
                })}
              </div>

              {selectedQuizOption && (
                <p className="mt-5 border-l-2 border-[#76C436] pl-4 text-sm text-[#DCE7E0]">
                  {t(selectedQuizOption.explanation)}
                </p>
              )}

              <div className="mt-8 border-t border-white/14 pt-5 text-sm text-[#A5B7AC]">
                <p>
                  {lang === 'my'
                    ? 'အပတ်စဉ် မိုးလေဝသခန့်မှန်းချက်နှင့် သီးနှံဗဟုသုတများကို Facebook တွင် ဆက်လက်ဖတ်ရှုနိုင်ပါသည်။'
                    : 'Follow weekly Myanmar weather outlooks and crop Q&A on our official Facebook page.'}
                </p>
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#8CE04B] hover:opacity-80"
                >
                  <span>{BUSINESS.pageNameEn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Genuine 3-step sequential ordering process */}
          <div className="mt-20 border-t border-white/15 pt-12">
            <p className="text-sm font-medium text-[#76C436]">
              {lang === 'my' ? 'လက်ကားနှင့် လက်လီ မှာယူပုံအဆင့်ဆင့်' : 'How wholesale and farm orders work'}
            </p>
            <div className="mt-8 grid gap-8 md:grid-cols-3 lg:gap-12">
              {ORDER_STEPS.map((s) => (
                <div key={s.step} className="arch-lift">
                  <span className="text-sm font-semibold text-[#76C436]">
                    {s.step}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {t(s.title)}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#B4C4BA] sm:text-[15px]">
                    {t(s.desc)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINALE — VELVET FOREST-BLACK CONTACT DESK (#030906 with warm emerald rim glow) */}
      <footer
        id="contact"
        className="relative overflow-hidden border-t border-white/10 bg-[#030906] pb-28 pt-20 text-[#F4F6F1] sm:py-28 lg:pb-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_100%,rgba(20,99,49,0.24),transparent_68%),radial-gradient(ellipse_45%_45%_at_85%_15%,rgba(230,184,60,0.06),transparent_68%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Left 6 cols: Monumental clickable dual hotlines & Sabal Street Yangon details */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#76C436]">
                {lang === 'my' ? 'တိုက်ရိုက်ဆက်သွယ် မှာယူရန်' : 'Direct Yangon sales desk'}
              </p>
              <h2 className="type-display mt-4 text-[1.85rem] text-white sm:text-[2.5rem]">
                {lang === 'my' ? (
                  <>
                    <span className="block">ဖုန်း သို့မဟုတ် Viber ဖြင့်</span>
                    <span className="block">ယနေ့ပေါက်စျေး မေးမြန်းပါ</span>
                  </>
                ) : (
                  'Call or message for live daily pricing'
                )}
              </h2>

              <div className="mt-9 space-y-3 border-t border-white/14 pt-7">
                <a
                  href={BUSINESS.phonePrimaryHref}
                  className="block text-3xl font-semibold tracking-tight text-white transition-colors hover:text-[#76C436] sm:text-4xl"
                >
                  {BUSINESS.phonePrimaryDisplay}
                </a>
                <a
                  href={BUSINESS.phoneSecondaryHref}
                  className="block text-2xl font-medium tracking-tight text-white/75 transition-colors hover:text-[#76C436] sm:text-3xl"
                >
                  {BUSINESS.phoneSecondaryDisplay}
                </a>
              </div>

              <div className="mt-9 grid gap-5 border-t border-white/14 pt-7 text-sm text-white/75 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-white/48">
                    {lang === 'my' ? 'ရုံးလိပ်စာ' : 'Office'}
                  </p>
                  <p className="mt-1.5 text-white">{t(BUSINESS.address)}</p>
                </div>
                <div>
                  <p className="text-xs text-white/48">
                    {lang === 'my' ? 'အီးမေးလ်' : 'Email'}
                  </p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="mt-1.5 block break-all text-white hover:text-[#76C436]"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Right 6 cols: Minimalist underline Viber/SMS & Email order note composer */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-white/85">
                {lang === 'my'
                  ? 'Viber / SMS သို့မဟုတ် Email ပေးပို့ရန် အမြန်စာစီပါ'
                  : 'Compose a quick Viber, SMS, or email order note'}
              </p>

              <div className="mt-6 space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs text-white/55">
                      {lang === 'my' ? 'အမည် / ဆိုင်အမည်' : 'Your name or shop'}
                    </span>
                    <input
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder={lang === 'my' ? 'ဥပမာ - ဦးအောင်မင်း' : 'e.g. U Aung Min'}
                      className="mt-1.5 w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#76C436] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-white/55">
                      {lang === 'my' ? 'မြို့နယ် / တိုင်းဒေသကြီး' : 'Township or region'}
                    </span>
                    <input
                      type="text"
                      value={buyerTown}
                      onChange={(e) => setBuyerTown(e.target.value)}
                      placeholder={lang === 'my' ? 'ဥပမာ - ပုသိမ် / ပဲခူး' : 'e.g. Pathein / Bago'}
                      className="mt-1.5 w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#76C436] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs text-white/55">
                    {lang === 'my' ? 'လိုအပ်သော ကုန်ပစ္စည်းနှင့် အရေအတွက်' : 'Items and quantity'}
                  </span>
                  <textarea
                    rows={3}
                    value={buyerOrder}
                    onChange={(e) => setBuyerOrder(e.target.value)}
                    placeholder={
                      lang === 'my'
                        ? 'ဥပမာ - ဟိုက်ပါဆိုးနစ် ၂ ဖာ၊ မိုးစပါးကွန်ပေါင်း ၁၀ အိတ်'
                        : 'e.g. Hyper Sonic 2 cartons, compound NPK 10 bags'
                    }
                    className="mt-1.5 w-full resize-none border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#76C436] focus:outline-none"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleCopyViber}
                    className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#146331] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1A7A3D]"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>
                      {copied
                        ? lang === 'my'
                          ? 'စာသားကူးယူပြီး — Viber သို့ ပေးပို့ပါ'
                          : 'Copied for Viber or SMS'
                        : lang === 'my'
                          ? 'Viber / SMS အတွက် ကူးယူမည်'
                          : 'Copy note for Viber'}
                    </span>
                  </button>

                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[46px] items-center gap-2 border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/60"
                  >
                    <span>{lang === 'my' ? 'Email ပေးပို့မည်' : 'Open email'}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quiet legal & social footer bar */}
          <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/12 pt-7 text-xs text-white/55 sm:flex-row sm:items-center">
            <p>
              {BUSINESS.companyEn} ({BUSINESS.shortNameMy})
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="text-white/75 hover:text-white"
              >
                Facebook
              </a>
              <a href={BUSINESS.phonePrimaryHref} className="text-white/75 hover:text-white">
                {BUSINESS.phonePrimaryDisplay}
              </a>
              <a href={BUSINESS.phoneSecondaryHref} className="text-white/75 hover:text-white">
                {BUSINESS.phoneSecondaryDisplay}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sleek dark frosted obsidian 2-action mobile sticky bar — appears ONLY after scrolling past hero flight! */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/14 bg-[#040D08]/94 px-4 py-2.5 backdrop-blur-xl transition-transform duration-300 md:hidden ${
          pastHero ? 'translate-y-0' : 'pointer-events-none translate-y-full'
        }`}
      >
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={BUSINESS.phonePrimaryHref}
            className="flex min-h-[44px] items-center justify-center gap-2 bg-[#146331] text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" />
            <span>{lang === 'my' ? 'ဖုန်းဆက်မည်' : 'Call now'}</span>
          </a>
          <a
            href="#contact"
            className="flex min-h-[44px] items-center justify-center border border-white/22 bg-white/[0.06] text-sm font-semibold text-white"
          >
            <span>{lang === 'my' ? 'စျေးနှုန်းမေးမည်' : 'Ask price'}</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default App
