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

type Option = { name: string; gain: string; risk: string; proposed?: boolean }

const OPTIONS: Option[] = [
  {
    name: 'The full price',
    gain: 'Simple for the customer.',
    risk: 'The shop loses the shipping cost on each return.',
  },
  {
    name: 'The price without shipping',
    gain: 'A return costs the shop nothing.',
    risk: 'Some customers can find it unfair.',
    proposed: true,
  },
]

/** Illustrative only: one product decision, as the decisions skill records it. Not live data. */
function DecisionExample() {
  return (
    <figure className="m-0 flex min-w-0 flex-1 basis-[420px] flex-col gap-3">
      <div className="border-line bg-surface relative overflow-hidden rounded-2xl border shadow-[0_34px_70px_-40px_rgba(20,22,26,0.45)]">
        <span
          aria-hidden="true"
          className="from-accent to-ok absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
        />
        <div className="border-line-soft flex items-center justify-between gap-3 border-b px-5 pt-5 pb-4 sm:px-7">
          <p className="flex items-baseline gap-2.5">
            <span className="text-secondary font-mono text-xs font-semibold">D-12</span>
            <span className="font-display text-primary text-base font-extrabold">
              A product decision
            </span>
          </p>
          <span className="border-line text-muted rounded-full border px-2.5 py-0.5 font-mono text-[11px] tracking-[0.1em] uppercase">
            Example
          </span>
        </div>

        <div className="flex flex-col gap-5 px-5 pt-5 pb-6 sm:px-7">
          <div className="flex flex-col gap-1">
            <p className="text-muted font-mono text-[11px] tracking-[0.12em] uppercase">
              The question
            </p>
            <p className="font-display text-primary text-[17px] leading-snug font-extrabold">
              A customer cancels after the order ships. What do they get back?
            </p>
          </div>

          <ul className="flex flex-col gap-2.5">
            {OPTIONS.map((o) => (
              <li
                key={o.name}
                className={`rounded-lg border px-3.5 py-3 ${
                  o.proposed ? 'border-accent bg-background' : 'border-line bg-background'
                }`}
              >
                <p className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="text-primary font-semibold">{o.name}</span>
                  {o.proposed && (
                    <span className="text-secondary font-mono text-[11px] tracking-[0.08em] uppercase">
                      Agent proposes · built
                    </span>
                  )}
                </p>
                <p className="text-on-surface-variant mt-1 text-sm leading-relaxed">
                  <span className="text-ok font-semibold">Gain:</span> {o.gain}{' '}
                  <span className="text-attention font-semibold">Risk:</span> {o.risk}
                </p>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-1.5">
            <p className="text-secondary font-mono text-[11px] font-semibold tracking-[0.12em] uppercase">
              Your answer
            </p>
            <p className="bg-accent self-start rounded-lg rounded-tl-sm px-3.5 py-2 text-[15px] leading-snug font-medium text-white">
              Without shipping, yes.
            </p>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Now it is a rule. Only a person can answer, and the code points to the decision:
            </p>
            <code className="bg-dark text-on-dark self-start rounded-md px-3 py-1.5 font-mono text-[13px]">
              {'// Refund keeps the shipping cost (D-12)'}
            </code>
          </div>
        </div>
      </div>
      <figcaption className="text-muted text-sm leading-relaxed">
        Example. Agents make their best call, build it and ask. You give the answer, and it stays in
        your project.
      </figcaption>
    </figure>
  )
}

const EMAIL = 'toni.tralice@totono.xyz'

function HeroSection() {
  return (
    <>
      <section className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-14 gap-y-12 px-6 pt-12 pb-16 md:pt-16">
        <div className="flex min-w-0 flex-1 basis-[480px] flex-col gap-6">
          <p className="text-secondary font-mono text-xs tracking-[0.14em] uppercase">
            Nearshore agentic software factory
          </p>

          <h1 className="font-display text-primary text-[clamp(36px,4.6vw,60px)] leading-[1.04] font-extrabold tracking-[-0.035em]">
            Ship your software faster, for less. <br className="hidden lg:block" />
            <span className="bg-[linear-gradient(transparent_62%,var(--color-highlight)_62%,var(--color-highlight)_92%,transparent_92%)]">
              You keep the product calls.
            </span>
          </h1>

          <p className="text-on-surface-variant max-w-[540px] text-lg leading-relaxed">
            Our engineers in Argentina run AI coding agents on your code and check every change. You
            answer the product questions in one line. Work starts in days. You get a US contract,
            one invoice and one point of contact.
          </p>

          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <a
                href={`mailto:${EMAIL}`}
                data-copy={EMAIL}
                className="bg-accent hover:bg-accent-hover font-display inline-flex min-h-13 items-center gap-2.5 rounded-md px-6 text-base font-extrabold text-white transition-colors"
              >
                Email us
                <ArrowIcon />
              </a>
              <span
                role="status"
                data-copied
                className="text-muted absolute -bottom-6 left-0 font-sans text-xs whitespace-nowrap opacity-0 transition-opacity duration-300"
              />
            </div>
            <a
              href="#price"
              className="border-primary text-primary font-display hover:bg-surface inline-flex min-h-13 items-center rounded-md border px-5 text-base font-bold transition-colors"
            >
              How price works
            </a>
          </div>

          <p className="text-on-surface-variant -mt-2 text-sm leading-relaxed">
            The founder replies within two business days. The first call and the written proposal
            are free.
          </p>

          <ul
            id="nearshore"
            className="text-muted flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs"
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
            <li>TOTONO LLC, Delaware</li>
            <li>US Eastern hours</li>
            <li>English and Spanish</li>
          </ul>
        </div>

        <DecisionExample />
      </section>

      <section aria-label="Coding agents we work with" className="border-line bg-surface border-y">
        <div className="text-muted mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-4 px-6 py-5">
          <span className="font-mono text-xs tracking-[0.12em] uppercase">
            Works with the AI tools your team uses
          </span>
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
            <li className="text-muted text-sm">Others on request</li>
          </ul>
        </div>
      </section>
    </>
  )
}

export { ArrowIcon }
export default HeroSection
