import { StepIcon } from './step-icons'

const STEPS = [
  ['Email us', 'Tell us what you want built. We reply within two business days to set up a call.'],
  ['Get a written price', 'Scope, timeline and price. You decide if we start.'],
  ['Work starts in days', 'We connect to your code and to the tools your team uses.'],
  ['You get checked work', 'Agents build. An engineer reviews. You get pull requests.'],
] as const

const REASONS = [
  ['Engineers in Argentina', 'Costs are lower there than in the US.'],
  ['AI agents do much of the work', 'One engineer covers what usually takes several.'],
] as const

/** The dotted line from one drawing to the next. It stops at the end of a row. */
const WIRE =
  'sm:before:absolute sm:before:top-[72px] sm:before:left-[calc(50%+84px)] sm:before:w-[calc(100%-136px)] sm:before:border-t-[3px] sm:before:border-dotted sm:before:border-dot sm:last:before:hidden sm:max-lg:even:before:hidden'

function ServicesSection() {
  return (
    <section
      id="price"
      aria-labelledby="price-title"
      className="mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:py-24"
    >
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1.35fr_1fr] lg:gap-y-14">
        <div>
          <span id="how" className="text-muted mb-3 block scroll-mt-10">
            How it works · what it costs
          </span>
          <h2
            id="price-title"
            className="mb-4 text-[clamp(34px,4.4vw,56px)] leading-[1] font-extrabold tracking-[-0.04em] text-balance"
          >
            US quality, at Argentina prices.
          </h2>
          <p className="text-on-surface-variant text-xl text-pretty">
            You get the price in writing before work starts. The first call and the proposal are
            free.
          </p>
        </div>

        <ol className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:col-span-2 lg:row-start-2 lg:grid-cols-4">
          {STEPS.map(([name, description], i) => (
            <li key={name} className={`relative flex gap-4 sm:block sm:text-center ${WIRE}`}>
              <StepIcon index={i} />
              <div>
                <h3 className="text-[21px] leading-tight font-extrabold tracking-[-0.02em] sm:mt-4">
                  <span aria-hidden="true" className="text-secondary">
                    {i + 1}.{' '}
                  </span>
                  {name}
                  <span className="sr-only">: </span>
                </h3>
                <p className="text-on-surface-variant mx-auto mt-1.5 text-pretty sm:max-w-[270px]">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="border-line lg:col-start-2 lg:row-start-1 lg:border-l lg:pl-10">
          <h3 className="text-muted">Why it costs less</h3>
          <ul className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-1">
            {REASONS.map(([title, body]) => (
              <li key={title}>
                <p className="text-[21px] leading-tight font-extrabold tracking-[-0.02em]">
                  {title}
                  <span className="sr-only">: </span>
                </p>
                <p className="text-on-surface-variant mt-1">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
