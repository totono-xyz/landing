import type { ReactNode } from 'react'

const EMAIL = 'toni.tralice@totono.xyz'

const LINKS = [
  ['About', '/about'],
  ['skilllib', '/skilllib'],
  ['Dogma', '/dogma'],
  ['Nearshore AI development', '/nearshore-ai-software-development'],
  ['FAQ', '/faq'],
  ['Contact', '/contact'],
  ['Privacy', '/privacy'],
] as const

/** `children` are the extra links of the page, above the links of the site. */
function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer className="border-line text-muted mt-auto w-full border-t text-base">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-9">
        {children && (
          <nav
            aria-label="This page"
            className="[&_a]:text-primary flex flex-wrap gap-x-6 gap-y-1 [&_a]:py-1.5 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4"
          >
            {children}
          </nav>
        )}
        <nav aria-label="Site" className="flex flex-wrap gap-x-6 gap-y-1">
          {LINKS.map(([name, href]) => (
            <a key={href} className="hover:text-primary py-1.5 transition-colors" href={href}>
              {name}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p>&copy; {new Date().getFullYear()} TOTONO LLC. Registered in Delaware.</p>
          <div className="relative">
            <a
              className="hover:text-primary transition-colors"
              href={`mailto:${EMAIL}`}
              data-copy={EMAIL}
            >
              {EMAIL}
            </a>
            <span
              role="status"
              data-copied
              className="absolute -bottom-6 left-0 text-sm whitespace-nowrap opacity-0 transition-opacity duration-300"
            />
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
