import { ArrowIcon } from '@/components/hero-section'

const EMAIL = 'toni.tralice@totono.xyz'

function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-28">
        <span className="text-secondary font-mono text-xs tracking-[0.14em] uppercase">
          One email to start
        </span>

        <h2 className="font-display text-primary max-w-[820px] text-[clamp(32px,4vw,48px)] leading-[1.08] font-extrabold tracking-[-0.03em]">
          Tell us what you want built.
        </h2>

        <ol className="text-on-surface-variant flex flex-col gap-x-8 gap-y-2 text-lg leading-relaxed md:flex-row">
          {[
            'We reply within two business days.',
            'You get a free call.',
            'You get a written proposal with the price.',
          ].map((step, i) => (
            <li key={step} className="flex items-baseline gap-2.5">
              <span aria-hidden="true" className="text-secondary font-mono text-sm">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>

        <div className="relative flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            className="bg-accent hover:bg-accent-hover font-display inline-flex min-h-13 items-center gap-2.5 rounded-md px-6 text-base font-extrabold text-white transition-colors"
            href={`mailto:${EMAIL}`}
            data-copy={EMAIL}
          >
            Email us
            <ArrowIcon />
          </a>

          <span className="text-on-surface font-mono text-sm break-all">{EMAIL}</span>
          <span
            role="status"
            data-copied
            className="text-muted absolute -bottom-8 left-0 font-sans text-xs opacity-0 transition-opacity duration-300"
          />
        </div>
      </div>
    </section>
  )
}

export default ContactSection
