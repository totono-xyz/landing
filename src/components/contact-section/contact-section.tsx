import { ArrowIcon } from '@/components/hero-section'

const EMAIL = 'toni.tralice@totono.xyz'

const NEXT = [
  'We reply within two business days.',
  'You get a free call.',
  'You get a written proposal with the price.',
]

function ContactSection() {
  return (
    <section id="contact" className="bg-fill text-white">
      <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-10 px-6 py-14 sm:py-20 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:py-24">
        <div>
          <h2 className="text-[clamp(44px,7vw,92px)] leading-[0.95] font-extrabold tracking-[-0.05em] text-balance">
            Tell us what you want built.
          </h2>
          <p className="mt-6 max-w-[560px] text-xl text-pretty">
            Get a price in writing. Send three lines: your product, what you need, and your
            deadline.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              className="rounded-control inline-flex min-h-[54px] items-center gap-2.5 bg-white px-6 font-bold text-[#14161a] transition-opacity hover:opacity-90"
              href={`mailto:${EMAIL}`}
              data-copy={EMAIL}
            >
              Email us
              <ArrowIcon />
            </a>

            <span className="text-xl break-all">{EMAIL}</span>
            <span
              role="status"
              data-copied
              className="absolute -bottom-8 left-0 text-sm opacity-0 transition-opacity duration-300"
            />
          </div>
        </div>

        <div>
          <h3>What happens next</h3>
          <ol className="mt-2 divide-y divide-white/30 text-xl">
            {NEXT.map((step, i) => (
              <li key={step} className="flex items-baseline gap-3 py-3.5">
                <span aria-hidden="true" className="w-5 shrink-0 font-extrabold">
                  {i + 1}.
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
