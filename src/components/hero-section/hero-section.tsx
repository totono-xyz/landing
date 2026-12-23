import { BOX, BUTTON, Code } from '@/components/product'
import { AGENT_LOGOS } from './agent-logos'

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  )
}

const OPTIONS = ['The price, minus shipping', 'The full price']

/** Illustrative only: one product decision, as the decisions skill records it. Not live data. */
function DecisionExample() {
  return (
    <figure className={`${BOX} m-0 min-w-0 flex-1 basis-[420px] overflow-hidden`}>
      <div className="px-4 pt-6 pb-2 sm:px-[22px]">
        <p className="text-muted">Example: your agent asks</p>
        <p className="mt-1.5 text-2xl leading-[1.18] font-extrabold tracking-[-0.02em] text-pretty">
          A customer cancels after the order ships. What do they get back?
        </p>
        <ol className="divide-line border-line mt-5 divide-y border-t font-bold">
          {OPTIONS.map((name, i) => (
            <li key={name} className={`flex gap-2 py-3.5 ${i === 0 ? 'text-secondary' : ''}`}>
              <span aria-hidden="true" className="w-4 shrink-0">
                {i + 1}.
              </span>
              <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4">
                {name}
                {i === 0 && (
                  <span className="text-base font-semibold">
                    <span className="sr-only">: </span>your answer
                  </span>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <div className="bg-dark dark:border-line dark:border-t">
        <figcaption className="text-dark-body px-4 pt-5 sm:px-[22px]">
          <p>It becomes a rule in your code:</p>
        </figcaption>
        <Code
          name="src/refund.ts"
          className="rounded-none! dark:ring-0!"
          lines={[
            '// A refund keeps the shipping cost (D-7c1f-1)',
            'return order.total - order.shipping;',
          ]}
        />
      </div>
    </figure>
  )
}

const EMAIL = 'toni.tralice@totono.xyz'

function HeroSection() {
  return (
    <>
      <section className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-14 gap-y-10 px-6 pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20">
        <div className="min-w-0 flex-1 basis-[480px]">
          <p className="text-muted">Nearshore agentic software factory</p>

          <h1 className="mt-3 text-[clamp(38px,5vw,62px)] leading-[1] font-extrabold tracking-[-0.045em] text-balance">
            <span className="block">AI agents write the code.</span>{' '}
            <span className="block">
              You decide <span className="text-secondary">how your business works.</span>
            </span>
          </h1>

          <p className="text-on-surface-variant mt-5 max-w-[500px] text-xl text-pretty">
            When a business rule is unclear, our agents ask you. An engineer checks every change
            before you get it.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <div className="relative max-sm:w-full">
              <a
                href={`mailto:${EMAIL}`}
                data-copy={EMAIL}
                className="bg-fill hover:bg-fill-hover rounded-control inline-flex min-h-[54px] items-center gap-2.5 px-6 font-bold text-white transition-colors max-sm:w-full max-sm:justify-center"
              >
                Get a written price
                <ArrowIcon />
              </a>
              <span
                role="status"
                data-copied
                className="text-muted absolute -bottom-6 left-0 text-sm whitespace-nowrap opacity-0 transition-opacity duration-300"
              />
            </div>
            <a href="#price" className={BUTTON}>
              How pricing works
            </a>
          </div>

          <ul
            id="nearshore"
            className="text-muted mt-7 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-base"
          >
            <li className="flex items-center gap-2">
              <svg
                role="img"
                aria-label="(flag of Argentina)"
                viewBox="0 0 18 12"
                className="ring-line h-3 w-[18px] rounded-[2px] ring-1"
              >
                <rect width="18" height="12" fill="#74acdf" />
                <rect y="4" width="18" height="4" fill="#fff" />
                <circle cx="9" cy="6" r="1.4" fill="#f6b40e" />
              </svg>
              Engineers in Argentina
            </li>
            <li>US contract</li>
            <li>US Eastern hours</li>
          </ul>
        </div>

        <DecisionExample />
      </section>

      <section aria-label="Coding agents we work with" className="border-line bg-surface border-y">
        <div className="text-muted mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-4 px-6 py-5">
          <span className="text-base">Works with the AI tools your team uses</span>
          <ul className="text-on-surface flex flex-wrap items-center gap-x-9 gap-y-3">
            {AGENT_LOGOS.map(([name, url, path]) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary flex items-center gap-2.5 font-medium transition-colors"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    fillRule="evenodd"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                  {name}
                </a>
              </li>
            ))}
            <li className="text-muted text-base">Others on request</li>
          </ul>
        </div>
      </section>
    </>
  )
}

export { ArrowIcon }
export default HeroSection
