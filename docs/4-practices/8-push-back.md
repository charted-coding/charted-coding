---
title: Push Back
image: /img/social/practices/push-back.png
---

We challenge requests before we build them, together with the business, not across a wall.

A feature is not something we buy. It is a loan with an upfront payment. We pay the upfront part once: the design, the code, the review. Then we pay interest for as long as the feature lives: bugs, change requests, every new crew member who has to understand it, and you name it.

Agents make the upfront payment cheap. They might make the interest cheaper too, but no matter how cheap it gets, it still adds up. The cheaper it gets to build, the easier it is to take on loans we cannot repay.

So we keep the surface minimal, both functional and technical:

- **Functional**: fewer features, fewer options, fewer edge cases to support. Each one is something users learn, and something we keep working.
- **Technical**: fewer dependencies, fewer abstractions, fewer moving parts.

Pushing back is not saying no. It is asking the questions that size the loan:

- **What problem are we solving, and for whom?** A request often comes with its solution attached. The problem may have a smaller one.
- **What happens if we do not build it?** Sometimes, nothing.
- **Can we start smaller?** A smaller first version often turns out to be enough. The improvements that follow are not guessed: user feedback guides them.
- **What can we remove?** A feature nobody uses still charges interest.

The answers land in the [design doc](/practices/design-doc): the goals we keep, and the non-goals we explicitly leave out.

Agents can help. They are good at listing what a feature will cost to maintain, and at proposing a smaller alternative. But they tend to please, so we have to ask them to challenge the request, not just build it.

More importantly, agents or not, we have to travel light.
