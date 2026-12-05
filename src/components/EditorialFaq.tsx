import React, { useMemo, useRef, useState } from 'react'
import { Plus, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface EditorialFaqEntry {
  id: string
  question: string
  answer: string
  tag?: string
}

interface EditorialFaqProps {
  items: EditorialFaqEntry[]
  eyebrow: string
  heading: string
  intro: string
  searchPlaceholder: string
  emptyLabel: string
  contactPrompt: string
  contactLabel: string
  contactHref: string
}

/**
 * Adapted from 21st.dev `kedhareswer/slit-type-faq` (id: 38218, moss ink-on-paper preset).
 * Features ruled editorial rows, moss-green ink flood on open, live search, and keyboard nav.
 */
export function EditorialFaq({
  items,
  eyebrow,
  heading,
  intro,
  searchPlaceholder,
  emptyLabel,
  contactPrompt,
  contactLabel,
  contactHref,
}: EditorialFaqProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)
  const [query, setQuery] = useState('')
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        (item.tag && item.tag.toLowerCase().includes(q))
    )
  }, [items, query])

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      buttonRefs.current[(index + 1) % filtered.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      buttonRefs.current[(index - 1 + filtered.length) % filtered.length]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      buttonRefs.current[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      buttonRefs.current[filtered.length - 1]?.focus()
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b-2 border-[#12372A]">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A16207]">
            {eyebrow}
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#12372A]">
            {heading}
          </h2>
          <p className="text-[#3B5246] text-base leading-relaxed">{intro}</p>
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#FCFBF7] border border-[#12372A]/20 text-sm text-[#12372A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#15803D] focus:border-[#15803D]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#475569] hover:text-[#12372A] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="divide-y divide-[#12372A]/20 border-b border-[#12372A]/20">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-[#3B5246]">
            <p className="text-base">{emptyLabel}</p>
          </div>
        ) : (
          filtered.map((item, idx) => {
            const isOpen = openId === item.id
            const panelId = `faq-panel-${item.id}`
            return (
              <div
                key={item.id}
                className={cn(
                  'relative overflow-hidden transition-colors duration-300',
                  isOpen ? 'bg-[#12372A] text-[#F6F4EC]' : 'bg-transparent text-[#12372A] hover:bg-[#EBF3EC]/70'
                )}
              >
                {/* Ink-flood sweep bar */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-y-0 left-0 bg-[#12372A] transition-all duration-500 ease-out -z-0',
                    isOpen ? 'w-full opacity-100' : 'w-0 opacity-0'
                  )}
                />

                <button
                  ref={(el) => {
                    buttonRefs.current[idx] = el
                  }}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="relative z-10 w-full py-5 sm:py-6 px-4 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9932E]"
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-5 pr-2">
                    <span
                      className={cn(
                        'font-mono text-xs pt-1 sm:pt-0 shrink-0',
                        isOpen ? 'text-[#EAB308]' : 'text-[#A16207]'
                      )}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-editorial text-lg sm:text-xl font-medium leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {item.tag && (
                      <span
                        className={cn(
                          'hidden sm:inline-block text-xs font-medium px-2.5 py-0.5 rounded-full border',
                          isOpen
                            ? 'border-[#F6F4EC]/25 text-[#D4E2D4]'
                            : 'border-[#12372A]/15 text-[#3B5246]'
                        )}
                      >
                        {item.tag}
                      </span>
                    )}
                    <span
                      className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300',
                        isOpen
                          ? 'rotate-45 bg-[#C9932E] text-[#12372A]'
                          : 'bg-[#12372A]/8 text-[#12372A]'
                      )}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </div>
                </button>

                <div
                  id={panelId}
                  role="region"
                  hidden={!isOpen}
                  className="relative z-10 px-4 sm:px-6 pb-6 sm:pb-7 pl-11 sm:pl-[4.25rem] max-w-3xl"
                >
                  <p className="text-[15px] sm:text-base text-[#E2ECE4] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            )
          })
        )}
      </div>

      <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-[#3B5246]">{contactPrompt}</p>
        <a
          href={contactHref}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] hover:text-[#12372A] underline underline-offset-4 cursor-pointer"
        >
          {contactLabel}
        </a>
      </div>
    </div>
  )
}
