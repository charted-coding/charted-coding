---
title: Waypoints
---

A [waypoint](/glossary#waypoint) is a change that can ship to production without breaking anything, even if the feature is not finished.

The [design doc](/glossary#design-doc) has a section for them. Each waypoint is:

- **Thin**: small enough to verify in one sitting.
- **Safe**: main never breaks.
- **Tested**: it comes with its own tests, taken from the testing strategy.

Finding the waypoints is the hard part. A list of features is not a route. What matters is the order, and what each waypoint proves. Some waypoints depend on each other, and others can be sailed in parallel.

Each waypoint lands in three steps:

- **[Scaffold](/glossary#scaffold)**: the structure only, with no behavior. New code throws `🚧 work in progress` and is marked `@deprecated`, so it stands out and nobody uses it by accident. I call this [wiprecation](/glossary#wiprecation).
- **[Red](/glossary#red)**: the tests, written before the code.
- **[Green](/glossary#green)**: just enough code to make them pass, one test at a time.

A waypoint is also where we check the [course](/glossary#course). If we learned something on the way, we update the design doc before sailing on.
