[← Back to skilllib](https://totono.xyz/skilllib)

# How skilllib works.

skilllib treats skills like packages: a library, versions, and a pin in each repo. Then it puts one real copy where your agents look.

## The three parts

A skill loads nowhere until you add it to a repo or make it global.

- **The library**: ~/.skilllib/library. The master copy of each skill.
- **The store**: ~/.skilllib/store. Every version of every skill. Versions never change.
- **The pins**: ~/.skilllib/pins. Which version each repo uses, with a hash of its content.

a pin

```
{
  "skills": {
    "stripe": { "version": 2, "hash": "318bf4b94df4911c" }
  }
}
```

## One copy, every agent

Agents don’t read the same folders. Claude Code reads .claude/skills, and Codex and Zed read .agents/skills.

skilllib writes one real copy and adds only the links your agents need.

- **Claude Code, with or without Cursor or Grok**: The copy goes in .claude/skills. No link needed.
- **Cursor, Codex, Zed or Grok, without Claude Code**: The copy goes in .agents/skills. No link needed.
- **Claude Code plus Codex or Zed**: The copy goes in .agents/skills, with a link in .claude/skills.

## Yours, or the team’s

Pins are personal by default. skilllib matches them by the repo’s origin remote, so your clones and worktrees share them.

It keeps the files out of git through .git/info/exclude. Your git status stays clean.

To share a skill, add it with --shared. The pin goes into skilllib.json. Commit that file with the skill folders.

terminal

```
skilllib add stripe # only for you
skilllib add stripe --shared # for the team
```

## Versions

Every change to a library skill makes a new version. Repos stay on their pin until you update them.

- **skilllib sync**: Installs exactly the pinned versions. It doesn’t touch your local edits. Like npm ci.
- **skilllib outdated**: Lists the skills that have a newer version. Like npm outdated.
- **skilllib update**: Moves to the newest version. Like npm update.

## Global skills

A global skill loads in every repo. For each one, you choose: move it to the repos that need it, keep it global on purpose, or remove it.

When it moves a skill, skilllib adds it to the repos first. Only then does it stop loading it globally.

terminal

```
skilllib global move stripe --to shop,billing
skilllib global keep stripe
skilllib global remove stripe
```

## Health

skilllib doctor finds duplicates, broken links, missing folders and old versions, in every repo and globally.

- **Safe repairs**: skilllib doctor --fix applies them in all your projects.
- **Your call**: When copies differ, or a fix would turn off a plugin, skilllib shows the choices and waits.
- **What it costs you**: skilllib check estimates how many tokens your skill names and descriptions add to every prompt.

## Built for agents

skilllib agent-skill install adds one small global skill that teaches your agents the CLI. The commands they use print one line of JSON with --json.

Only one command changes your skills at a time, so two agents can’t write over each other. The npm package has TypeScript types for the JSON.

- Which skills can you use here? The agent runs: skilllib status --json
- Which of my skills should this repo use? The agent runs: skilllib list --json
- Which skills do I use most? The agent runs: skilllib usage --json
- Add the deploy skill from github.com/acme/skills. The agent runs: skilllib install acme/skills@deploy --json

## What it won’t do

Your skills are your work, so skilllib is careful with them.

- It never deletes the only copy of a skill that belongs to the repo.
- It asks before it links into a folder that git tracks.
- It doesn’t overwrite your local edits, unless you use --force. Then it backs them up first.
- It uses the network only to search for skills and to install them, from skills.sh and GitHub.

## Limits

Know these before you start.

- Usage counts come from Claude Code only. “Unused” is a hint, not proof.
- Cursor plugins are read-only: turn them off in Cursor.
- Grok plugins aren’t listed yet.
- It needs Node.js 22 or newer. It runs on macOS and Linux. Windows support is newer.

## Set it up

Run the first two lines in your terminal. Then start a new agent session and ask the question.

1 · your terminal

```
npm install -g skilllib
skilllib agent-skill install
```

2 · your agent

```
Which skills can you use here?
```

[Read the docs on GitHub](https://github.com/atralice/skillLib#readme)
