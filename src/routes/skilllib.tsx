import {
  AFTER,
  ANSWER_1,
  ANSWER_2,
  AgentSays,
  BEFORE,
  BUTTON,
  CARD,
  Code,
  DarkBand,
  Example,
  NOTE,
  Node,
  Part,
  ProductHero,
  ProductPage,
  Step,
  WAITING,
  Who,
} from '@/components/product'

// Every claim, command and message here comes from the README and the source of skilllib
// (github.com/atralice/skillLib). Check them there before you change this page.

const REPO = 'https://github.com/atralice/skillLib'
const NPM = 'https://www.npmjs.com/package/skilllib'
const SKILL = 'stripe'

function GlobalSkill() {
  return (
    <Example
      name="skilllib-answer"
      question="Your Stripe skill loads in every repo, in every session. Where should it load?"
      choices={[
        {
          title: 'Only in the repos that need it',
          example: 'You take payments in shop and billing.',
          recommended: true,
        },
        { title: 'In every repo, on purpose', example: 'skilllib stops warning you about it.' },
      ]}
      note="I’d go with 1. You only use it in shop and billing, and it costs context everywhere else."
      done="Done"
      link={SKILL}
    >
      <Node>
        <Code
          className={`${WAITING} h-full`}
          label="Before you answer"
          name="Your agent runs"
          lines={['$ skilllib global', '⚠ stripe', '', '1 not reviewed.']}
        />
        <Code
          className={`${ANSWER_1} h-full`}
          label="If you answer 1"
          name="Your agent runs"
          lines={[
            '$ skilllib global move stripe --to shop,billing',
            '✓ stripe now loads only in shop, billing',
          ]}
        />
        <Code
          className={`${ANSWER_2} h-full`}
          label="If you answer 2"
          name="Your agent runs"
          lines={['$ skilllib global keep stripe', '✓ Keeping stripe global on purpose']}
        />
      </Node>
      <Node>
        <Code
          className={`${WAITING} h-full`}
          label="Before you answer"
          name="Repos that load the skill"
          lines={['shop', 'billing', 'infra', 'blog']}
        />
        <Code
          className={`${ANSWER_1} h-full`}
          label="If you answer 1"
          name="Repos that load the skill"
          lines={['shop', 'billing', { del: 'infra' }, { del: 'blog' }]}
        />
        <Code
          className={`${ANSWER_2} h-full`}
          label="If you answer 2"
          name="Repos that load the skill"
          lines={['shop', 'billing', 'infra', 'blog']}
        />
      </Node>
      <AgentSays
        waiting={{
          title: 'One of your global skills needs a decision.',
          text: 'I won’t change anything until you answer.',
        }}
        first={{
          title: 'Moved. It loads only in shop and billing.',
          text: 'The global copy is in your backups, so you can undo this.',
        }}
        second={{
          title: 'Kept. It still loads in every repo.',
          text: 'It’s marked as global on purpose, and you can change that later.',
        }}
      />
    </Example>
  )
}

const LIKE_NPM = [
  ['skilllib sync', 'npm ci', 'Installs exactly the versions that the repo pins.'],
  ['skilllib outdated', 'npm outdated', 'Lists the skills that have a newer version.'],
  ['skilllib update', 'npm update', 'Moves to the newest version.'],
]

const ASKS = [
  ['Which skills can you use here, and where does each come from?', 'skilllib status --json'],
  ['Which skills do I use most?', 'skilllib usage --json'],
  ['Is anything broken or out of date? Fix it.', 'skilllib doctor --fix'],
  ['Add the deploy skill from github.com/acme/skills.', 'skilllib install acme/skills@deploy'],
]

const Name = ({ children }: { children: string }) => (
  <code className="font-mono text-[0.9em] whitespace-nowrap">{children}</code>
)

