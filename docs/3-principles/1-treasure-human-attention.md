---
title: Treasure human attention
description: Agents are cheap, abundant, tireless, parallelizable and rewindable. Human attention is expensive, scarce, quick to tire, serial and unrewindable.
image: /img/social/principles/treasure-human-attention.png
---

Agents are cheap, abundant, tireless, parallelizable and rewindable.\
Human attention is expensive, scarce, quick to tire, serial and unrewindable.

So we optimize for human attention before we optimize for agents.

Treasuring attention means spending it wisely, not sparing it at all costs. There are two honest options for any part of a codebase:

- **Never read the code.** Then we'd better be sure that we never will. A vibe-coded game or personal tool is one case; a [vibe island](/glossary#vibe-island) inside a larger app is another: isolated behind a clear boundary and thoroughly specified, so if it breaks, we throw it away and regenerate it from scratch.
- **Read it often and in small chunks.** This is for the core of the system, where boundaries do not shield us from implementation choices and we will have to reason about the code someday. The brain learns through spaced repetition, so keeping a living mental model through small, frequent reads beats discovering a huge chunk of code in one go.

Protect attention too much and we end up spending more of it. The trap is the middle: treating core code like a vibe island without isolating it first, and reading it only when we have to. It is tempting to stop showing code to humans and present only the result, or a proof of the result. This holds as long as humans never need to discuss an implementation detail.

One day they do. There is a performance issue, and the fix is a deep technical choice with a real tradeoff, such as cache invalidation. The human now has to decide about code they have never read. The attention saved over months has to be paid at once, and under pressure.

It is like an autopilot that asks what to do only once the boat is in the middle of a storm. With hands on the helm more often, the [crew](/glossary#crew) might have seen the storm coming and corrected [course](/glossary#course) around it.

[Steering](/glossary#steer) blind is not free in the meantime either. It becomes a stream of small nudges, a little north, then a little east. Each interruption drains attention, slows us down and can push us off course.
