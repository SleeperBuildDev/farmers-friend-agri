import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface AgriBentoItem {
  id: string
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

interface AgriBentoGridProps {
  items: AgriBentoItem[]
  className?: string
}

/**
 * Adapted from 21st.dev `kokonutd/bento-grid` (id: 622)
 * Restyled for Farmer's Friend Agri Business Group organic biophilic tokens.
 */
export function AgriBentoGrid({ items, className }: AgriBentoGridProps) {
  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5', className)}>
      {items.map((item) => (
        <article
          key={item.id}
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
            'bento-card group relative flex flex-col justify-between p-6 lg:p-7 rounded-2xl overflow-hidden cursor-pointer',
            'border border-[#D4E2D4] bg-[#FCFBF7] transition-all duration-300',
            'hover:border-[#15803D]/50 hover:shadow-[0_14px_34px_-16px_rgba(18,55,42,0.22)] hover:-translate-y-1',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EC]',
            item.colSpan === 2 ? 'md:col-span-2' : 'col-span-1',
            item.featured &&
              'border-[#15803D]/35 bg-gradient-to-br from-[#FCFBF7] via-[#F4FAF4] to-[#EDF6EE] shadow-[0_10px_28px_-16px_rgba(18,55,42,0.18)]'
          )}
        >
          {/* Subtle botanical dot pattern on hover (signature from kokonutd/bento-grid) */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 transition-opacity duration-300',
              item.featured ? 'opacity-65 group-hover:opacity-100' : 'opacity-0 group-hover:opacity-100'
            )}
          >
            <div className="absolute inset-0 botanical-dots" />
          </div>

          <div className="relative flex flex-col gap-5 h-full justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#15803D]/10 text-[#15803D] group-hover:bg-[#15803D] group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                {item.status && (
                  <span
                    className={cn(
                      'text-xs font-semibold px-3 py-1 rounded-full tracking-wide border transition-colors duration-300',
                      item.featured
                        ? 'bg-[#A16207]/12 text-[#854D0E] border-[#A16207]/25'
                        : 'bg-[#EBF3EC] text-[#14532D] border-[#D4E2D4] group-hover:bg-[#15803D]/12'
                    )}
                  >
                    {item.status}
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {item.meta && (
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A16207]">
                    {item.meta}
                  </p>
                )}
                <h3 className="font-editorial text-xl lg:text-[22px] font-semibold text-[#12372A] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[15px] text-[#3B5246] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="pt-5 mt-2 border-t border-[#D4E2D4]/70 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {item.tags?.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#EBF3EC] text-[#14532D]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] group-hover:translate-x-0.5 transition-transform">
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
