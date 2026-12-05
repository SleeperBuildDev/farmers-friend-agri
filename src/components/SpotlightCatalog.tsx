import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SpotlightCatalogItem {
  id: string
  indexLabel: string
  title: string
  meta?: string
  description: string
  icon: React.ReactNode
  status?: string
  tags?: string[]
  ctaLabel: string
  colSpan?: number
  featured?: boolean
  onSelect?: () => void
}

/**
 * Adapted from 21st.dev `kokonutd/bento-grid` (id: 622) & cursor-spotlight bento pattern.
 * Mobile-first dark obsidian-glass aesthetic with pointer-reactive warm harvest-gold spotlight.
 */
export function SpotlightCatalog({
  items,
  className,
}: {
  items: SpotlightCatalogItem[]
  className?: string
}) {
  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5', className)}>
      {items.map((item) => (
        <article
          key={item.id}
          onMouseMove={handlePointerMove}
          onClick={item.onSelect}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              item.onSelect?.()
            }
          }}
          className={cn(
            'group relative flex flex-col justify-between p-5 sm:p-7 rounded-[24px] overflow-hidden cursor-pointer',
            'border border-white/10 bg-[#0C1D16]/85 backdrop-blur-sm transition-all duration-300',
            'hover:border-[#D4A13E]/45 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.85)]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A13E]',
            item.colSpan === 2 ? 'md:col-span-2' : 'col-span-1',
            item.featured &&
              'border-[#34D399]/30 bg-gradient-to-br from-[#102B20] via-[#0B1D16] to-[#081510]'
          )}
        >
          {/* Interactive radial spotlight on desktop hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(212, 161, 62, 0.14), rgba(52, 211, 153, 0.06) 45%, transparent 72%)',
            }}
          />

          {/* Subtle golden-dot pattern overlay */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 botanical-dots-dark transition-opacity duration-300',
              item.featured ? 'opacity-45 group-hover:opacity-80' : 'opacity-0 group-hover:opacity-65'
            )}
          />

          <div className="relative z-10 flex flex-col gap-5 h-full justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-white/6 border border-white/10 text-[#4ADE80] group-hover:bg-[#D4A13E] group-hover:text-[#07140F] group-hover:border-[#D4A13E] transition-all duration-300">
                    {item.icon}
                  </div>
                  <span className="font-mono text-xs tracking-widest text-white/40">
                    {item.indexLabel}
                  </span>
                </div>

                {item.status && (
                  <span
                    className={cn(
                      'text-[11px] font-semibold px-3 py-1 rounded-full border tracking-wide',
                      item.featured
                        ? 'bg-[#D4A13E]/15 text-[#F3D185] border-[#D4A13E]/35'
                        : 'bg-white/6 text-[#C6DFCC] border-white/12'
                    )}
                  >
                    {item.status}
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {item.meta && (
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D4A13E]">
                    {item.meta}
                  </p>
                )}
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#B8CFC0] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="pt-4 mt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {item.tags?.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/6 text-[#D4E6D9] border border-white/8"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F3D185] group-hover:translate-x-0.5 transition-transform">
                {item.ctaLabel}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