export default function SkilllibRoute() {
  return (
    <ProductPage
      links={
        <>
          <a href={REPO}>skilllib on GitHub</a>
          <a href={NPM}>skilllib on npm</a>
        </>
      }
    >
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-8 pb-20 lg:gap-12 lg:pt-10 lg:pb-24">
        <ProductHero
          name="skilllib"
          title={
            <>
              Manage agent skills like <span className="text-secondary">dependencies</span>.
            </>
          }
          text="One library for all your skills. Each repo gets only the ones it needs, and every agent you use can see them."
          command="npm install -g skilllib && skilllib agent-skill install"
          repo={REPO}
          note="Open source (MIT). It runs on your machine: no server, no account."
        />
        <GlobalSkill />
      </section>

      <DarkBand
        title="Skills pile up, and you lose track of what loads."
        text="They come from npx, plugins, claude.ai, your team and folders you copied. A global skill loads in every repo. Here’s one new skill, with and without skilllib."
      >
        <div className="grid gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <h3 className="text-[26px] font-extrabold tracking-[-0.02em]">Without skilllib</h3>
            <ol>
              <Step {...BEFORE}>
                <Who>You</Who>
                <p className="text-xl">Add a Stripe skill for the shop.</p>
              </Step>
              <Step {...BEFORE}>
                <Who>The skill</Who>
                <p className="text-xl">It goes into a global folder.</p>
              </Step>
              <Step {...BEFORE} dot="border-[2.5px] border-dashed border-current" last>
                <Who>In your infra repo</Who>
                <p className="text-dark-body">
                  Your agent reads about Stripe while it fixes Terraform.{' '}
                  <strong className="text-white">
                    That costs context, and skills fire when they shouldn’t.
                  </strong>
                </p>
              </Step>
            </ol>
          </div>
          <div className="flex flex-col gap-7">
            <h3 className="text-[26px] font-extrabold tracking-[-0.02em]">With skilllib</h3>
            <ol>
              <Step {...AFTER}>
                <Who>You</Who>
                <p className="text-xl">Add a Stripe skill for the shop.</p>
              </Step>
              <Step {...AFTER}>
                <Who>The skill</Who>
                <p className="text-xl">It goes into your library, and into the shop repo.</p>
              </Step>
              <Step {...AFTER} dot="bg-current ring-6 ring-accent-on-dark/22" last>
                <Who>In your infra repo</Who>
                <p className="text-dark-body">
                  Nothing changes.{' '}
                  <strong className="text-white">Each repo loads only the skills it needs.</strong>{' '}
                  When you improve the skill, the shop sees a new version and can update.
                </p>
              </Step>
            </ol>
          </div>
        </div>
      </DarkBand>

      <div className="mx-auto max-w-6xl px-6 pt-4 pb-20 lg:pb-24 [&>section:first-child]:border-t-0">
        <Part
          id="agents"
          title="Your agents run it"
          text={
            <p>
              One small skill teaches your agents to use skilllib. Ask in plain words. They ask you
              before they change anything you didn’t ask for.
            </p>
          }
        >
          <ul className={`${CARD} divide-line-soft divide-y px-6 py-2 sm:px-7`}>
            {ASKS.map(([ask, command]) => (
              <li key={ask} className="flex flex-col gap-0.5 py-4">
                <p className="font-bold">
                  {ask}
                  <span className="sr-only"> The agent runs: </span>
                </p>
                <p className="text-muted font-mono text-[15px] wrap-anywhere"> {command}</p>
              </li>
            ))}
          </ul>
        </Part>

        <Part
          id="versions"
          title="Pinned, like packages"
          text={
            <>
              <p>
                Every change to a skill makes a new version. Each repo pins the version it uses.
              </p>
              <p>
                Pins are personal by default and stay out of git. Share one with your team, and it
                goes into <Name>skilllib.json</Name>.
              </p>
            </>
          }
        >
          <Code
            name="skilllib.json"
            lines={[
              '{',
              '  "skills": {',
              '    "stripe": { "version": 2, "hash": "318bf4b94df4911c" }',
              '  }',
              '}',
            ]}
          />
          <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-3">
            {LIKE_NPM.map(([command, npm, what]) => (
              <div key={command}>
                <dt className="font-mono text-base font-medium">{command}</dt>
                <dd className={`${NOTE} mt-1`}>
                  {what} Like <Name>{npm}</Name>.
                </dd>
              </div>
            ))}
          </dl>
        </Part>

        <Part
          id="app"
          title="An app, when you want to look yourself"
          text={
            <>
              <p>
                Run <Name>skilllib</Name>. You see where each skill comes from, how often it was
                used and what to fix.
              </p>
              <p>What skilllib removes goes to a backup, and you can put it back.</p>
            </>
          }
        >
          <div className="rounded-panel overflow-x-auto" tabIndex={0}>
            <img
              src="/skilllib-app.svg"
              width="1031"
              height="636"
              loading="lazy"
              alt="The skilllib terminal app: your repos on the left, the skills of one repo with their issues on the right, and the fixes for one skill below"
              className="h-auto w-full min-w-[640px]"
            />
          </div>
        </Part>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <a href={`${REPO}#readme`} className={BUTTON}>
            Read the docs on GitHub
          </a>
        </div>
      </div>
    </ProductPage>
  )
}
