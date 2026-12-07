import { StepIcon } from './step-icons'

const STEPS = [
  [
    'Email us',
    'Tell us what you want built. We reply within two business days to set up a free call.',
    null,
  ],
  [
    'Get a written price',
    'Scope, timeline and price, in writing. The proposal is free, and you decide before any work starts.',
    null,
  ],
  [
    'We connect to your tools',
    'We get access to your code and the tools your team uses. Work starts in days.',
    'Repo, CI, issue tracker, deploys.',
  ],
  [
    'You get checked work',
    'AI agents build. An engineer checks every change. You answer the product questions.',
    'Delivered as reviewed pull requests.',
  ],
] as const

const REASONS = [
  [
    'Engineers in Argentina',
    'Our engineers work from Argentina, where costs are lower than in the US.',
  ],
  [
    'AI agents do much of the work',
    'So one engineer covers what usually takes several. Their time goes into checking the work.',
  ],
] as const

function ServicesSection() {
  return (
    <section
      id="price"
      aria-labelledby="price-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24"
    >
      <span
        id="how"
        className="text-secondary mb-3.5 block scroll-mt-24 font-mono text-xs tracking-[0.14em] uppercase"
      >
        How it works · what it costs
      </span>
      <h2
        id="price-title"
        className="font-display text-primary mb-5 max-w-[700px] text-[clamp(32px,4vw,48px)] leading-[1.08] font-extrabold tracking-[-0.03em]"
      >
        You know the price before any work starts.
      </h2>
      <p className="text-on-surface-variant mb-14 max-w-[600px] text-lg leading-relaxed">
        Every project gets its own written proposal. It is free, and nothing starts until you agree
        to it.
      </p>

      <ol className="border-primary grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-x-7 border-t-2 pt-7">
        {STEPS.map(([name, description, tech], i) => (
          <li key={name} className="row-span-4 grid grid-rows-subgrid content-start gap-3 pb-8">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="text-secondary font-mono text-sm">
                {String(i + 1).padStart(2, '0')}
              </span>
              <StepIcon index={i} />
            </div>
            <h3 className="font-display text-primary mt-3 text-[22px] leading-tight font-extrabold">
              {name}
              <span className="sr-only">: </span>
            </h3>
            <p className="text-on-surface-variant leading-relaxed">{description}</p>
            <p className="text-muted font-mono text-xs leading-relaxed">
              {tech && (
                <>
                  <span className="sr-only">For engineers: </span>
                  {tech}
                </>
              )}
            </p>
          </li>
        ))}
      </ol>

      <div className="border-primary bg-surface mt-4 grid gap-6 rounded-xl border-2 p-6 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-8 md:p-8">
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-primary text-2xl leading-tight font-extrabold">
            Why it costs less
          </h3>
          <p className="text-on-surface-variant leading-relaxed">
            Less than a US agency or an in-house team, for two plain reasons.
          </p>
        </div>
        {REASONS.map(([title, body], i) => (
          <div key={title} className="border-line flex gap-4 md:border-l md:pl-8">
            <span
              aria-hidden="true"
              className="bg-highlight text-secondary font-display flex size-9 shrink-0 items-center justify-center rounded-full text-base font-extrabold"
            >
              {i + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h4 className="font-display text-primary text-lg leading-tight font-extrabold">
                {title}
              </h4>
              <p className="text-on-surface-variant leading-relaxed">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
