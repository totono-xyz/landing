import { Page } from '@/components/page'

const FAQ = [
  [
    'What is Totono?',
    'A nearshore agentic software factory: engineers in Argentina working with a fleet of agents on your codebase, with AI tools we build ourselves. TOTONO LLC, Delaware.',
  ],
  [
    'Which tools do you build?',
    'skilllib, an open-source tool to manage agent skills like dependencies, and Dogma, a pattern and one skill to build an app from recorded product decisions. Antonio Tralice builds both, and the factory uses them every day.',
  ],
  [
    'Can I use the tools without hiring you?',
    'Yes. skilllib is open source on GitHub and npm. Dogma is public on GitHub, and one command installs its skill.',
  ],
  [
    'Which agents do you work with?',
    "Claude Code, Codex, Cursor and Grok out of the box. Using a different agent? Ask, and we'll make it work.",
  ],
  [
    'Who does the work?',
    'Our engineers run the agents and review every change. Humans make the critical calls; agents do the rest.',
  ],
  [
    'How fast can you start?',
    'Days. We connect to your repo, CI, tracker and deploys, and start shipping pull requests.',
  ],
  [
    'Do I keep control of my code?',
    'Yes. Everything lives in your repo: the skills and the decisions. Agents propose product decisions; only a person on your side answers them.',
  ],
  [
    'Why nearshore?',
    'Argentina shares most of the US workday and costs less than a US-based team. You still contract with a US company: one invoice, one point of contact.',
  ],
  [
    'Is Totono cheaper than a US software agency?',
    'Yes. Nearshore engineers in Argentina cost less than a US-based team, and AI agents do much of the work, so one engineer covers what usually takes several.',
  ],
  [
    'Who is Antonio Tralice?',
    'The founder. Software engineer and Y Combinator alum (S20), with more than a decade of experience building software.',
  ],
  [
    'How do I start?',
    'Email toni.tralice@totono.xyz with your product, stack and what you want shipped. We reply within two business days, in English or Spanish.',
  ],
  [
    'How does pricing work?',
    'A free call, then a written proposal with scope, timeline and price. No public price list.',
  ],
]

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ.map(([name, text]) => ({
              '@type': 'Question',
              name,
              acceptedAnswer: { '@type': 'Answer', text },
            })),
          }),
        }}
      />
      <Page label="FAQ" title="Frequently asked questions.">
        <p>
          Not answered here? <a href="/contact">Get in touch</a>.
        </p>
        {FAQ.map(([question, answer]) => (
          <section key={question} className="space-y-4">
            <h2>{question}</h2>
            <p>{answer}</p>
          </section>
        ))}
      </Page>
    </>
  )
}
