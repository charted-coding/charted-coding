---
sidebar_position: 5
title: Single-Intent Commits
---

A commit carries one intent: scaffold something, add tests, make some tests pass.

- **Signal apart from noise**: renames, moves and boilerplate get their own commits, so the behavioral change stands alone.
- **One reading mode at a time**: we read a scaffold commit for structure and names, a red commit for behavior, a green commit for tactics.
- **Cheap to rewind**: when a step goes wrong, we revert one commit instead of untangling a branch.
- **A logbook**: read in order, the commits tell the intent and every course correction. With the design doc and the logbook, a PR summary has nothing left to say.

Single-intent does not mean tiny. A rename across two hundred files is one intent, and it reads in seconds.
