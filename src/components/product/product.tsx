import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { Footer } from '@/components/footer'
import { TopNavBar } from '@/components/top-nav-bar'
import { cn } from '@/utils/cn'

// The parts that the product pages (skilllib and Dogma) and the home page share.

export const CARD =
  'rounded-panel bg-white shadow-[0_1px_2px_rgba(20,22,26,0.06),0_24px_48px_-20px_rgba(20,22,26,0.22)] dark:bg-surface dark:ring-1 dark:ring-line'
/** An outlined box, for the example on the home page. */
export const BOX = 'rounded-panel border-2 border-primary'
/** Ruled lines, for a list of titles with text. */
export const RULED = 'border-t-primary divide-line divide-y border-t-2'
export const BUTTON =
  'rounded-control ring-primary hover:bg-primary hover:text-on-primary inline-flex min-h-[54px] items-center max-sm:w-full max-sm:justify-center px-6 font-bold ring-2 transition-colors ring-inset'
export const NOTE = 'text-muted text-base leading-[1.45]'

/** The dot grid behind a hero. Its parent is `relative`. */
export const Dots = () => (
  <span
    aria-hidden="true"
    className="absolute! -inset-x-16 -inset-y-10 -z-1 bg-[radial-gradient(var(--color-dot)_1.3px,transparent_1.3px)] [mask-image:radial-gradient(34%_52%_at_68%_48%,#000_20%,transparent_100%)] bg-size-[26px_26px]"
  />
)

export function ProductPage({ children, links }: { children: ReactNode; links: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <TopNavBar />
      <main className="flex-grow pt-(--nav)">{children}</main>
      <Footer>{links}</Footer>
    </div>
  )
}

export function ProductHero({
  name,
  title,
  text,
  command,
  repo,
  note,
}: {
  name: string
  title: ReactNode
  text: string
  command: string
  repo: string
  note: string
}) {
  return (
    <div className="relative isolate flex flex-col items-start">
      <Dots />
      <p className="text-muted">{name} · by Totono</p>
      <h1 className="mt-3 text-[clamp(44px,8.4vw,108px)] leading-[0.93] font-extrabold tracking-[-0.05em]">
        {title}
      </h1>
      <p className="text-on-surface-variant mt-6 max-w-[680px] text-xl text-pretty">{text}</p>
      <div className="mt-6 flex max-w-full flex-wrap gap-3">
        <pre
          tabIndex={0}
          className="bg-dark text-on-dark dark:ring-dark-line rounded-control max-w-full overflow-x-auto px-5 py-4 font-mono text-[15px] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_14px_28px_-10px_rgba(15,18,24,0.5)] max-sm:w-full max-sm:whitespace-pre-wrap dark:ring-1"
        >
          <Command prompt="$">{command}</Command>
        </pre>
        <a href={repo} className={BUTTON}>
          {name} on GitHub
        </a>
      </div>
      <p className="text-muted mt-3.5 text-base">{note}</p>
    </div>
  )
}

/** The top of a details page: a link back to the product page, the title and its text. */
export function DetailsHero({ name, href, text }: { name: string; href: string; text: string }) {
  return (
    <>
      <p>
        <a
          href={href}
          className="text-secondary inline-flex min-h-11 items-center font-semibold underline"
        >
          ← Back to {name}
        </a>
      </p>
      <h1 className="mt-3 text-[clamp(38px,5.6vw,68px)] leading-[1] font-extrabold tracking-[-0.045em] text-balance">
        How {name} works.
      </h1>
      <p className="text-on-surface-variant mt-[22px] max-w-[660px] text-[21px] text-pretty">
        {text}
      </p>
    </>
  )
}

/** A list of titles, each with its text. */
export const Points = ({ items }: { items: readonly (readonly [string, string])[] }) => (
  <ul className={RULED}>
    {items.map(([title, body]) => (
      <li key={title} className="py-4">
        <p className="font-bold">
          {title}
          {!/[.?]$/.test(title) && <span className="sr-only">:</span>}
        </p>{' '}
        <p className={NOTE}>{body}</p>
      </li>
    ))}
  </ul>
)

/** A file, a folder or a command inside a sentence. */
export const Name = ({ children }: { children: string }) => (
  <code className="font-mono text-[0.9em]">{children}</code>
)

