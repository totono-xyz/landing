import {
  BUTTON,
  CARD,
  DarkBand,
  Name,
  Part,
  Points,
  ProductHero,
  ProductPage,
  RULED,
  Who,
} from '@/components/product'

// Every claim, command and message here comes from the README and the source of skilllib
// (github.com/atralice/skillLib). Check them there before you change this page.

export const REPO = 'https://github.com/atralice/skillLib'
const NPM = 'https://www.npmjs.com/package/skilllib'

const REPOS = ['shop', 'billing', 'infra', 'blog']

/** An example, not live data: each skill, its version, and the repos that use it. */
const SKILLS: [name: string, version: number, repos: string[]][] = [
  ['stripe', 2, ['shop', 'billing']],
  ['deploy', 3, ['shop', 'billing', 'infra']],
  ['terraform', 1, ['infra']],
  ['react-patterns', 1, ['shop', 'blog']],
  ['writing', 2, ['blog']],
]

const used = SKILLS.reduce((sum, [, , repos]) => sum + repos.length, 0)
const all = SKILLS.length * REPOS.length

// Pages ship no JavaScript: a radio input selects the state, and CSS shows it.
const WITH = 'group-has-[#all-global:checked]:hidden'
const WITHOUT = 'hidden group-has-[#all-global:checked]:block'
const ROW =
  'grid grid-cols-4 items-center gap-x-1.5 gap-y-2 sm:grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,1fr))] sm:gap-x-2.5'
const TILE =
  'grid h-11 place-items-center rounded-[10px] text-[13px] font-semibold transition-colors duration-300 sm:h-12 sm:text-base'

function Mode({ id, checked, children }: { id: string; checked?: boolean; children: string }) {
  return (
    <label className="has-checked:bg-primary has-checked:text-on-primary has-focus-visible:outline-accent relative flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-[10px] px-4 text-base font-semibold whitespace-nowrap transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-3">
      <input
        type="radio"
        name="skilllib-loads"
        id={id}
        defaultChecked={checked}
        className="sr-only"
      />
      {children}
    </label>
  )
}

/** Which skills load in which repo, with skilllib and with global skills. */
function Loads() {
  return (
    <div className={`${CARD} group p-5 sm:p-8`}>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div>
          <p className="text-muted">Example</p>{' '}
          <h2
            id="loads"
            className="text-2xl leading-[1.12] font-extrabold tracking-[-0.025em] sm:text-[27px] lg:text-[32px]"
          >
            What loads in each repo
          </h2>
        </div>
        <div
          role="radiogroup"
          aria-labelledby="loads"
          className="border-line rounded-control flex w-full border-2 p-1 sm:w-auto"
        >
          <Mode id="with-skilllib" checked>
            With skilllib
          </Mode>{' '}
          <Mode id="all-global">All global</Mode>
        </div>
      </div>

      <div
        aria-hidden="true"
        className={`${ROW} text-muted mt-7 text-center font-mono text-[13px] sm:text-base`}
      >
        <span className="hidden text-left sm:block">skill</span>
        {REPOS.map((repo) => (
          <span key={repo}>{repo}</span>
        ))}
      </div>

      <ul className="mt-3 flex flex-col gap-4 sm:gap-2.5">
        {SKILLS.map(([name, version, repos]) => (
          <li key={name} className={ROW}>
            <span className="col-span-4 font-mono font-medium sm:col-span-1">{name}</span>
            <span className="sr-only">{`: used in ${repos.join(', ')}`}</span>
            {REPOS.map((repo) =>
              repos.includes(repo) ? (
                <span key={repo} aria-hidden="true" className={`${TILE} bg-fill text-white`}>
                  <span className={WITH}>v{version}</span>
                  <span className={WITHOUT}>used</span>
                </span>
              ) : (
                <span
                  key={repo}
                  aria-hidden="true"
                  className={`${TILE} bg-background group-has-[#all-global:checked]:bg-attention/15 group-has-[#all-global:checked]:text-attention`}
                >
                  <span className={WITHOUT}>not used</span>
                </span>
              ),
            )}
          </li>
        ))}
      </ul>

      <div className="border-line mt-6 border-t pt-5 text-xl font-bold" aria-live="polite">
        <p className={WITH}>
          <span className="sr-only">With skilllib: </span>
          Skills load {used} times, always where they’re used.
        </p>
        <p className={WITHOUT}>
          <span className="sr-only">If all skills are global: </span>
          Skills load {all} times, and {all - used} times they aren’t used.
        </p>
      </div>
    </div>
  )
}

const GAINS = [
  [
    'One library',
    'Each skill has one master copy. Improve it once, and every project that uses it can update.',
  ],
  [
    'The right skills in each project',
    'Your payments skill loads in the shop. It stays out of the blog.',
  ],
  [
    'The same skills for every agent',
    'Claude Code, Cursor, Codex, Zed and Grok look in different folders. skilllib puts each skill where the agents you use can find it.',
  ],
  [
    'A list of what to fix',
    'See the skills that are duplicated, out of date or broken, each with its fix.',
  ],
  ['A way back', 'What skilllib removes goes to a backup, and you can restore it.'],
] as const

