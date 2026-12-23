import {
  CARD,
  Code,
  Command,
  DetailsHero,
  Name,
  NOTE,
  Part,
  Points,
  ProductPage,
  Step,
} from '@/components/product'
import { ID, REPO } from '@/routes/dogma'

// The technical page of Dogma. The facts come from skills/decisions/SKILL.md in
// github.com/atralice/dogma. When that file changes, check this page.

const UID = '7c1f0c0e-3f0a-4a57-9b0e-2f6f1f0c9a11'
const NEW_UID = 'a41c52d7-6b1e-4f0a-8c3d-5e9b7a2f1d60'

const DECISION = `uid: ${UID}
id: ${ID}
title: What a refund gives back
scope: refunds
question: A customer cancels an order after it ships.
  What does the customer get back?
proposed:
  value: minus-shipping
  by: claude
  at: "2026-12-07"
  why: The shop pays the carrier and cannot get that money back.
verify: The shop loses no money on a return in the next month.
options:
  full:
    is: The full price.
    gain: The rule is simple for the customer.
    risk: The shop loses the shipping cost on each return.
    example: A customer returns a 40 dollar order that cost
      6 dollars to ship. The shop gives back 40 dollars.
    reverse: easy
  minus-shipping:
    is: The price without the shipping cost.
    gain: A return costs the shop nothing.
    risk: A customer can find the rule unfair.
    example: The same customer gets back 34 dollars.
    reverse: easy
answer: # only after a person answers
  value: minus-shipping
  by: toni
  at: "2026-12-07"
  said: "minus shipping, yes"`

const MESSAGE = `Decision 1 · What a refund gives back
A customer cancels an order after it ships.
What does the customer get back?

1. minus-shipping (recommended): The price without the shipping cost.
   Example: a 40 dollar order that cost 6 dollars to ship
   gives back 34 dollars.
   Risk: a customer can find the rule unfair. Easy to change later.
2. full: The full price.
   Example: the same order gives back 40 dollars.
   Risk: the shop loses the shipping cost on each return.
   Easy to change later.

I recommend option 1: the shop pays the carrier and cannot
get that money back.`

const RULES = [
  ['Only a person decides.', 'The agent recommends an option. It never answers for you.'],
  ['Only product decisions count.', 'What the app does for its users, not which library it uses.'],
  ['Finish first, then ask.', 'An open question never blocks the work.'],
  ['Answers are never edited.', 'Changed your mind? Make a new decision.'],
] as const

const CONFLICT = [
  [
    'It makes a new decision',
    'The new one replaces the old one. The agent builds it and asks you to confirm.',
  ],
  [
    'It doesn’t bend the test',
    'If a test with a decision id fails, the agent reads that decision first. It must not change the test only to make it pass.',
  ],
] as const

const LIMITS = [
  [
    'It’s instructions, not enforcement.',
    'An agent can miss a decision, so still review its work.',
  ],
  ['Nothing blocks a merge by itself.', 'The skill tells the agent to wait for your answers.'],
  ['Your agent has no skills?', 'Give it SKILL.md and ask it to follow “Set up a repo”.'],
] as const

const FIELDS = [
  ['id', 'The short name you’ll see in the code and the tests.'],
  ['scope', 'The part of your product it’s about. It tells the agent which files to read.'],
  ['proposed', 'What the agent recommends, and why. This is what it builds.'],
  ['verify', 'How you’ll know it was the right answer.'],
  ['options', 'Every option, with the upside, the risk, an example and how hard it is to undo.'],
  [
    'answer',
    'What you decided, in your own words. Until this is here, it’s a suggestion and not a rule.',
  ],
]

const STEPS = [
  ['It hits a product question', 'Nothing in the code or in past decisions answers it.'],
  ['It writes the question down', 'One file, with the options and its recommendation.'],
  ['It builds what it recommends', 'The code and a test get the decision’s id.'],
  ['It asks you at the end', 'One question at a time, once the work is done.'],
  [
    'Your answer becomes the rule',
    'Picked something else? The agent changes the code and the test. Every question gets an answer before the merge.',
  ],
]
const ASKS = 3

const LIST = [
  'all | D-3be0-1 | What language the app uses | english',
  `refunds | ${ID} | What a refund gives back | minus-shipping`,
  'refunds | D-9a3e-2 | How long a return can take | 30-days',
  'sign-in | D-c20f-1 | How a customer signs in | email-link',
]

const LINK = 'text-secondary font-semibold underline'

