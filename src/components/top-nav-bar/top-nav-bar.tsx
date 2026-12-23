function TopNavBar() {
  return (
    <nav className="border-line bg-background/90 fixed top-0 z-50 h-(--nav) w-full border-b backdrop-blur">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-6">
        <a href="/" className="font-brand text-on-surface text-xl font-bold">
          TOTONO
        </a>

        <div className="flex items-center gap-6">
          <div className="hidden gap-6 text-[15px] font-medium sm:flex">
            <a className="hover:text-secondary" href="/#how">
              How it works
            </a>
            <a className="hover:text-secondary" href="/#tools">
              Tools
            </a>
            <a className="hover:text-secondary" href="/faq">
              FAQ
            </a>
          </div>
          <a
            href="/#contact"
            className="bg-primary text-on-primary inline-flex min-h-9 items-center rounded-[10px] px-4 text-[15px] font-bold transition-opacity hover:opacity-90 pointer-coarse:min-h-11"
          >
            Get in touch
          </a>
        </div>
      </div>
    </nav>
  )
}

export default TopNavBar
