const ITEMS = [
  ['The work lives in your code', 'Everything we build goes into your own code repository.', null],
  [
    'You see every change',
    'Each change is visible to you, and an engineer has checked it first.',
    'Reviewed pull requests in your repo.',
  ],
  [
    'The rules stay with your project',
    'The instructions our agents follow and the business decisions you make are plain files in your repository.',
    'skilllib.json and decision files, next to your code.',
  ],
  [
    'A US contract, one invoice',
    'You sign with TOTONO LLC, a Delaware company, and get one invoice. We work US Eastern hours, in English or Spanish.',
    null,
  ],
] as const

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-ok mt-0.5 shrink-0"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

function OwnSection() {
  return (
    <section
      id="own"
      aria-labelledby="own-title"
      className="border-line bg-surface scroll-mt-20 border-y"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[2fr_3fr] md:gap-14">
        <div className="flex flex-col gap-4">
          <span className="text-secondary font-mono text-xs tracking-[0.14em] uppercase">
            What you own and see
          </span>
          <h2
            id="own-title"
            className="font-display text-primary text-[clamp(28px,3.2vw,40px)] leading-[1.1] font-extrabold tracking-[-0.03em]"
          >
            Your project stays in your hands.
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            The work, the agent instructions and the decisions all live where you can see them: in
            your own repository.
          </p>
        </div>
        <ul className="flex flex-col">
          {ITEMS.map(([title, body, tech]) => (
            <li
              key={title}
              className="border-line flex gap-3.5 border-t py-5 first:border-t-0 first:pt-0 last:pb-0"
            >
              <CheckIcon />
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-primary text-lg leading-tight font-extrabold">
                  {title}
                </h3>
                <p className="text-on-surface-variant leading-relaxed">{body}</p>
                {tech && (
                  <p className="text-muted font-mono text-xs leading-relaxed">
                    <span className="sr-only">For engineers: </span>
                    {tech}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default OwnSection
