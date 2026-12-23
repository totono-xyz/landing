[← Back to Dogma](https://totono.xyz/dogma)

# How Dogma works.

Dogma teaches your agent three habits: write product decisions down, link them to the code, and ask you before they become rules.

## The skill

Dogma is one Markdown file, SKILL.md. Your agent reads it before it changes what your app does. There’s no server and nothing to run.

These are the four rules that matter most.

[Read the whole skill](https://github.com/atralice/dogma/blob/main/skills/decisions/SKILL.md)

- Only a person decides. The agent recommends an option. It never answers for you.
- Only product decisions count. What the app does for its users, not which library it uses.
- Finish first, then ask. An open question never blocks the work.
- Answers are never edited. Changed your mind? Make a new decision.

## The file

Each decision is one YAML file in .decisions/. It lives in your repo, next to the code it describes.

- **id**: The short name you’ll see in the code and the tests.
- **scope**: The part of your product it’s about. It tells the agent which files to read.
- **proposed**: What the agent recommends, and why. This is what it builds.
- **verify**: How you’ll know it was the right answer.
- **options**: Every option, with the upside, the risk, an example and how hard it is to undo.
- **answer**: What you decided, in your own words. Until this is here, it’s a suggestion and not a rule.

.decisions/7c1f0c0e-3f0a-4a57-9b0e-2f6f1f0c9a11.yaml

```
uid: 7c1f0c0e-3f0a-4a57-9b0e-2f6f1f0c9a11
id: D-7c1f-1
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
  said: "minus shipping, yes"
```

## How it links to the code

Every decision has a short id. The agent puts it in a comment where the code follows the decision, and in the name of the test that proves it.

Want to see everything a decision touches? Search for its id.

src/refund.ts

```
export function refundAmount(order: Order) {
  // A refund keeps the shipping cost (D-7c1f-1)
  return order.total - order.shipping;
}
```

src/refund.test.ts

```
test("a refund keeps the shipping cost (D-7c1f-1)", () => {
  expect(refundAmount({ total: 40, shipping: 6 })).toBe(34);
});
```

terminal

```
$ grep -rl "D-7c1f-1" .
./.decisions/7c1f0c0e-3f0a-4a57-9b0e-2f6f1f0c9a11.yaml
./src/refund.ts
./src/refund.test.ts
```

## The agent keeps working

It doesn’t stop halfway to ask you something. It goes with its best option, finishes the work, and asks at the end.

The message has everything you need to decide. Reply with a number and you’re done.

- It hits a product question: Nothing in the code or in past decisions answers it.
- It writes the question down: One file, with the options and its recommendation.
- It builds what it recommends: The code and a test get the decision’s id.
- It asks you at the end: One question at a time, once the work is done.
- Your answer becomes the rule: Picked something else? The agent changes the code and the test. Every question gets an answer before the merge.

What you get

```
Decision 1 · What a refund gives back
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
get that money back.
```

## When you change your mind

The old answer stays as it was. You make a new decision that replaces it, and once you answer it, the old file moves to .decisions/replaced/.

Agents follow the new rule. The old one is there if you ever wonder why.

Same thing when a rule grows. Say you start refunding the tax too: the new decision has the whole rule, so your agent never has to piece it together from two files.

.decisions/a41c52d7-6b1e-4f0a-8c3d-5e9b7a2f1d60.yaml

```
uid: a41c52d7-6b1e-4f0a-8c3d-5e9b7a2f1d60
id: D-a41c-1
title: What a refund gives back
scope: refunds
supersedes: 7c1f0c0e-3f0a-4a57-9b0e-2f6f1f0c9a11
```

.decisions/replaced/7c1f0c0e-3f0a-4a57-9b0e-2f6f1f0c9a11.yaml

```
replaced_by: a41c52d7-6b1e-4f0a-8c3d-5e9b7a2f1d60 # D-a41c-1
uid: 7c1f0c0e-3f0a-4a57-9b0e-2f6f1f0c9a11
id: D-7c1f-1
```

## When you have hundreds

Your agent doesn’t read them all. It looks at the list, then opens the ones in its scope and the few that apply everywhere.

Working on refunds? It skips the files about sign-in.

What your agent sees first

```
all | D-3be0-1 | What language the app uses | english
refunds | D-7c1f-1 | What a refund gives back | minus-shipping
refunds | D-9a3e-2 | How long a return can take | 30-days
sign-in | D-c20f-1 | How a customer signs in | email-link
```

## When a request breaks a rule

You ask for something that goes against an old answer. The agent has to tell you.

- It makes a new decision: The new one replaces the old one. The agent builds it and asks you to confirm.
- It doesn’t bend the test: If a test with a decision id fails, the agent reads that decision first. It must not change the test only to make it pass.

## When many branches make decisions

Each branch gets its own prefix, taken from a random id. So two branches almost never use the same id.

If they do, one command finds it after the merge.

ids from two branches

```
D-7c1f-1
D-7c1f-2
D-a41c-1 # another branch
```

## Limits

Know these before you start.

- It’s instructions, not enforcement. An agent can miss a decision, so still review its work.
- Nothing blocks a merge by itself. The skill tells the agent to wait for your answers.
- Your agent has no skills? Give it SKILL.md and ask it to follow “Set up a repo”.

## Set it up

Run the first line in your terminal. Give the second one to your agent: it creates .decisions/, adds a few lines to AGENTS.md, and tells searches to skip replaced decisions.

It won’t make up decisions from the code you already have. It starts with the next one.

1 · your terminal

```
npx skills add atralice/dogma --skill decisions
```

2 · your agent

```
Set up decisions in this repo.
```
