import {
  BUTTON,
  Code,
  Command,
  DetailsHero,
  Name,
  NOTE,
  Part,
  ProductPage,
  RULED,
} from '@/components/product'
import { REPO } from '@/routes/skilllib'

// The technical page of skilllib. The facts come from the README and the source of
// github.com/atralice/skillLib. When they change, check this page.

const PLACES = [
  ['The library', '~/.skilllib/library', 'The master copy of each skill.'],
  ['The store', '~/.skilllib/store', 'Every version of every skill. Versions never change.'],
  ['The pins', '~/.skilllib/pins', 'Which version each repo uses, with a hash of its content.'],
]

const FOLDERS = [
  ['Claude Code, with or without Cursor or Grok', '.claude/skills', null],
  ['Cursor, Codex, Zed or Grok, without Claude Code', '.agents/skills', null],
  ['Claude Code plus Codex or Zed', '.agents/skills', '.claude/skills'],
] as const

const LIKE_NPM = [
  [
    'skilllib sync',
    'npm ci',
    'Installs exactly the pinned versions. It doesn’t touch your local edits.',
  ],
  ['skilllib outdated', 'npm outdated', 'Lists the skills that have a newer version.'],
  ['skilllib update', 'npm update', 'Moves to the newest version.'],
]

const ASKS = [
  ['Which skills can you use here?', 'skilllib status --json'],
  ['Which of my skills should this repo use?', 'skilllib list --json'],
  ['Which skills do I use most?', 'skilllib usage --json'],
  [
    'Add the deploy skill from github.com/acme/skills.',
    'skilllib install acme/skills@deploy --json',
  ],
]

const PROMISES = [
  'It never deletes the only copy of a skill that belongs to the repo.',
  'It asks before it links into a folder that git tracks.',
  'It doesn’t overwrite your local edits, unless you use --force. Then it backs them up first.',
  'It uses the network only to search for skills and to install them, from skills.sh and GitHub.',
]

const LIMITS = [
  'Usage counts come from Claude Code only. “Unused” is a hint, not proof.',
  'Cursor plugins are read-only: turn them off in Cursor.',
  'Grok plugins aren’t listed yet.',
  'It needs Node.js 22 or newer. It runs on macOS and Linux. Windows support is newer.',
]

const List = ({ items }: { items: string[] }) => (
  <ul className={RULED}>
    {items.map((item) => (
      <li key={item} className="py-4">
        {item}
      </li>
    ))}
  </ul>
)

