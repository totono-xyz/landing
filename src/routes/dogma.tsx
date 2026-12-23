import {
  AFTER,
  ANSWER_1,
  ANSWER_2,
  AgentSays,
  BEFORE,
  BUTTON,
  Code,
  DarkBand,
  Example,
  NOT_ANSWER_2,
  Node,
  Part,
  Points,
  ProductHero,
  ProductPage,
  RULED,
  Step,
  WAITING,
  Who,
} from '@/components/product'
import type { Line } from '@/components/product'

// Dogma has a page on the site of Totono (D-648b-1 in github.com/atralice/dogma).

export const REPO = 'https://github.com/atralice/dogma'
export const ID = 'D-7c1f-1'

const KEEP = `  // A refund keeps the shipping cost (${ID})`
const FULL = `  // A refund gives back the full price (${ID})`
const FILE = '.decisions/7c1f0c0e-….yaml'

const answer = (value: string, said: string): Line[] => [
  'options: # no change',
  { add: 'answer:' },
  { add: `  value: ${value}` },
  { add: '  by: you' },
  { add: '  at: "2026-12-07"' },
  { add: `  said: "${said}"` },
]

function Refund() {
  return (
    <Example
      name="dogma-answer"
      question="A customer cancels an order after it ships. What does the customer get back?"
      choices={[
        {
          title: 'The price, minus shipping',
          example: '$40 order, $6 shipping: they get $34.',
          recommended: true,
        },
        { title: 'The full price', example: 'Same order: they get $40.' },
      ]}
      note="I’d go with 1. The shop already paid the carrier and can’t get that money back."
      done="Now a rule"
      link={ID}
    >
      <Node>
        <Code
          className={`${WAITING} h-full`}
          label="Before you answer"
          name={FILE}
          lines={[
            `id: ${ID}`,
            'title: What a refund gives back',
            'proposed:',
            '  value: minus-shipping',
            '  by: claude',
            '# no answer yet, so not a rule',
          ]}
        />
        <Code
          className={`${ANSWER_1} h-full`}
          label="If you answer 1"
          name={FILE}
          lines={answer('minus-shipping', '1')}
        />
        <Code
          className={`${ANSWER_2} h-full`}
          label="If you answer 2"
          name={FILE}
          lines={answer('full', '2')}
        />
      </Node>
      <Node>
        <Code
          className={`${NOT_ANSWER_2} h-full`}
          label="Before you answer, or if you answer 1"
          name="src/refund.ts"
          lines={[
            'export function refundAmount(order: Order) {',
            KEEP,
            '  return order.total - order.shipping;',
            '}',
          ]}
        />
        <Code
          className={`${ANSWER_2} h-full`}
          label="If you answer 2"
          name="src/refund.ts"
          lines={[
            { del: KEEP },
            { del: '  return order.total - order.shipping;' },
            { add: FULL },
            { add: '  return order.total;' },
          ]}
        />
      </Node>
      <AgentSays
        waiting={{
          title: 'Refunds are done. I need one answer from you.',
          text: 'I went with option 1 so I could keep working.',
        }}
        first={{
          title: 'Got it: the price, minus shipping.',
          text: 'That’s what I built, so the code stays as it is.',
        }}
        second={{
          title: 'Got it: the full price.',
          text: 'I changed the code and its test to match.',
        }}
      />
    </Example>
  )
}

const GAINS = [
  [
    'No hidden choices',
    'You see the product decisions your agent made, with the other options it had.',
  ],
  [
    'Questions you can answer fast',
    'Each one has the options, an example and the risk. Reply with a number.',
  ],
  [
    'Work that doesn’t stop',
    'The agent builds its best option and asks you when the work is done.',
  ],
  [
    'A memory for your product',
    'The next agent, or the next person, can see what you decided and in which words.',
  ],
] as const

const SCOPE = [
  [
    'Dogma asks you',
    [
      'What does a customer get back after a late cancel?',
      'How many days does a customer have to return an item?',
    ],
  ],
  ['Dogma doesn’t ask you', ['Which library sends the email?', 'What is this function called?']],
] as const

