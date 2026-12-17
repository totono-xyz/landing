import type { ReactNode } from 'react'
import { BUTTON, CARD, Code, Command, DogmaPage, ID, NOTE, REPO, Step } from '@/components/dogma'
import type { Line } from '@/components/dogma'

// Dogma has a page on the site of Totono (D-648b-1 in github.com/atralice/dogma).
// Pages ship no JavaScript, so the example uses radio inputs and CSS: each answer is in the HTML,
// and the checked radio selects the one that shows.

const KEEP = `  // A refund keeps the shipping cost (${ID})`
const FULL = `  // A refund gives back the full price (${ID})`
const FILE = '.decisions/7c1f0c0e-….yaml'

const WAITING = 'group-has-[:checked]:hidden'
const ANSWER_1 = 'hidden group-has-[#answer-1:checked]:block'
const ANSWER_2 = 'hidden group-has-[#answer-2:checked]:block'
const NOT_ANSWER_2 = 'group-has-[#answer-2:checked]:hidden'

const answer = (value: string, said: string): Line[] => [
  'options: # no change',
  { add: 'answer:' },
  { add: `  value: ${value}` },
  { add: '  by: you' },
  { add: '  at: "2026-12-07"' },
  { add: `  said: "${said}"` },
]

function Choice({
  n,
  title,
  example,
  recommended,
}: {
  n: number
  title: string
  example: string
  recommended?: boolean
}) {
  return (
    <label className="border-line has-checked:border-accent has-checked:bg-accent/10 has-focus-visible:outline-accent relative grid cursor-pointer grid-cols-[32px_1fr] gap-3.5 rounded-[14px] border-2 p-4 transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-3">
      <input type="radio" name="dogma-answer" id={`answer-${n}`} className="peer sr-only" />
      <span className="bg-background text-on-surface-variant grid size-8 place-items-center rounded-full font-mono text-[15px] font-medium transition-colors peer-checked:bg-(--fill) peer-checked:text-white">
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

/** One end of the wires: the file, the code or the agent. */
function Node({ children }: { children: ReactNode }) {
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

function Says({
  label,
  title,
  children,
  className,
}: {
  label?: string
  title: string
  children: string
  className: string
}) {
  return (
    <div className={className}>
      <p className="font-semibold">
        {label && <span className="sr-only">{`${label}: `}</span>}
        {title}
      </p>
      <p className={`${NOTE} mt-1.5`}>{children}</p>
    </div>
  )
}

function Example() {
  return (
    <div className="group flex flex-col gap-[18px] [--wire-text:var(--color-on-primary)] [--wire:var(--color-primary)] has-checked:[--wire-text:#fff] has-checked:[--wire:var(--fill)] lg:grid lg:grid-cols-[minmax(0,1fr)_132px_minmax(0,1.12fr)] lg:gap-0">
      <div className={`${CARD} flex flex-col justify-center gap-3.5 p-5 sm:p-7`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-secondary text-base font-semibold">Try it: answer your agent</p>
          <span
            aria-hidden="true"
            className="rounded-full bg-(--wire) px-3 py-1 text-[15px] font-semibold text-(--wire-text) transition-colors duration-300"
          >
            <span className={WAITING}>Waiting for you</span>
            <span className="hidden group-has-[:checked]:inline">Now a rule</span>
          </span>
        </div>
        <h2
          id="question"
          className="text-[27px] leading-[1.15] font-extrabold tracking-[-0.02em] text-pretty"
        >
          A customer cancels an order after it ships. What does the customer get back?
        </h2>
        <div role="radiogroup" aria-labelledby="question" className="flex flex-col gap-3.5">
          <Choice
            n={1}
            title="The price, minus shipping"
            example="$40 order, $6 shipping: they get $34."
            recommended
          />
          <Choice n={2} title="The full price" example="Same order: they get $40." />
        </div>
        <p className={NOTE}>
          I’d go with 1. The shop already paid the carrier and can’t get that money back.
        </p>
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
          {ID}
        </span>
      </div>

      <div className="grid gap-[18px] lg:grid-rows-3">
        <Node>
          <Code
            className={`${WAITING} h-full`}
            label="Before you answer"
            name={FILE}
            lines={[
              `id: ${ID}`,
              'title: What a refund gives back',
              'proposed:',
              '  value: minus-shipping',
              '  by: claude',
              '# no answer yet, so not a rule',
            ]}
          />
          <Code
            className={`${ANSWER_1} h-full`}
            label="If you answer 1"
            name={FILE}
            lines={answer('minus-shipping', '1')}
          />
          <Code
            className={`${ANSWER_2} h-full`}
            label="If you answer 2"
            name={FILE}
            lines={answer('full', '2')}
          />
        </Node>
        <Node>
          <Code
            className={`${NOT_ANSWER_2} h-full`}
            label="Before you answer, or if you answer 1"
            name="src/refund.ts"
            lines={[
              'export function refundAmount(order: Order) {',
              KEEP,
              '  return order.total - order.shipping;',
              '}',
            ]}
          />
          <Code
            className={`${ANSWER_2} h-full`}
            label="If you answer 2"
            name="src/refund.ts"
            lines={[
              { del: KEEP },
              { del: '  return order.total - order.shipping;' },
              { add: FULL },
              { add: '  return order.total;' },
            ]}
          />
        </Node>
        <Node>
          <div
            aria-live="polite"
            className={`${CARD} flex h-full min-h-[130px] flex-col justify-center gap-1.5 rounded-[14px] px-6 py-5`}
          >
            <p className="text-muted text-[15px] font-semibold">Agent</p>
            <Says
              className={WAITING}
              label="Before you answer"
              title="Refunds are done. I need one answer from you."
            >
              I went with option 1 so I could keep working.
            </Says>
            <Says
              className={ANSWER_1}
              label="If you answer 1"
              title="Got it: the price, minus shipping."
            >
              That’s what I built, so the code stays as it is.
            </Says>
            <Says className={ANSWER_2} label="If you answer 2" title="Got it: the full price.">
              I changed the code and its test to match.
            </Says>
          </div>
        </Node>
      </div>
    </div>
  )
}

const Who = ({ children }: { children: string }) => (
  <p className="text-dark-body text-base font-semibold">
    {children}
    <span className="sr-only">: </span>
  </p>
)
const Meta = ({ children }: { children: string }) => (
  <p className="text-dark-body font-mono text-sm"> {children}</p>
)

const BEFORE = { tone: 'text-[#aab1bb]', dashed: true }
const AFTER = { tone: 'text-[#8fa8ff]' }

export default function DogmaRoute() {
  return (
    <DogmaPage link={{ href: '/dogma/details', text: 'How Dogma works' }}>
      <section className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pt-12 pb-20 lg:gap-16 lg:pt-18 lg:pb-26">
        <div className="relative flex flex-col items-center gap-6.5 text-center [&>*]:relative">
          <span
            aria-hidden="true"
            className="absolute! -inset-x-16 -top-15 -bottom-12.5 bg-[radial-gradient(#bdb7a8_1.3px,transparent_1.3px)] [mask-image:radial-gradient(60%_62%_at_50%_60%,#000_25%,transparent_100%)] bg-size-[26px_26px] dark:opacity-30"
          />
          <p className="text-secondary self-start font-semibold">Dogma · by Totono</p>
          <h1 className="self-start text-left text-[clamp(44px,8.4vw,108px)] leading-[0.93] font-extrabold tracking-[-0.05em]">
            Build an app from <span className="text-secondary">decisions</span>.
          </h1>
          <p className="text-on-surface-variant max-w-[660px] text-[21px] text-balance">
            A skill for coding agents. Your agent writes down the product decisions it makes, then
            asks you about them. Your answer becomes a rule.
          </p>
          <div className="flex max-w-full flex-wrap justify-center gap-3">
            <pre
              tabIndex={0}
              className="bg-dark text-on-dark dark:ring-dark-line max-w-full overflow-x-auto rounded-[14px] px-5 py-4 text-left font-mono text-[15px] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_14px_28px_-10px_rgba(15,18,24,0.5)] dark:ring-1"
            >
              <Command prompt="$">npx skills add atralice/dogma --skill decisions</Command>
            </pre>
            <a href={REPO} className={BUTTON}>
              Dogma on GitHub
            </a>
          </div>
          <p className="text-muted text-base">No package, no app. Just files in your repo.</p>
        </div>

        <Example />

        <div className="flex justify-center lg:-mt-4">
          <a href="/dogma/details" className={BUTTON}>
            See how it works
          </a>
        </div>
      </section>

      <section className="bg-dark dark:border-line text-white dark:border-y">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-20 lg:gap-16 lg:py-26">
          <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-2">
            <h2 className="text-[clamp(36px,5vw,64px)] leading-[0.98] font-extrabold tracking-[-0.04em] text-balance">
              Your agent makes product decisions you never hear about.
            </h2>
            <p className="text-dark-body text-xl text-pretty">
              You ask for a feature. The code can’t answer every product question, so the agent
              picks something and moves on. Here’s the same request, with and without Dogma.
            </p>
          </div>

          <div className="grid gap-14 lg:grid-cols-2">
            <div className="flex flex-col gap-7">
              <h3 className="text-[26px] font-extrabold tracking-[-0.02em]">Without Dogma</h3>
              <ol>
                <Step {...BEFORE}>
                  <Who>You</Who>
                  <p className="text-xl">Add refunds for canceled orders.</p>
                </Step>
                <Step {...BEFORE}>
                  <Who>Agent</Who>
                  <p className="text-xl">Refunds are done.</p>
                  <Meta>14 files changed</Meta>
                </Step>
                <Step {...BEFORE} dot="border-[2.5px] border-dashed border-current" last>
                  <Who>The decision</Who>
                  <p className="text-dark-body">
                    The agent decided that a refund gives back the full price.{' '}
                    <strong className="text-white">
                      Nobody told you, and it isn’t written down.
                    </strong>{' '}
                    The next agent can change it, and you won’t hear about that either.
                  </p>
                </Step>
              </ol>
            </div>

            <div className="flex flex-col gap-7">
              <h3 className="text-[26px] font-extrabold tracking-[-0.02em]">With Dogma</h3>
              <ol>
                <Step {...AFTER}>
                  <Who>You</Who>
                  <p className="text-xl">Add refunds for canceled orders.</p>
                </Step>
                <Step {...AFTER}>
                  <Who>Agent</Who>
                  <p className="text-xl">Refunds are done. I need one answer from you.</p>
                  <Meta>14 files changed · 1 decision</Meta>
                </Step>
                <Step {...AFTER} dot="bg-current ring-6 ring-[#8fa8ff]/22" last>
                  <Who>The decision</Who>
                  <p className="text-dark-body">
                    The agent picked its best option and kept working.{' '}
                    <strong className="text-white">
                      Its choice is in a file, waiting for your answer.
                    </strong>
                  </p>
                </Step>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </DogmaPage>
  )
}
