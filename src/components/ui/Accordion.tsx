import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { motion, useReducedMotion } from 'motion/react'

/*
 * Adapted from 21st.dev @ddoemonn/components/accordion (id 23530)
 * Restyled strictly to Design v0.4 (Warm Obsidian & Burnished Brass / Illuminated Vellum & Bronze).
 */

const EASE = [0.23, 1, 0.32, 1] as const
const EXIT_EASE = [0.4, 0, 1, 1] as const

const DISCLOSE = {
  type: 'spring',
  stiffness: 420,
  damping: 38,
  mass: 0.65,
} as const

const CHEVRON = {
  type: 'spring',
  stiffness: 600,
  damping: 42,
  mass: 0.5,
} as const

const NONE: readonly string[] = []

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

type Inertable = HTMLElement & { inert?: boolean }

function useAutoHeight() {
  const ref = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)
  const [ready, setReady] = useState(false)

  useIsomorphicLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const read = () => {
      const next = el.getBoundingClientRect().height
      setHeight((prev) => (Math.abs(prev - next) < 0.5 ? prev : next))
    }

    read()
    setReady(true)

    const observer = new ResizeObserver(read)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, height, ready }
}

export interface AccordionItem {
  id: string
  title: ReactNode
  content: ReactNode
  meta?: ReactNode
}

interface AccordionProps {
  items: readonly AccordionItem[]
  defaultOpen?: readonly string[]
  headingLevel?: number
  className?: string
}

export function Accordion({
  items,
  defaultOpen = NONE,
  headingLevel = 3,
  className = '',
}: AccordionProps) {
  const base = useId()
  const reduced = Boolean(useReducedMotion())
  const [openIds, setOpenIds] = useState<string[]>(() => defaultOpen.slice(0, 1))
  const headers = useRef(new Map<string, HTMLButtonElement>())

  const order = useMemo(() => items.map((item) => item.id), [items])

  const toggle = useCallback((id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? [] : [id]))
  }, [])

  const move = useCallback(
    (id: string, delta: number, edge: 'first' | 'last' | null) => {
      if (order.length === 0) return
      const at = order.indexOf(id)
      if (at < 0) return
      const next =
        edge === 'first'
          ? 0
          : edge === 'last'
            ? order.length - 1
            : (at + delta + order.length) % order.length
      headers.current.get(order[next])?.focus()
    },
    [order],
  )

  return (
    <div
      className={`divide-y divide-[var(--color-outline-variant)] overflow-hidden rounded-[12px] border border-[var(--color-outline-variant)] bg-[var(--color-surface)] ${className}`.trim()}
    >
      {items.map((item) => {
        const open = openIds.includes(item.id)
        const headerId = `${base}-header-${item.id}`
        const panelId = `${base}-panel-${item.id}`

        return (
          <AccordionRow
            key={item.id}
            item={item}
            open={open}
            reduced={reduced}
            headingLevel={headingLevel}
            headerProps={{
              id: headerId,
              ref: (node) => {
                if (node) headers.current.set(item.id, node)
                else headers.current.delete(item.id)
              },
              type: 'button',
              onClick: () => toggle(item.id),
              onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => {
                if (event.key === 'ArrowDown') {
                  event.preventDefault()
                  move(item.id, 1, null)
                } else if (event.key === 'ArrowUp') {
                  event.preventDefault()
                  move(item.id, -1, null)
                } else if (event.key === 'Home') {
                  event.preventDefault()
                  move(item.id, 0, 'first')
                } else if (event.key === 'End') {
                  event.preventDefault()
                  move(item.id, 0, 'last')
                }
              },
              'aria-expanded': open,
              'aria-controls': panelId,
            }}
            panelProps={{
              id: panelId,
              role: 'region',
              'aria-labelledby': headerId,
              'aria-hidden': open ? undefined : true,
            }}
          />
        )
      })}
    </div>
  )
}

function AccordionRow({
  item,
  open,
  reduced,
  headingLevel,
  headerProps,
  panelProps,
}: {
  item: AccordionItem
  open: boolean
  reduced: boolean
  headingLevel: number
  headerProps: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    ref: (node: HTMLButtonElement | null) => void
  }
  panelProps: React.HTMLAttributes<HTMLDivElement>
}) {
  const { ref, height, ready } = useAutoHeight()

  useEffect(() => {
    const el = ref.current as Inertable | null
    if (!el) return
    el.inert = !open
    return () => {
      el.inert = false
    }
  }, [ref, open])

  return (
    <div>
      <div role="heading" aria-level={headingLevel}>
        <button
          {...headerProps}
          className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-[var(--color-state-hover)]"
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5">
            {item.meta ? (
              <span className="inline-flex shrink-0 items-center rounded-[4px] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.05em] text-[var(--color-primary)]">
                {item.meta}
              </span>
            ) : null}
            <span
              className={`min-w-0 text-[17px] font-bold leading-snug transition-colors duration-150 ${
                open ? 'text-[var(--color-primary)]' : 'text-[var(--color-on-surface)]'
              }`}
            >
              {item.title}
            </span>
          </div>

          <motion.svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[var(--color-primary)]"
            initial={false}
            animate={{ rotate: open ? 180 : 0 }}
            transition={reduced ? { duration: 0 } : CHEVRON}
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </button>
      </div>

      <motion.div
        initial={false}
        animate={ready ? { height: open ? height : 0 } : {}}
        transition={reduced ? { duration: 0 } : DISCLOSE}
        style={{
          overflow: 'hidden',
          height: ready ? undefined : open ? 'auto' : 0,
        }}
      >
        <div
          {...panelProps}
          ref={ref}
          className="border-t border-[var(--color-outline-variant)] bg-[var(--color-surface-low)]"
        >
          <motion.div
            initial={false}
            animate={{ opacity: open ? 1 : 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : open
                  ? { duration: 0.18, ease: EASE }
                  : { duration: 0.12, ease: EXIT_EASE }
            }
            className="px-5 py-4 text-[16px] leading-[1.6] text-[var(--color-on-surface-variant)]"
          >
            {item.content}
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
