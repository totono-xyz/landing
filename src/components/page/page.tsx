import type { ReactNode } from 'react'
import { Footer } from '@/components/footer'
import { TopNavBar } from '@/components/top-nav-bar'

type PageProps = {
  label: string
  title: string
  children: ReactNode
}

function Page({ label, title, children }: PageProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopNavBar />

      <main className="flex-grow pt-(--nav)">
        <article className="mx-auto max-w-3xl px-6 pt-12 pb-24">
          <span className="text-secondary mb-3 block font-semibold">{label}</span>
          <h1 className="mb-9 text-[clamp(36px,5vw,56px)] leading-[1.02] font-extrabold tracking-[-0.04em] text-balance">
            {title}
          </h1>
          <div className="text-on-surface-variant [&_h2]:text-primary [&_a]:text-primary space-y-6 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:tracking-[-0.02em] [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
            {children}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}

export default Page