export default function SkilllibDetailsRoute() {
  return (
    <ProductPage
      links={
        <>
          <a href="/skilllib">Back to skilllib</a>
          <a href={REPO}>skilllib on GitHub</a>
        </>
      }
    >
      <div className="mx-auto max-w-6xl px-6 pt-6 pb-14 sm:pb-22">
        <DetailsHero
          name="skilllib"
          href="/skilllib"
          text="skilllib treats skills like packages: a library, versions, and a pin in each repo. Then it puts one real copy where your agents look."
        />

        <Part
          id="parts"
          title="The three parts"
          text={<p>A skill loads nowhere until you add it to a repo or make it global.</p>}
        >
          <dl className={RULED}>
            {PLACES.map(([name, path, what]) => (
              <div key={name} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[180px_1fr]">
                <dt className="font-bold">{name}</dt>
                <dd className={NOTE}>
                  <Name>{path}</Name>. {what}
                </dd>
              </div>
            ))}
          </dl>
          <Code
            name="a pin"
            lines={[
              '{',
              '  "skills": {',
              '    "stripe": { "version": 2, "hash": "318bf4b94df4911c" }',
              '  }',
              '}',
            ]}
          />
        </Part>

        <Part
          id="folders"
          title="One copy, every agent"
          text={
            <>
              <p>
                Agents don’t read the same folders. Claude Code reads <Name>.claude/skills</Name>,
                and Codex and Zed read <Name>.agents/skills</Name>.
              </p>
              <p>skilllib writes one real copy and adds only the links your agents need.</p>
            </>
          }
        >
          <dl className={RULED}>
            {FOLDERS.map(([agents, copy, link]) => (
              <div key={agents} className="flex flex-col gap-1 py-4">
                <dt className="font-bold">{agents}</dt>
                <dd className={NOTE}>
                  The copy goes in <Name>{copy}</Name>
                  {link ? (
                    <>
                      , with a link in <Name>{link}</Name>.
                    </>
                  ) : (
                    '. No link needed.'
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Part>

        <Part
          id="share"
          title="Yours, or the team’s"
          text={
            <>
              <p>
                Pins are personal by default. skilllib matches them by the repo’s{' '}
                <Name>origin</Name> remote, so your clones and worktrees share them.
              </p>
              <p>
                It keeps the files out of git through <Name>.git/info/exclude</Name>. Your{' '}
                <Name>git status</Name> stays clean.
              </p>
              <p>
                To share a skill, add it with <Name>--shared</Name>. The pin goes into{' '}
                <Name>skilllib.json</Name>. Commit that file with the skill folders.
              </p>
            </>
          }
        >
          <Code
            name="terminal"
            lines={[
              'skilllib add stripe # only for you',
              'skilllib add stripe --shared # for the team',
            ]}
          />
        </Part>

        <Part
          id="versions"
          title="Versions"
          text={
            <p>
              Every change to a library skill makes a new version. Repos stay on their pin until you
              update them.
            </p>
          }
        >
          <dl className={RULED}>
            {LIKE_NPM.map(([command, npm, what]) => (
              <div key={command} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[180px_1fr]">
                <dt className="font-mono text-base font-medium">{command}</dt>
                <dd className={NOTE}>
                  {what} Like <Name>{npm}</Name>.
                </dd>
              </div>
            ))}
          </dl>
        </Part>

        <Part
          id="global"
          title="Global skills"
          text={
            <>
              <p>
                A global skill loads in every repo. For each one, you choose: move it to the repos
                that need it, keep it global on purpose, or remove it.
              </p>
              <p>
                When it moves a skill, skilllib adds it to the repos first. Only then does it stop
                loading it globally.
              </p>
            </>
          }
        >
          <Code
            name="terminal"
            lines={[
              'skilllib global move stripe --to shop,billing',
              'skilllib global keep stripe',
              'skilllib global remove stripe',
            ]}
          />
        </Part>

        <Part
          id="health"
          title="Health"
          text={
            <p>
              <Name>skilllib doctor</Name> finds duplicates, broken links, missing folders and old
              versions, in every repo and globally.
            </p>
          }
        >
          <dl className={RULED}>
            <div className="flex flex-col gap-1 py-4">
              <dt className="font-bold">Safe repairs</dt>
              <dd className={NOTE}>
                <Name>skilllib doctor --fix</Name> applies them in all your projects.
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-4">
              <dt className="font-bold">Your call</dt>
              <dd className={NOTE}>
                When copies differ, or a fix would turn off a plugin, skilllib shows the choices and
                waits.
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-4">
              <dt className="font-bold">What it costs you</dt>
              <dd className={NOTE}>
                <Name>skilllib check</Name> estimates how many tokens your skill names and
                descriptions add to every prompt.
              </dd>
            </div>
          </dl>
        </Part>

        <Part
          id="agents"
          title="Built for agents"
          text={
            <>
              <p>
                <Name>skilllib agent-skill install</Name> adds one small global skill that teaches
                your agents the CLI. The commands they use print one line of JSON with{' '}
                <Name>--json</Name>.
              </p>
              <p>
                Only one command changes your skills at a time, so two agents can’t write over each
                other. The npm package has TypeScript types for the JSON.
              </p>
            </>
          }
        >
          <ul className={RULED}>
            {ASKS.map(([ask, command]) => (
              <li key={ask} className="flex flex-col gap-0.5 py-4">
                <p className="font-bold text-balance">
                  {ask}
                  <span className="sr-only"> The agent runs: </span>
                </p>
                <p className="text-muted font-mono text-[15px] wrap-anywhere"> {command}</p>
              </li>
            ))}
          </ul>
        </Part>

        <Part
          id="promises"
          title="What it won’t do"
          text={<p>Your skills are your work, so skilllib is careful with them.</p>}
        >
          <List items={PROMISES} />
        </Part>

        <Part id="limits" title="Limits" text={<p>Know these before you start.</p>}>
          <List items={LIMITS} />
        </Part>

        <Part
          id="setup"
          title="Set it up"
          text={
            <p>
              Run the first two lines in your terminal. Then start a new agent session and ask the
              question.
            </p>
          }
        >
          <Code
            name="1 · your terminal"
            lines={[
              <Command prompt="$">npm install -g skilllib</Command>,
              <Command prompt="$">skilllib agent-skill install</Command>,
            ]}
          />
          <Code
            name="2 · your agent"
            lines={[<Command prompt=">">Which skills can you use here?</Command>]}
          />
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
