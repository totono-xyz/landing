import type { ReactNode } from 'react'

function Tool({
  name,
  benefit,
  body,
  links,
}: {
  name: string
  benefit: string
  body: string
  links: ReactNode
}) {
  return (
    <article className="border-dark-line-strong flex flex-col border-t py-10 md:border-t-0 md:py-2 md:last:border-l md:last:pl-10">
      <h3 className="text-[clamp(48px,7vw,92px)] leading-[0.95] font-extrabold tracking-[-0.035em]">
        {name}
      </h3>
      <p className="mt-6 text-2xl leading-tight font-bold text-balance">{benefit}</p>
      <p className="text-dark-body mt-2 mb-7 max-w-[440px]">{body}</p>
      <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1 font-semibold">{links}</p>
    </article>
  )
}

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent-on-dark underline-offset-4 hover:underline"
    >
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  )
}

function ToolsSection() {
  return (
    <section id="tools" className="bg-dark dark:border-line text-white dark:border-y">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:py-24">
        <span className="text-dark-muted mb-3 block">Our tools</span>
        <h2 className="mb-3 text-[34px] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance">
          Two tools that keep the agents on track.
        </h2>
        <p className="text-dark-body mb-12 text-xl">
          We built them, and we use them every day on client work.
        </p>

        <div className="grid md:grid-cols-2 md:gap-x-10">
          <Tool
            name="skilllib"
            benefit="Every agent follows the same instructions."
            body="Agent skills, managed like dependencies: versioned, and pinned in each repo. Open source."
            links={
              <>
                <a
                  href="/skilllib"
                  className="text-accent-on-dark underline-offset-4 hover:underline"
                >
                  See skilllib
                </a>
                <Out href="https://github.com/atralice/skillLib">GitHub</Out>
                <Out href="https://www.npmjs.com/package/skilllib">npm</Out>
              </>
            }
          />
          <Tool
            name="Dogma"
            benefit="Every product decision is written down."
            body="Agents propose, build and ask. Your answer becomes a rule, and the code points to it."
            links={
              <>
                <a href="/dogma" className="text-accent-on-dark underline-offset-4 hover:underline">
                  See Dogma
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
