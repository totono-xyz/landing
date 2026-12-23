const ITEMS = [
  [
    'You see every change',
    'Work lands in your own repository, as pull requests that an engineer already checked.',
  ],
  [
    'The rules stay with you',
    'Agent instructions and your decisions are plain files you can read.',
  ],
  [
    'A US contract, one invoice',
    'You sign with TOTONO LLC, in Delaware. We work US Eastern hours, in English or Spanish.',
  ],
] as const

function OwnSection() {
  return (
    <section
      id="own"
      aria-labelledby="own-title"
      className="mx-auto max-w-6xl px-6 py-14 sm:py-20 lg:py-24"
    >
      <h2
        id="own-title"
        className="text-[clamp(34px,4.4vw,56px)] leading-[1] font-extrabold tracking-[-0.04em] text-balance"
      >
        Your code and your decisions stay with you.
      </h2>
      <ul className="border-primary mt-10 border-t-2">
        {ITEMS.map(([title, body]) => (
          <li
            key={title}
            className="border-line grid gap-x-14 gap-y-1.5 border-b py-6 md:grid-cols-[1fr_1.35fr] md:items-baseline"
          >
            <h3 className="text-2xl leading-tight font-extrabold tracking-[-0.02em]">
              {title}
              <span className="sr-only">: </span>
            </h3>
            <p className="text-on-surface-variant text-xl text-pretty">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default OwnSection
