import { BUTTON, CARD, Code, Dots, NOTE } from '@/components/product'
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
    <figure className="m-0 min-w-0 flex-1 basis-[420px]">
      <div className={`${CARD} p-5 sm:p-7`}>
        <p className="text-secondary text-base font-semibold">Example: your agent asks</p>
        <p className="mt-2 text-2xl leading-[1.18] font-extrabold tracking-[-0.02em] text-pretty">
          A customer cancels after the order ships. What do they get back?
        </p>
        <ol className="mt-5 flex flex-col gap-2.5">
          {OPTIONS.map((name, i) => (
            <li
              key={name}
              className={`rounded-control flex items-center gap-3.5 border-2 px-3.5 py-3 font-bold ${
                i === 0 ? 'border-accent bg-accent/10' : 'border-line'
              }`}
            >
              <span
                aria-hidden="true"
                className={`grid size-8 shrink-0 place-items-center rounded-full font-mono text-[15px] font-medium ${
                  i === 0 ? 'bg-fill text-white' : 'bg-background text-on-surface-variant'
                }`}
              >
                {i + 1}
              </span>
              <span className="flex flex-1 flex-col sm:flex-row sm:items-center sm:justify-between">
                {name}
                {i === 0 && (
                  <span className="text-secondary text-base font-semibold">
                    <span className="sr-only">: </span>your answer
                  </span>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className={`${NOTE} mt-5 mb-2.5`}>
        <p>It becomes a rule in your code:</p>
      </figcaption>
      <Code
        name="src/refund.ts"
        lines={[
          '// A refund keeps the shipping cost (D-7c1f-1)',
          'return order.total - order.shipping;',
        ]}
      />
    </figure>
  )
}

const EMAIL = 'toni.tralice@totono.xyz'

function HeroSection() {
  return (
    <>
      <section className="relative isolate mx-auto flex max-w-6xl flex-wrap items-center gap-x-14 gap-y-12 px-6 pt-10 pb-16 lg:pt-14 lg:pb-20">
        <Dots />
        <div className="min-w-0 flex-1 basis-[480px]">
          <p className="text-secondary font-semibold">Nearshore agentic software factory</p>

          <h1 className="mt-3 text-[clamp(38px,5vw,62px)] leading-[1] font-extrabold tracking-[-0.045em] text-balance">
            Ship your software faster, for less. <br className="hidden lg:block" />
            <span className="text-secondary">You keep the product calls.</span>
          </h1>

          <p className="text-on-surface-variant mt-5 max-w-[500px] text-xl text-pretty">
            Our engineers run AI agents on your code and check every change. You answer the product
            questions.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <div className="relative">
              <a
                href={`mailto:${EMAIL}`}
                data-copy={EMAIL}
                className="bg-fill hover:bg-fill-hover rounded-control inline-flex min-h-[54px] items-center gap-2.5 px-6 font-bold text-white transition-colors"
              >
                Email us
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
