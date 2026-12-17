import { Page } from '@/components/page'

export default function AboutPage() {
  return (
    <Page label="About" title="A nearshore agentic software factory, run on the AI tools we build.">
      <p>
        One engineer and a fleet of agents, working on your codebase. We connect to your stack and
        start shipping in days. The agents run on tools we build for engineers who work with AI.
      </p>

      <h2>Why it works</h2>
      <p>
        Human attention is the scarce asset now. We point it at the product decisions that matter,
        and leave everything else to agents.
      </p>

      <h2>The tools</h2>
      <p>
        Antonio Tralice builds tools that help engineers work with AI agents. The factory uses them
        every day.
      </p>
      <ul>
        <li>
          <a href="https://github.com/atralice/skillLib">skilllib</a> (open source): manage agent
          skills like dependencies. One library, per-repo installs, and every agent sees them.
        </li>
        <li>
          <a href="/dogma">Dogma</a>: a pattern and one skill to build an app from recorded product
          decisions. Agents propose, a person answers, and the code names the decision it follows.
        </li>
      </ul>
      <p>They work with Claude Code, Codex, Cursor, Grok and other agents.</p>

      <h2>Nearshore</h2>
      <p>
        Engineers in Argentina, on US Eastern Time. You contract with a US company (TOTONO LLC,
        Delaware). We handle contract, pricing and coordination. One invoice, one point of contact.
      </p>

      <h2>Who's behind it</h2>
      <p>
        Antonio Tralice: software engineer and Y Combinator alum (S20), with more than a decade of
        experience building software.
      </p>

      <p>
        Want your own software factory? <a href="/contact">Get in touch</a>.
      </p>
    </Page>
  )
}