const ASKS = [
  'Which skills can you use here, and where does each come from?',
  'Which of my skills should this project use?',
  'Is anything broken or out of date? Fix it.',
]

export default function SkilllibRoute() {
  return (
    <ProductPage
      links={
        <>
          <a href="/skilllib/details">How skilllib works</a>
          <a href={REPO}>skilllib on GitHub</a>
          <a href={NPM}>skilllib on npm</a>
        </>
      }
    >
      <section className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-8 pb-14 sm:pb-20 lg:gap-12 lg:pt-10 lg:pb-24">
        <ProductHero
          name="skilllib"
          title={
            <>
              Give each project only the <span className="text-secondary">skills</span> it needs.
            </>
          }
          text="A skill is a folder of instructions that teaches an AI agent to do a task your way. skilllib keeps all your skills in one library and puts the right ones in each project."
          command="npm install -g skilllib && skilllib agent-skill install"
          repo={REPO}
          note="Open source (MIT). It runs on your machine: no server, no account."
        />
        <Loads />

        <div className="flex justify-center">
          <a href="/skilllib/details" className={BUTTON}>
            See how it works
          </a>
        </div>
      </section>

      <DarkBand
        title="Skills pile up, and you lose track of what loads."
        text="They come from plugins, downloads, your team and folders you copied. Many load in every project, even where they make no sense. Here’s one new skill, with and without skilllib."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-panel border-dark-line-strong flex flex-col gap-3 border-2 px-6 pt-7 pb-3 sm:px-8">
            <h3 className="text-[26px] font-extrabold tracking-[-0.02em]">Without skilllib</h3>
            <ol className="divide-dark-line-strong divide-y">
              <li className="py-5">
                <Who>You</Who>
                <p className="text-xl">Add a Stripe skill for the shop.</p>
              </li>
              <li className="py-5">
                <Who>The skill</Who>
                <p className="text-xl">It goes into a global folder.</p>
              </li>
              <li className="py-5">
                <Who>In your infra repo</Who>
                <p className="text-dark-body">
                  Your agent reads about Stripe while it fixes Terraform.{' '}
                  <strong className="text-white">
                    That costs context, and skills fire when they shouldn’t.
                  </strong>
                </p>
              </li>
            </ol>
          </div>
          <div className="border-fill rounded-panel bg-fill flex flex-col gap-3 border-2 px-6 pt-7 pb-3 sm:px-8">
            <h3 className="text-[26px] font-extrabold tracking-[-0.02em]">With skilllib</h3>
            <ol className="divide-y divide-white/30">
              <li className="py-5">
                <Who className="text-white">You</Who>
                <p className="text-xl">Add a Stripe skill for the shop.</p>
              </li>
              <li className="py-5">
                <Who className="text-white">The skill</Who>
                <p className="text-xl">It goes into your library, and into the shop repo.</p>
              </li>
              <li className="py-5">
                <Who className="text-white">In your infra repo</Who>
                <p className="text-white">
                  Nothing changes.{' '}
                  <strong className="text-white">Each repo loads only the skills it needs.</strong>{' '}
                  When you improve the skill, the shop sees a new version and can update.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </DarkBand>

      <div className="mx-auto max-w-6xl px-6 pt-4 pb-14 sm:pb-20 lg:pb-24 [&>section:first-child]:border-t-0">
        <Part
          id="gains"
          title="What you get"
          text={<p>Your skills stay in order, however many you have.</p>}
        >
          <Points items={GAINS} />
        </Part>

        <Part
          id="agents"
          title="Your agents run it"
          text={
            <p>
              You don’t have to learn the commands. Ask your agent in plain words. It asks you
              before it changes anything you didn’t ask for.
            </p>
          }
        >
          <ul className={RULED}>
            {ASKS.map((ask) => (
              <li key={ask} className="py-4 text-xl font-bold text-balance">
                “{ask}”
              </li>
            ))}
          </ul>
        </Part>

        <Part
          id="app"
          title="An app, when you want to look yourself"
          text={
            <p>
              Run <Name>skilllib</Name>. You see where each skill comes from, how often Claude Code
              used it and what to fix.
            </p>
          }
        >
          <a
            href="/skilllib-app.svg"
            className="rounded-panel max-sm:rounded-control block overflow-hidden"
          >
            <img
              src="/skilllib-app.svg"
              width="1031"
              height="636"
              loading="lazy"
              alt="The skilllib terminal app: your repos on the left, the skills of one repo with their issues on the right, and the fixes for one skill below"
              className="h-auto w-full"
            />
            <span className="sr-only">Open the picture of the app</span>
          </a>
        </Part>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <a href="/skilllib/details" className={BUTTON}>
            How skilllib works
          </a>
          <a href={`${REPO}#readme`} className={BUTTON}>
            Read the docs on GitHub
          </a>
        </div>
      </div>
    </ProductPage>
  )
}
