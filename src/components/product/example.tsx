import type { ReactNode } from 'react'
import { CARD, NOTE } from './product'

// Pages ship no JavaScript, so the example uses radio inputs and CSS: each answer is in the HTML,
// and the checked radio selects the one that shows.

export const WAITING = 'group-has-[:checked]:hidden'
export const ANSWER_1 = 'hidden group-has-[#answer-1:checked]:block'
export const ANSWER_2 = 'hidden group-has-[#answer-2:checked]:block'
export const NOT_ANSWER_2 = 'group-has-[#answer-2:checked]:hidden'

type ChoiceProps = { title: string; example: string; recommended?: boolean }

function Choice({
  n,
  name,
  title,
  example,
  recommended,
}: ChoiceProps & { n: number; name: string }) {
  return (
    <label className="border-line has-checked:border-accent has-checked:bg-accent/10 has-focus-visible:outline-accent rounded-control relative grid cursor-pointer grid-cols-[32px_1fr] gap-3.5 border-2 p-4 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-3">
      <input type="radio" name={name} id={`answer-${n}`} className="peer sr-only" />
      <span className="bg-background text-on-surface-variant peer-checked:bg-fill grid size-8 place-items-center rounded-full font-mono text-[15px] font-medium transition-colors peer-checked:text-white">
        {n}
      </span>{' '}
      <span className="flex min-w-0 flex-col gap-[3px]">
        <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
          <span className="font-bold">{title}</span>{' '}
          {recommended && (
            <span className="text-secondary text-[15px] font-semibold">recommended</span>
          )}
        </span>{' '}
        <span className={NOTE}>{example}</span>
      </span>
    </label>
  )
}

/** One end of the wires: a file, a command or the agent. */
export function Node({ children }: { children: ReactNode }) {
  return (
    <div className="motion-safe:animate-rise relative min-w-0 nth-2:[animation-delay:0.12s] nth-3:[animation-delay:0.24s]">
      <span
        aria-hidden="true"
        className="ring-background absolute top-[calc(50%-7px)] -left-[7px] z-1 hidden size-3.5 rounded-full bg-(--wire) ring-4 transition-colors duration-300 lg:block"
      />
      {children}
    </div>
  )
}

type Said = { title: string; text: string }

function Says({ label, title, text, className }: Said & { label: string; className: string }) {
  return (
    <div className={className}>
      <p className="font-semibold">
        <span className="sr-only">{`${label}: `}</span>
        {title}
      </p>
      <p className={`${NOTE} mt-1.5`}>{text}</p>
    </div>
  )
}

/** What the agent says in each state of the example. */
export function AgentSays({
  waiting,
  first,
  second,
}: Record<'waiting' | 'first' | 'second', Said>) {
  return (
    <Node>
      <div
        aria-live="polite"
        className={`${CARD} rounded-control flex h-full min-h-[130px] flex-col justify-center gap-1.5 px-6 py-5`}
      >
        <p className="text-muted text-[15px] font-semibold">Agent</p>
        <Says className={WAITING} label="Before you answer" {...waiting} />
        <Says className={ANSWER_1} label="If you answer 1" {...first} />
        <Says className={ANSWER_2} label="If you answer 2" {...second} />
      </div>
    </Node>
  )
}

/** A question with two answers, and three panels that change with the answer. */
export function Example({
  name,
  question,
  choices,
  note,
  done,
  link,
  children,
}: {
  name: string
  question: string
  choices: [ChoiceProps, ChoiceProps]
  note: string
  /** The status after an answer. */
  done: string
  /** The text on the wires: what connects the question to the panels. */
  link: string
  /** Three `Node`s. */
  children: ReactNode
}) {
  return (
    <div className="group flex flex-col gap-[18px] [--wire-text:var(--color-on-primary)] [--wire:var(--color-primary)] has-checked:[--wire-text:#fff] has-checked:[--wire:var(--color-fill)] lg:grid lg:grid-cols-[minmax(0,1fr)_132px_minmax(0,1.12fr)] lg:gap-0">
      <div className={`${CARD} flex flex-col justify-center gap-3.5 p-5 sm:p-7`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-muted max-sm:text-[15px]">Try it: answer your agent</p>
          <span
            aria-hidden="true"
            className="rounded-full bg-(--wire) px-3 py-1 text-[15px] font-semibold text-(--wire-text) transition-colors duration-300 max-sm:px-2.5 max-sm:text-[13px]"
          >
            <span className={WAITING}>Waiting for you</span>
            <span className="hidden group-has-[:checked]:inline">{done}</span>
          </span>
        </div>
        <h2
          id="question"
          className="text-[27px] leading-[1.12] font-extrabold tracking-[-0.025em] text-pretty lg:text-[32px]"
        >
          {question}
        </h2>
        <div role="radiogroup" aria-labelledby="question" className="flex flex-col gap-3.5">
          {choices.map((choice, i) => (
            <Choice key={choice.title} n={i + 1} name={name} {...choice} />
          ))}
        </div>
        <p className={NOTE}>{note}</p>
      </div>

      <div aria-hidden="true" className="relative hidden lg:block">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="motion-safe:animate-wire absolute inset-0 size-full overflow-visible fill-none stroke-(--wire) stroke-[2.5] [stroke-dasharray:3_9] [stroke-linecap:round] group-has-[:checked]:[animation-duration:1.4s] group-has-[:checked]:[stroke-dasharray:14_7]"
        >
          {[16, 50, 84].map((y) => (
            <path
              key={y}
              d={`M0 50 C 52 50, 48 ${y}, 100 ${y}`}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <span className="ring-background absolute top-1/2 left-1/2 -translate-1/2 rounded-full bg-(--wire) px-2.5 py-[5px] font-mono text-sm font-medium whitespace-nowrap text-(--wire-text) ring-5 transition-colors duration-300">
          {link}
        </span>
      </div>

      <div className="grid gap-[18px] lg:grid-rows-3">{children}</div>
    </div>
  )
}
