---
title: The Design Doc
image: /img/social/practices/design-doc.png
---

The design doc is not a spec. It records the decisions the [crew](/glossary#crew) agrees on, and it does not try to settle every detail. The crew writes it before any agent writes code, whether for a new feature, a migration or a complex structural change.

It is short, and it reads in a few minutes, not hours.

There is no one-size-fits-all template. Each crew customizes its own. A typical design doc has these sections:

- **Context and scope**: where we start from, and what this change covers.
- **Goals**: the problems we solve, and for whom.
- **Non-goals**: the waters we stay out of, clearly marked as out of scope. This is very useful with agents and creative humans, who tend to go beyond the goals and grow the surface we have to understand and maintain.
- **Design**: the general design of the implementation, with simple diagrams made with tools like Mermaid. Sometimes it goes down to pseudocode, for a tricky part or the public API of an open-source library.
- **Testing strategy**: the tests we expect, in plain steps. Plain English bullet points, no need for a pseudo language. This section is uncommon in design docs, and it turned out to be very effective. Scratching our heads over the test scenarios often reveals design limitations and misunderstandings. It is also when most of our questions about the business come up. As we will see later, it is an important building block of Charted Coding.
- **[Waypoints](/practices/waypoints)**: this section is unique to Charted Coding. It splits the work into small sets of changes, and each set can ship to production without breaking anything. Some run in parallel, so it is a dependency graph more than an ordered list.
- **Alternatives considered**: the options we rejected, and why. They can be technical, behavioral or functional. Unlike non-goals, they are other ways to reach the same goals. A rule of thumb for what goes here: every discussion where some crew members initially disagreed. It is one of the most important parts, and the only one worth keeping for the long run, for example in dedicated Architecture Decision Records (ADRs).
- **Kitchen sink**: the open questions, the future plans and everything else that does not fit above. They go here so they stop polluting the rest.

We write it one section at a time. An agent can interview us and challenge us, but we answer before it proposes ([anti-anchoring](/glossary#anti-anchoring)).

Then different agents can review the design doc. A wrong design caught at this stage costs a few minutes of course correction, while the design doc is still fresh in our heads.

Caught later, it costs an interruption and a dive back into the context, and by then nobody wants to throw the code away.

The design doc is the only document we write for a change, apart from the research handoff documents that [spikes](/practices/spikes) feed into it. Once the work has shipped, we archive the design doc so nobody has to maintain it, and promote any decision worth keeping long term into an ADR.

A very common question is: "How can we design something if we do not know exactly what we are going to do?"

Agents are good at projecting what could go wrong, often better than many of us. But a projection is speculation, not science. Sometimes we need to see for ourselves: a real experiment that measures things and tells us what to use, so we do not discover it later. Hence [spikes](/practices/spikes).
