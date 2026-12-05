---
title: Waypoints
---

A waypoint is a change that can ship to production without breaking anything, even if the feature, structural change or migration is not finished.

The [design doc](/practices/design-doc) has a section for them. Each waypoint is:

- **Thin**: small enough to verify in one sitting.
- **Safe**: main never breaks.
- **Tested**: it comes with its own tests, taken from the testing strategy.

Finding the waypoints is the hard part. A list of features is not a route. What matters is the order, and what each waypoint proves. Some waypoints depend on each other, and others can be sailed in parallel.

Each waypoint lands in three steps:

- **[Scaffold](/glossary#scaffold)**: the structure only, with no behavior. New stubs are marked as work in progress (for instance, throwing `🚧 work in progress` and marked `@deprecated` in TypeScript), so they stand out and nobody uses them by accident. We call this [wiprecation](/glossary#wiprecation).
- **[Red](/glossary#red)**: the tests, written before the code.
- **[Green](/glossary#green)**: just enough code to make them pass, one test at a time.

Once the tests are green, we refactor what needs cleanup in its own commit before moving on. Passing tests keep the software working; refactoring keeps it cheap to change.

A waypoint is also where we check the [course](/glossary#course). If we learned something on the way, we update the design doc before sailing on.
