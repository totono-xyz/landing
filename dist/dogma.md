Dogma · by Totono

# Build an app from decisions.

A skill for coding agents. Your agent writes down the product decisions it makes, then asks you about them. Your answer becomes a rule.

```
npx skills add atralice/dogma --skill decisions
```

[Dogma on GitHub](https://github.com/atralice/dogma)

No package, no app. Just files in your repo.

Try it: answer your agent

## A customer cancels an order after it ships. What does the customer get back?

1
The price, minus shipping
recommended

$40 order, $6 shipping: they get $34.

2
The full price

Same order: they get $40.

I’d go with 1. The shop already paid the carrier and can’t get that money back.

Before you answer: .decisions/7c1f0c0e-….yaml

```
id: D-7c1f-1
title: What a refund gives back
proposed:
  value: minus-shipping
  by: claude
# no answer yet, so not a rule
```

If you answer 1: .decisions/7c1f0c0e-….yaml

```
  options: # no change
+ answer:
+   value: minus-shipping
+   by: you
+   at: "2026-12-07"
+   said: "1"
```

If you answer 2: .decisions/7c1f0c0e-….yaml

```
  options: # no change
+ answer:
+   value: full
+   by: you
+   at: "2026-12-07"
+   said: "2"
```

Before you answer, or if you answer 1: src/refund.ts

```
export function refundAmount(order: Order) {
  // A refund keeps the shipping cost (D-7c1f-1)
  return order.total - order.shipping;
}
```

If you answer 2: src/refund.ts

```
-   // A refund keeps the shipping cost (D-7c1f-1)
-   return order.total - order.shipping;
+   // A refund gives back the full price (D-7c1f-1)
+   return order.total;
```

Agent

Before you answer: Refunds are done. I need one answer from you.

I went with option 1 so I could keep working.

If you answer 1: Got it: the price, minus shipping.

That’s what I built, so the code stays as it is.

If you answer 2: Got it: the full price.

I changed the code and its test to match.

[See how it works](https://totono.xyz/dogma/details)

## Your agent makes product decisions you never hear about.

You ask for a feature. The code can’t answer every product question, so the agent picks something and moves on. Here’s the same request, with and without Dogma.

### Without Dogma

- You: Add refunds for canceled orders.
- Agent: Refunds are done. 14 files changed
- The decision: The agent decided that a refund gives back the full price. Nobody told you, and it isn’t written down. The next agent can change it, and you won’t hear about that either.

### With Dogma

- You: Add refunds for canceled orders.
- Agent: Refunds are done. I need one answer from you. 14 files changed · 1 decision
- The decision: The agent picked its best option and kept working. Its choice is in a file, waiting for your answer.
