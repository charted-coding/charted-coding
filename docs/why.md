---
sidebar_position: 2
title: Why Charted Coding
---

Human attention is the scarcest and most fragile resource a crew has. When it runs out, nobody notices the software drifting off course, and the cost of change climbs. So the way a crew works has to be designed around it.

This was true before coding agents. It is even more true today, and not only because agents produce more code than we can absorb.

Even in the least attended setup, humans still verify some changes, or some proof of those changes. The moment humans are in the mix, the way the crew works must embrace human nature and its limits.

Crews that ignore this meet the same four pains:

- **Context switching and the context distance tax**: coding agents are generally not fast enough for us to stay and watch them work — at least for now. So we parallelize and keep switching topics. Every switch reloads context in our brains, and the further apart the topics, the higher the tax.
- **Review fatigue**: it hits whatever we review, be it code, visual changes or research summaries. Beyond a threshold, we stop reading and start rubber-stamping.
- **Drift**: the product moves away from the intent through small choices nobody consciously made, in scope or in architecture. Steering late is expensive and tends to leave leftovers from the bad paths. Tracking every detail is the opposite failure: slow and expensive.
- **Solo-silos**: each person tunnels through their own feature with their own agents. As there is less accidental communication _(overhearing, "stupid" questions, pair programming),_ crews share less knowledge and lose alignment on the vision. Also, nobody has bandwidth left to follow what the rest of the crew is doing. Nobody is around to ask "Why are you doing that?" and hear "You're right, no need."

The Charted Coding [principles](./principles/index.md) answer these pains.
