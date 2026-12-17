import type { ReactNode } from 'react'

function Tool({
  benefit,
  body,
  name,
  detail,
  links,
}: {
  benefit: string
  body: string
  name: string
  detail: ReactNode
  links: ReactNode
}) {
  return (
    <article className="border-line bg-surface flex flex-col gap-3 rounded-[10px] border p-6 md:p-7">
      <h3 className="font-display text-primary text-xl leading-snug font-extrabold">{benefit}</h3>
      <p className="text-on-surface-variant leading-relaxed">{body}</p>
      <div className="border-line-soft mt-auto flex flex-col gap-2 border-t pt-4">
        <p className="text-muted text-sm leading-relaxed">
          <span className="text-on-surface font-mono font-medium">{name}</span> · {detail}
        </p>
        <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">{links}</p>
      </div>
    </article>
  )
}

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-secondary underline-offset-4 hover:underline"
    >
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  )
}

function ToolsSection() {
  return (
    <section id="tools" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <span className="text-secondary mb-3.5 block font-mono text-xs tracking-[0.14em] uppercase">
          Our tools
        </span>
        <h2 className="font-display text-primary mb-4 max-w-[760px] text-[clamp(30px,3.6vw,44px)] leading-[1.08] font-extrabold tracking-[-0.03em]">
          Two tools that keep the agents on track.
        </h2>
        <p className="text-on-surface-variant mb-12 max-w-[640px] text-lg leading-relaxed">
          Our founder built them. We use them every day on client work.
        </p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-6">
          <Tool
            benefit="Every agent on your project follows the same instructions."
            body="The instructions our agents use are versioned and kept with your project, so every agent works from the same ones."
            name="skilllib"
            detail={
              <>
                Open source (MIT). Agent skills managed like dependencies, pinned per repo in{' '}
                <code className="font-mono text-[0.92em]">skilllib.json</code>.
              </>
            }
            links={
              <>
                <Out href="https://github.com/atralice/skillLib">GitHub</Out>
                <Out href="https://www.npmjs.com/package/skilllib">npm</Out>
              </>
            }
          />
          <Tool
            benefit="Every business decision is written down, and the code points to it."
            body="Agents do not guess quietly. They propose, build and ask. Your answer becomes a rule that you can read later."
            name="Dogma"
            detail={
              <>
                A pattern and one skill. Decisions are plain files in the repo; code names them, as
                in <code className="font-mono text-[0.92em]">(D-12)</code>.
              </>
            }
            links={
              <>
                <a
                  href="/dogma"
                  aria-label="Dogma page"
                  className="text-secondary underline-offset-4 hover:underline"
                >
                  Page
                </a>
                <Out href="https://github.com/atralice/dogma">GitHub</Out>
              </>
            }
          />
        </div>
      </div>
    </section>
  )
}

export default ToolsSection
