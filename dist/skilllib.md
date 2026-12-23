skilllib · by Totono

# Manage agent skills like dependencies.

One library for all your skills. Each repo gets only the ones it needs, and every agent you use can see them.

```
npm install -g skilllib && skilllib agent-skill install
```

[skilllib on GitHub](https://github.com/atralice/skillLib)

Open source (MIT). It runs on your machine: no server, no account.

Try it: answer your agent

## Your Stripe skill loads in every repo, in every session. Where should it load?

1
Only in the repos that need it
recommended

You take payments in shop and billing.

2
In every repo, on purpose

skilllib stops warning you about it.

I’d go with 1. You only use it in shop and billing, and it costs context everywhere else.

Before you answer: Your agent runs

```
$ skilllib global
⚠ stripe

1 not reviewed.
```

If you answer 1: Your agent runs

```
$ skilllib global move stripe --to shop,billing
✓ stripe now loads only in shop, billing
```

If you answer 2: Your agent runs

```
$ skilllib global keep stripe
✓ Keeping stripe global on purpose
```

Before you answer: Repos that load the skill

```
shop
billing
infra
blog
```

If you answer 1: Repos that load the skill

```
  shop
  billing
- infra
- blog
```

If you answer 2: Repos that load the skill

```
shop
billing
infra
blog
```

Agent

Before you answer: One of your global skills needs a decision.

I won’t change anything until you answer.

If you answer 1: Moved. It loads only in shop and billing.

The global copy is in your backups, so you can undo this.

If you answer 2: Kept. It still loads in every repo.

It’s marked as global on purpose, and you can change that later.

## Skills pile up, and you lose track of what loads.

They come from npx, plugins, claude.ai, your team and folders you copied. A global skill loads in every repo. Here’s one new skill, with and without skilllib.

### Without skilllib

- You: Add a Stripe skill for the shop.
- The skill: It goes into a global folder.
- In your infra repo: Your agent reads about Stripe while it fixes Terraform. That costs context, and skills fire when they shouldn’t.

### With skilllib

- You: Add a Stripe skill for the shop.
- The skill: It goes into your library, and into the shop repo.
- In your infra repo: Nothing changes. Each repo loads only the skills it needs. When you improve the skill, the shop sees a new version and can update.

## Your agents run it

One small skill teaches your agents to use skilllib. Ask in plain words. They ask you before they change anything you didn’t ask for.

- Which skills can you use here, and where does each come from? The agent runs: skilllib status --json
- Which skills do I use most? The agent runs: skilllib usage --json
- Is anything broken or out of date? Fix it. The agent runs: skilllib doctor --fix
- Add the deploy skill from github.com/acme/skills. The agent runs: skilllib install acme/skills@deploy

## Pinned, like packages

Every change to a skill makes a new version. Each repo pins the version it uses.

Pins are personal by default and stay out of git. Share one with your team, and it goes into skilllib.json.

skilllib.json

```
{
  "skills": {
    "stripe": { "version": 2, "hash": "318bf4b94df4911c" }
  }
}
```

- **skilllib sync**: Installs exactly the versions that the repo pins. Like npm ci.
- **skilllib outdated**: Lists the skills that have a newer version. Like npm outdated.
- **skilllib update**: Moves to the newest version. Like npm update.

## An app, when you want to look yourself

Run skilllib. You see where each skill comes from, how often it was used and what to fix.

What skilllib removes goes to a backup, and you can put it back.

[Read the docs on GitHub](https://github.com/atralice/skillLib#readme)
