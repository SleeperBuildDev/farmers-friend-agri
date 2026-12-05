import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { CINEMA_CHAPTERS } from '../content'
import { useLang } from '../i18n'

gsap.registerPlugin(ScrollTrigger)

export function PinnedCinema() {
  const { t, lang } = useLang()
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [progress, setProgress] = useState(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop: Apple-style pinned scrub across the 3 obsidian cinema chapters
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        if (!pinRef.current) return

        ScrollTrigger.create({
          trigger: pinRef.current,
          start: 'top top',
          end: '+=145%',
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress
            setProgress(p)
            const idx = Math.min(
              CINEMA_CHAPTERS.length - 1,
              Math.floor(p * CINEMA_CHAPTERS.length),
            )
            setActiveIdx(idx)
          },
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [lang] },
  )

  const current = CINEMA_CHAPTERS[activeIdx] ?? CINEMA_CHAPTERS[0]

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#020B08] text-[#F4F6F1]"
    >
      {/* Subtle radial golden-emerald volumetric spotlight behind obsidian cinema */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_72%_48%,rgba(230,184,60,0.08),rgba(20,99,49,0.07)_42%,transparent_75%)]"
      />
      {/* Desktop pinned obsidian cinema stage */}
      <div
        ref={pinRef}
        className="relative mx-auto max-w-[1380px] px-5 py-20 sm:px-8 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-between lg:px-12 lg:pb-12 lg:pt-24"
      >
        {/* Top quiet chapter bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {CINEMA_CHAPTERS.map((chap, idx) => {
              const isActive = idx === activeIdx
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative shrink-0 pb-2 text-left text-sm transition-colors ${
                    isActive
                      ? 'font-semibold text-white'
                      : 'text-white/48 hover:text-white/80'
                  }`}
                >
                  {t(chap.label)}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#76C436] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          <div className="hidden items-center gap-3 text-xs text-white/50 lg:flex">
            <span>{lang === 'my' ? 'အောက်သို့ဆွဲကြည့်ပါ' : 'Scroll to explore'}</span>
            <div className="h-[2px] w-24 overflow-hidden bg-white/15">
              <div
                className="h-full bg-[#76C436] transition-transform duration-150 origin-left"
                style={{ transform: `scaleX(${Math.max(0.12, progress)})` }}
              />
            </div>
          </div>
        </div>

        {/* Main obsidian stage */}
        <div className="grid items-center gap-10 py-10 lg:grid-cols-12 lg:gap-14 lg:py-8">
          {/* Left 5 cols: restrained architectural copy */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <p className="text-sm font-medium text-[#76C436]">
              {t(current.label)}
            </p>
            <h2 className="type-display mt-4 text-[1.95rem] text-white sm:text-[2.6rem] lg:text-[3.1rem]">
              {t(current.title)}
            </h2>
            <p className="mt-6 max-w-md text-[15px] text-white/74 sm:text-base">
              {t(current.body)}
            </p>
            <p className="mt-6 border-t border-white/12 pt-5 text-sm text-white/56">
              {t(current.detail)}
            </p>
          </div>

          {/* Right 7 cols: seamless obsidian visual frame */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#020B08]">
              {CINEMA_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeIdx
                return (
                  <div
                    key={chap.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      isActive
                        ? 'opacity-100 scale-100'
                        : 'pointer-events-none opacity-0 scale-[1.04]'
                    }`}
                  >
                    <img
                      src={chap.image}
                      alt={t(chap.title)}
                      className={`h-full w-full object-cover ${
                        chap.isMacro ? 'obsidian-feather object-center' : 'object-center'
                      }`}
                      style={
                        isActive
                          ? {
                              transform: `scale(${1 + progress * 0.06})`,
                              transition: 'transform 0.35s ease-out',
                            }
                          : undefined
                      }
                    />
                    {!chap.isMacro && (
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020B08]/55 via-transparent to-[#020B08]/20" />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom quiet chapter captions on desktop */}
        <div className="hidden grid-cols-3 gap-8 border-t border-white/12 pt-5 lg:grid">
          {CINEMA_CHAPTERS.map((chap, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-left transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-40 hover:opacity-75'
                }`}
              >
                <div className="text-sm font-medium text-white">
                  {t(chap.title)}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