/** The dark band of a page: a title on the left, its text on the right, and the content below. */
export function DarkBand({
  id,
  title,
  text,
  children,
}: {
  id?: string
  title: string
  text: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} className="bg-dark dark:border-line text-white dark:border-y">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-14 sm:py-20 lg:gap-14 lg:py-24">
        <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-2">
          <h2 className="text-[clamp(34px,4.4vw,56px)] leading-[1] font-extrabold tracking-[-0.04em] text-balance">
            {title}
          </h2>
          <p className="text-dark-body text-xl text-pretty">{text}</p>
        </div>
        {children}
      </div>
    </section>
  )
}

/** The speaker of a step. */
export const Who = ({ children, className }: { children: string; className?: string }) => (
  <p className={cn('text-dark-body text-base font-semibold', className)}>
    {children}
    <span className="sr-only">: </span>
  </p>
)

export const BEFORE = { tone: 'text-dark-body', dashed: true }
export const AFTER = { tone: 'text-accent-on-dark' }

/** A string gets its colors from `paint`. `add` and `del` make the panel a diff. */
export type Line = ReactNode | { add: string } | { del: string }

const isDiff = (line: Line): line is { add: string } | { del: string } =>
  typeof line === 'object' && line !== null && ('add' in line || 'del' in line)

const withIds = (text: string) =>
  text.split(/(D-[0-9a-f]{4}-\d+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="text-accent-on-dark">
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

/** Where the rest of a wrapped line starts: 2 characters after the start of its text. */
function hang(line: Line) {
  const text = isDiff(line) ? ('add' in line ? line.add : line.del) : line
  return (typeof text === 'string' ? text.search(/\S|$/) : 0) + 2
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
        'bg-dark text-on-dark dark:ring-dark-line rounded-control min-w-0 overflow-hidden font-mono text-sm dark:ring-1',
        className,
      )}
    >
      <p className="text-dark-body px-[22px] pt-3.5 wrap-anywhere max-sm:px-4">
        {label && <span className="sr-only">{`${label}: `}</span>}
        {name}
      </p>
      <pre
        tabIndex={0}
        className="focus-visible:outline-accent-on-dark grid overflow-x-auto pt-2.5 pb-4 font-mono leading-[1.65] focus-visible:outline-3 focus-visible:-outline-offset-3 max-sm:grid-cols-1 max-sm:text-[13px]"
      >
        {lines.map((line, i) => {
          const add = isDiff(line) && 'add' in line
          const del = isDiff(line) && 'del' in line
          return (
            // The grid does not show the line break. A copy of the text and the markdown keep it.
            <Fragment key={i}>
              <span
                className={cn(
                  // An empty line keeps the height of one line.
                  'block min-h-[1lh] min-w-max px-[22px]',
                  // On a phone a long line wraps, and its next lines are indented.
                  'max-sm:min-w-0 max-sm:pr-3 max-sm:pl-[calc(16px+var(--hang,2ch))] max-sm:indent-[calc(-1*var(--hang,2ch))] max-sm:wrap-anywhere max-sm:whitespace-pre-wrap',
                  (add || del) && 'motion-safe:animate-row',
                  add && 'bg-ok-on-dark/16',
                  del && 'bg-[rgba(255,120,108,0.17)] text-[#ffb3ab]',
                )}
                style={
                  add || del || hang(line) > 2
                    ? ({
                        '--hang': `${hang(line)}ch`,
                        animationDelay: add || del ? `${i * 0.07}s` : undefined,
                      } as CSSProperties)
                    : undefined
                }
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
      <span className="select-all">
        {children.split(/(--\S+)/).map((part, i) =>
          // A flag does not break after its dashes.
          i % 2 ? (
            <span key={i} className="whitespace-nowrap">
              {part}
            </span>
          ) : (
            part
          ),
        )}
      </span>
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

/** One part of a page: the title and its text on the left, what it shows on the right. */
export function Part({
  id,
  title,
  text,
  children,
}: {
  id: string
  title: string
  text: ReactNode
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className="border-line mt-12 grid gap-x-16 gap-y-6 border-t pt-10 lg:mt-16 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:pt-14"
    >
      <div className="text-on-surface-variant flex min-w-0 flex-col gap-4 text-pretty">
        <h2 className="text-primary text-[34px] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance">
          {title}
        </h2>
        {text}
      </div>
      <div className="flex min-w-0 flex-col gap-[18px]">{children}</div>
    </section>
  )
}
