---
title: Fast feedback is cheap, slow feedback is a tax
sidebar_label: Fast feedback
---

Feedback that arrives in seconds reaches us while we still hold the context in our heads, so we act on it without effort. Feedback that arrives an hour later finds us on another topic, and acting on it costs an expensive context switch. The same holds for agents: a fast and precise failing test tells the agent where to look. So we favor small steps and fast tests over long runs and late verification.

Fast feedback is also what keeps us on one topic. This does not mean watching the agent work. Agents are too slow for that today, though faster models and lower latency will likely change it.

Until then, some changes can run in parallel, but they belong to the same feature, scope or topic. The slower the feedback, the more work we parallelize, and the further apart the topics get. That is where the [context-switching tax](/glossary#context-switching-tax) hits hard.
