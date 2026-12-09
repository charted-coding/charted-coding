---
title: Single-Intent Commits
image: /img/social/practices/single-intent-commits.png
---

A commit carries one intent: [scaffold](/glossary#scaffold) something, add tests, make some tests pass, fix something, tidy up.

- **Signal apart from noise**: renames, moves and boilerplate get their own commits, so the behavioral change stands alone.
- **One reading mode at a time**: we read a scaffold commit for structure and names, a [red](/glossary#red) commit for behavior, a [green](/glossary#green) commit for implementation.
- **Cheap to rewind**: when a step goes wrong, we revert one commit instead of untangling a branch.
- **A logbook**: read in order, the commits tell the intent and every [course](/glossary#course) correction. With the [design doc](/practices/design-doc) and the logbook, a PR summary has little left to say.

Single-intent does not mean tiny. A rename across two hundred files is one intent, and it reads in seconds.
