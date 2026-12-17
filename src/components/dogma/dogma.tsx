import { Fragment, type ReactNode } from 'react'
import { TopNavBar } from '@/components/top-nav-bar'
import { cn } from '@/utils/cn'

// The parts that the two Dogma pages share: /dogma and /dogma/details.

export const REPO = 'https://github.com/atralice/dogma'
export const ID = 'D-7c1f-1'

export const CARD =
  'rounded-[18px] bg-white shadow-[0_1px_2px_rgba(20,22,26,0.06),0_24px_48px_-20px_rgba(20,22,26,0.22)] dark:bg-surface dark:ring-1 dark:ring-line'
export const BUTTON =
  'text-primary inline-flex min-h-[54px] items-center rounded-[14px] bg-white px-[22px] font-bold shadow-[0_0_0_1px_rgba(20,22,26,0.1),0_8px_16px_-6px_rgba(20,22,26,0.18)] hover:text-secondary dark:bg-surface dark:ring-1 dark:ring-line'
export const NOTE = 'text-muted text-base leading-[1.45]'

export function DogmaPage({
  children,
  link,
}: {
  children: ReactNode
  link: { href: string; text: string }
}) {
  return (
    <div className="dogma text-on-surface flex min-h-screen flex-col overflow-x-clip font-sans text-lg leading-normal">
      <TopNavBar />
      <main className="flex-grow pt-[77px]">{children}</main>
      <footer className="text-muted mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-7 gap-y-3 px-6 py-9 text-base">
        <p>&copy; {new Date().getFullYear()} TOTONO LLC. Registered in Delaware.</p>
        <nav className="[&_a]:text-primary flex flex-wrap gap-x-6 gap-y-2 [&_a]:py-2 [&_a]:underline">
          <a href={link.href}>{link.text}</a>
          <a href={REPO}>GitHub</a>
        </nav>
      </footer>
    </div>
  )
}

/** A string gets its colors from `paint`. `add` and `del` make the panel a diff. */
export type Line = ReactNode | { add: string } | { del: string }

const isDiff = (line: Line): line is { add: string } | { del: string } =>
  typeof line === 'object' && line !== null && ('add' in line || 'del' in line)

const withIds = (text: string) =>
  text.split(/(D-[0-9a-f]{4}-\d+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="text-[#a9bcff]">
        {part}
      </span>
    ) : (
      part
    ),
  )

/** Grey for keys and comments, blue for the id of a decision. */
function paint(text: string) {
  const [, key, rest] = text.match(/^(\s*[\w-]+:)(.*)$/) ?? [null, '', text]
  const at = rest.search(/\/\/ |# /)
  return (
    <>
      {key && <span className="text-dark-muted">{key}</span>}
      {withIds(at < 0 ? rest : rest.slice(0, at))}
      {at >= 0 && <span className="text-dark-muted">{withIds(rest.slice(at))}</span>}
    </>
  )
}

/** A file or a terminal. `<pre>` keeps the lines in the markdown copy of the page too. */
export function Code({
  name,
  label,
  lines,
  className,
}: {
  name: string
  /** Which state of the example the panel shows, for screen readers and the markdown copy. */
  label?: string
  lines: Line[]
  className?: string
}) {
  const diff = lines.some(isDiff)
  return (
    <div
      className={cn(
        'bg-dark text-on-dark dark:ring-dark-line min-w-0 overflow-hidden rounded-[14px] font-mono text-sm dark:ring-1',
        className,
      )}
    >
      <p className="text-dark-body px-[22px] pt-3.5 wrap-anywhere">
        {label && <span className="sr-only">{`${label}: `}</span>}
        {name}
      </p>
      <pre
        tabIndex={0}
        className="focus-visible:outline-accent-on-dark grid overflow-x-auto pt-2.5 pb-4 font-mono leading-[1.65] focus-visible:outline-3 focus-visible:-outline-offset-3"
      >
        {lines.map((line, i) => {
          const add = isDiff(line) && 'add' in line
          const del = isDiff(line) && 'del' in line
          return (
            // The grid does not show the line break. A copy of the text and the markdown keep it.
            <Fragment key={i}>
              <span
                style={add || del ? { animationDelay: `${i * 0.07}s` } : undefined}
                className={cn(
                  // An empty line keeps the height of one line.
                  'block min-h-[1lh] min-w-max px-[22px]',
                  (add || del) && 'motion-safe:animate-row',
                  add && 'bg-ok-on-dark/16',
                  del && 'bg-[rgba(255,120,108,0.17)] text-[#ffb3ab]',
                )}
              >
                {diff && <span className="text-dark-muted">{add ? '+ ' : del ? '- ' : '  '}</span>}
                {add
                  ? paint(line.add)
                  : del
                    ? withIds(line.del)
                    : typeof line === 'string'
                      ? paint(line)
                      : line}
              </span>
              {'\n'}
            </Fragment>
          )
        })}
      </pre>
    </div>
  )
}

/** A command to copy. One click selects all of it, without the prompt. */
export function Command({ prompt, children }: { prompt: string; children: string }) {
  return (
    <>
      <span aria-hidden="true" className="text-dark-muted select-none">
        {prompt}{' '}
      </span>
      <span className="select-all">{children}</span>
    </>
  )
}

/** One dot of a thread and the line to the next dot. `tone` is the color of both. */
export function Step({
  tone,
  dot = 'bg-current',
  dashed,
  last,
  children,
}: {
  tone: string
  dot?: string
  dashed?: boolean
  last?: boolean
  children: ReactNode
}) {
  return (
    <li className="grid grid-cols-[18px_1fr] gap-[18px]">
      <span aria-hidden="true" className={cn('flex flex-col items-center', tone)}>
        <span className={cn('mt-1 size-[18px] shrink-0 rounded-full', dot)} />
        {!last && (
          <span
            className={cn(
              'mt-1 w-0 flex-1 border-l-[2.5px] border-current',
              dashed && 'border-dashed',
            )}
          />
        )}
      </span>
      <div className={cn(!last && 'pb-6')}>{children}</div>
    </li>
  )
}
