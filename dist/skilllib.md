skilllib · by Totono

# Give each project only the skills it needs.

A skill is a folder of instructions that teaches an AI agent to do a task your way. skilllib keeps all your skills in one library and puts the right ones in each project.

```
npm install -g skilllib && skilllib agent-skill install
```

[skilllib on GitHub](https://github.com/atralice/skillLib)

Open source (MIT). It runs on your machine: no server, no account.

Example

## What loads in each repo

With skilllib All global

- stripe: used in shop, billing
- deploy: used in shop, billing, infra
- terraform: used in infra
- react-patterns: used in shop, blog
- writing: used in blog

With skilllib: Skills load 9 times, always where they’re used.

If all skills are global: Skills load 20 times, and 11 times they aren’t used.

[See how it works](https://totono.xyz/skilllib/details)

## Skills pile up, and you lose track of what loads.

They come from plugins, downloads, your team and folders you copied. Many load in every project, even where they make no sense. Here’s one new skill, with and without skilllib.

### Without skilllib

- You: Add a Stripe skill for the shop.
- The skill: It goes into a global folder.
- In your infra repo: Your agent reads about Stripe while it fixes Terraform. That costs context, and skills fire when they shouldn’t.

### With skilllib

- You: Add a Stripe skill for the shop.
- The skill: It goes into your library, and into the shop repo.
- In your infra repo: Nothing changes. Each repo loads only the skills it needs. When you improve the skill, the shop sees a new version and can update.

## What you get

Your skills stay in order, however many you have.

- One library: Each skill has one master copy. Improve it once, and every project that uses it can update.
- The right skills in each project: Your payments skill loads in the shop. It stays out of the blog.
- The same skills for every agent: Claude Code, Cursor, Codex, Zed and Grok look in different folders. skilllib puts each skill where the agents you use can find it.
- A list of what to fix: See the skills that are duplicated, out of date or broken, each with its fix.
- A way back: What skilllib removes goes to a backup, and you can restore it.

## Your agents run it

You don’t have to learn the commands. Ask your agent in plain words. It asks you before it changes anything you didn’t ask for.

- “Which skills can you use here, and where does each come from?”
- “Which of my skills should this project use?”
- “Is anything broken or out of date? Fix it.”

## An app, when you want to look yourself

Run skilllib. You see where each skill comes from, how often Claude Code used it and what to fix.

[Open the picture of the app](https://totono.xyz/skilllib-app.svg)

[How skilllib works](https://totono.xyz/skilllib/details)[Read the docs on GitHub](https://github.com/atralice/skillLib#readme)
