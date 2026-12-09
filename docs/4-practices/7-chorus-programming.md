---
title: Chorus Programming
image: /img/social/practices/chorus-programming.png
---

Several humans, two or three at most, with a set of agents (ideally shared), build one feature on one branch at the same time. Unlike pair or mob programming, nobody shares a keyboard. Everyone drives.

- **Shared intent**: the chorus co-writes the [design doc](/practices/design-doc) and plans the [waypoints](/practices/waypoints) before any agent proposes code.
- **Small verses**: small commits that aim to break nothing, synced continuously (`git pull --rebase; git push`), in the spirit of Kent Beck's [Limbo](https://medium.com/@kentbeck_7670/limbo-scaling-software-collaboration-afd4f00db4b).
- **Everyone hears the wrong note**: [drift](/glossary#drift) gets caught on the spot. "Why are you doing that?" "You're right, no need."
- **Focus**: an interruption does not stop the work. Sometimes an agent takes it: "The CI broke. Let me handle that." That is the [self-healing agent](/glossary#self-healing-agent). Sometimes one of us does: "There is an edge case we missed. I'll do some research and get back to you so that we can update the design doc." The others carry on.
- **Different eyes**: we do not all look at the same things. One of us is careful about aesthetics, another about edge cases. What looks fine to one, another will catch.

Review happens as the work lands. Reviewing what we built together takes minutes, because nobody has to discover what the intent was or why the plan changed mid-course.

It needs everyone in the same room, physical or virtual: mics open, every screen a glance away. It also needs fast tests. It does not have to run all day. Crews often chorus for charting, tricky waypoints and integration, then split into quiet focus or autopilot runs for well-charted work.

It changes habits, so it is hard to introduce. [Crews](/glossary#crew) that try it usually end up liking it.
