---
title: The Autonomy Dial
image: /img/social/practices/autonomy-dial.png
---

Supervision is not all or nothing. We dial it to the task, from hands on the helm (a live session with a coding agent) to autopilot.

- **It moves within a single change**: we do most of the design, share [red](/glossary#red) and [green](/glossary#green) with the agent, and leave the repetitive work to it.
- **We start with hands on the helm**: nobody starts on autopilot. We let go progressively, as the setup gets fine-tuned and we are satisfied with the results.
- **Boundaries set the ceiling**: autopilot goes furthest on well-charted, low-risk [waypoints](/practices/waypoints) and [vibe islands](/glossary#vibe-island). On core architecture or tricky tradeoffs, we keep hands on the helm and read the diffs.
- **Autopilot needs an [andon cord](/glossary#andon-cord)**: even on autopilot, agents need something to interrupt the line and bring a human into the loop. The human reviews a waypoint, or answers a question when the agent finds a flaw in the [design doc](/practices/design-doc).
- **Autopilot needs a [stop threshold](/glossary#stop-threshold)**: a run that needs too much [steering](/glossary#steer) stops, or gets reverted, instead of iterating.

What lets us turn the dial up is the rest of the method: a clear design doc, fast tests and small waypoints.

All of this can be industrialized into an agent loop. For example, depending on the front matter of the design doc, PRs could be merged automatically, or each waypoint could land in its own PR. A risk assessment, made of deterministic and non-deterministic rules, could decide. I call this pattern the Charted Loop.