const Meta = ({ children }: { children: string }) => (
  <p className="text-dark-body font-mono text-sm"> {children}</p>
)

export default function DogmaRoute() {
  return (
    <ProductPage
      links={
        <>
          <a href="/dogma/details">How Dogma works</a>
          <a href={REPO}>Dogma on GitHub</a>
        </>
      }
    >
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-8 pb-14 sm:pb-20 lg:gap-12 lg:pt-10 lg:pb-24">
        <ProductHero
          name="Dogma"
          title={
            <>
              Know what your AI agent <span className="text-secondary">decided</span>.
            </>
          }
          text="When you ask an agent for a feature, it makes choices about how your product works. Dogma makes it write those choices down and ask you. Your answer becomes a rule."
          command="npx skills add atralice/dogma --skill decisions"
          repo={REPO}
          note="No package, no app. Just files in your repo."
        />

        <Refund />

        <div className="flex justify-center">
          <a href="/dogma/details" className={BUTTON}>
            See how it works
          </a>
        </div>
      </section>

      <DarkBand
        title="Your agent makes product decisions you never hear about."
        text="You ask for a feature. The code can’t answer every product question, so the agent picks something and moves on. Here’s the same request, with and without Dogma."
      >
        <div className="grid gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <h3 className="text-[26px] font-extrabold tracking-[-0.02em]">Without Dogma</h3>
            <ol>
              <Step {...BEFORE}>
                <Who>You</Who>
                <p className="text-xl">Add refunds for canceled orders.</p>
              </Step>
              <Step {...BEFORE}>
                <Who>Agent</Who>
                <p className="text-xl">Refunds are done.</p>
                <Meta>14 files changed</Meta>
              </Step>
              <Step {...BEFORE} dot="border-[2.5px] border-dashed border-current" last>
                <Who>The decision</Who>
                <p className="text-dark-body">
                  The agent decided that a refund gives back the full price.{' '}
                  <strong className="text-white">
                    Nobody told you, and it isn’t written down.
                  </strong>{' '}
                  The next agent can change it, and you won’t hear about that either.
                </p>
              </Step>
            </ol>
          </div>

          <div className="flex flex-col gap-7">
            <h3 className="text-[26px] font-extrabold tracking-[-0.02em]">With Dogma</h3>
            <ol>
              <Step {...AFTER}>
                <Who>You</Who>
                <p className="text-xl">Add refunds for canceled orders.</p>
              </Step>
              <Step {...AFTER}>
                <Who>Agent</Who>
                <p className="text-xl">Refunds are done. I need one answer from you.</p>
                <Meta>14 files changed · 1 decision</Meta>
              </Step>
              <Step {...AFTER} dot="bg-current ring-6 ring-accent-on-dark/22" last>
                <Who>The decision</Who>
                <p className="text-dark-body">
                  The agent picked its best option and kept working.{' '}
                  <strong className="text-white">
                    Its choice is in a file, waiting for your answer.
                  </strong>
                </p>
              </Step>
            </ol>
          </div>
        </div>
      </DarkBand>

      <div className="mx-auto max-w-6xl px-6 pt-4 pb-14 sm:pb-20 lg:pb-24 [&>section:first-child]:border-t-0">
        <Part
          id="gains"
          title="What you get"
          text={<p>You make the product decisions, and you can find them later.</p>}
        >
          <Points items={GAINS} />
        </Part>

        <Part
          id="scope"
          title="What counts as a decision"
          text={
            <p>
              Dogma asks about what your app does for its users. It leaves the technical choices to
              your developers and agents.
            </p>
          }
        >
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {SCOPE.map(([title, questions]) => (
              <div key={title}>
                <h3 className="mb-3 text-[21px] font-extrabold tracking-[-0.02em]">{title}</h3>
                <ul className={RULED}>
                  {questions.map((question) => (
                    <li key={question} className="py-4 text-pretty">
                      {question}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Part>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <a href="/dogma/details" className={BUTTON}>
            How Dogma works
          </a>
          <a href={REPO} className={BUTTON}>
            Dogma on GitHub
          </a>
        </div>
      </div>
    </ProductPage>
  )
}