export default function DogmaDetailsRoute() {
  return (
    <ProductPage
      links={
        <>
          <a href="/dogma">Back to Dogma</a>
          <a href={REPO}>Dogma on GitHub</a>
        </>
      }
    >
      <div className="mx-auto max-w-6xl px-6 pt-6 pb-14 sm:pb-22">
        <DetailsHero
          name="Dogma"
          href="/dogma"
          text="Dogma teaches your agent three habits: write product decisions down, link them to the code, and ask you before they become rules."
        />

        <Part
          id="skill"
          title="The skill"
          text={
            <>
              <p>
                Dogma is one Markdown file, <Name>SKILL.md</Name>. Your agent reads it before it
                changes what your app does. There’s no server and nothing to run.
              </p>
              <p>These are the four rules that matter most.</p>
              <p>
                <a href={`${REPO}/blob/main/skills/decisions/SKILL.md`} className={LINK}>
                  Read the whole skill
                </a>
              </p>
            </>
          }
        >
          <Points items={RULES} />
        </Part>

        <Part
          id="file"
          title="The file"
          text={
            <>
              <p>
                Each decision is one YAML file in <Name>.decisions/</Name>. It lives in your repo,
                next to the code it describes.
              </p>
              <dl className="mt-2 flex flex-col gap-3.5">
                {FIELDS.map(([field, body]) => (
                  <div key={field}>
                    <dt className="text-secondary font-mono text-[15px] font-medium">{field}</dt>
                    <dd className="mt-0.5 text-base leading-[1.45]">{body}</dd>
                  </div>
                ))}
              </dl>
            </>
          }
        >
          <Code name={`.decisions/${UID}.yaml`} lines={DECISION.split('\n')} />
        </Part>

        <Part
          id="links"
          title="How it links to the code"
          text={
            <>
              <p>
                Every decision has a short id. The agent puts it in a comment where the code follows
                the decision, and in the name of the test that proves it.
              </p>
              <p>Want to see everything a decision touches? Search for its id.</p>
            </>
          }
        >
          <Code
            name="src/refund.ts"
            lines={[
              'export function refundAmount(order: Order) {',
              `  // A refund keeps the shipping cost (${ID})`,
              '  return order.total - order.shipping;',
              '}',
            ]}
          />
          <Code
            name="src/refund.test.ts"
            lines={[
              `test("a refund keeps the shipping cost (${ID})", () => {`,
              '  expect(refundAmount({ total: 40, shipping: 6 })).toBe(34);',
              '});',
            ]}
          />
          <Code
            name="terminal"
            lines={[
              `$ grep -rl "${ID}" .`,
              `./.decisions/${UID}.yaml`,
              './src/refund.ts',
              './src/refund.test.ts',
            ]}
          />
        </Part>

        <Part
          id="work"
          title="The agent keeps working"
          text={
            <>
              <p>
                It doesn’t stop halfway to ask you something. It goes with its best option, finishes
                the work, and asks at the end.
              </p>
              <p>
                The message has everything you need to decide. Reply with a number and you’re done.
              </p>
            </>
          }
        >
          <ol className={`${CARD} p-5 sm:p-7`}>
            {STEPS.map(([step, body], i) => (
              <Step
                key={step}
                tone={i === ASKS ? 'text-primary' : 'text-accent'}
                dashed={i === ASKS}
                last={i === STEPS.length - 1}
              >
                <p className="text-primary font-bold">
                  {step}
                  <span className="sr-only">: </span>
                </p>
                <p className={NOTE}>{body}</p>
              </Step>
            ))}
          </ol>
          <Code name="What you get" lines={MESSAGE.split('\n')} />
        </Part>

        <Part
          id="change"
          title="When you change your mind"
          text={
            <>
              <p>
                The old answer stays as it was. You make a new decision that replaces it, and once
                you answer it, the old file moves to <Name>.decisions/replaced/</Name>.
              </p>
              <p>Agents follow the new rule. The old one is there if you ever wonder why.</p>
              <p>
                Same thing when a rule grows. Say you start refunding the tax too: the new decision
                has the whole rule, so your agent never has to piece it together from two files.
              </p>
            </>
          }
        >
          <Code
            name={`.decisions/${NEW_UID}.yaml`}
            lines={[
              `uid: ${NEW_UID}`,
              'id: D-a41c-1',
              'title: What a refund gives back',
              'scope: refunds',
              `supersedes: ${UID}`,
            ]}
          />
          <Code
            name={`.decisions/replaced/${UID}.yaml`}
            lines={[`replaced_by: ${NEW_UID} # D-a41c-1`, `uid: ${UID}`, `id: ${ID}`]}
          />
        </Part>

        <Part
          id="scope"
          title="When you have hundreds"
          text={
            <>
              <p>
                Your agent doesn’t read them all. It looks at the list, then opens the ones in its
                scope and the few that apply everywhere.
              </p>
              <p>Working on refunds? It skips the files about sign-in.</p>
            </>
          }
        >
          <Code name="What your agent sees first" lines={LIST} />
        </Part>

        <Part
          id="conflict"
          title="When a request breaks a rule"
          text={
            <p>You ask for something that goes against an old answer. The agent has to tell you.</p>
          }
        >
          <Points items={CONFLICT} />
        </Part>

        <Part
          id="branches"
          title="When many branches make decisions"
          text={
            <>
              <p>
                Each branch gets its own prefix, taken from a random id. So two branches almost
                never use the same id.
              </p>
              <p>If they do, one command finds it after the merge.</p>
            </>
          }
        >
          <Code
            name="ids from two branches"
            lines={['D-7c1f-1', 'D-7c1f-2', 'D-a41c-1 # another branch']}
          />
        </Part>

        <Part id="limits" title="Limits" text={<p>Know these before you start.</p>}>
          <Points items={LIMITS} />
        </Part>

        <Part
          id="setup"
          title="Set it up"
          text={
            <>
              <p>
                Run the first line in your terminal. Give the second one to your agent: it creates{' '}
                <Name>.decisions/</Name>, adds a few lines to <Name>AGENTS.md</Name>, and tells
                searches to skip replaced decisions.
              </p>
              <p>
                It won’t make up decisions from the code you already have. It starts with the next
                one.
              </p>
            </>
          }
        >
          <Code
            name="1 · your terminal"
            lines={[<Command prompt="$">npx skills add atralice/dogma --skill decisions</Command>]}
          />
          <Code
            name="2 · your agent"
            lines={[<Command prompt=">">Set up decisions in this repo.</Command>]}
          />
        </Part>
      </div>
    </ProductPage>
  )
}
