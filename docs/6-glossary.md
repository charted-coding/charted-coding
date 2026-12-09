---
title: Glossary
description: The terms used across Charted Coding, from accidental communication to wiprecation.
image: /img/social/glossary.png
---

## Accidental communication

What a [crew](#crew) learns without asking:

- Overhearing each other's reasoning.
- "Stupid" questions, which often turn out to be the most interesting ones.
- Pair programming.

## Andon cord

A mechanism that lets an agent on autopilot stop the line and pull a human into the loop when it hits a waypoint review or a flaw in the [design doc](#design-doc).

## Anti-anchoring

Deciding before seeing an agent's or other humans' draft: writing our design choices and testing strategy first, so their proposal cannot anchor our thinking.

## Autonomy dial

The level of supervision set for a task, from hands on the helm (a live session with an agent) to autopilot (agents that kick in when something happens and get the job done on their own). See [The Autonomy Dial](/practices/autonomy-dial).

## Backpressure

The test suite, type checker, linters and other deterministic checks pushing back on the agent before the work reaches a human.

## Chart

Agreeing on the [course](#course) before sailing: research or [spikes](#spike), the [design doc](#design-doc), then challenging the design doc.

## Chorus programming

Two or three humans, with a set of agents (ideally shared), building one feature on one branch at the same time. See [Chorus Programming](/practices/chorus-programming).

## Context-switching tax

The cost of reloading context when switching topics. The further apart the topics, the higher the tax.

## Course

The intent the crew agreed on, [charted](#chart) in the design doc and corrected along the way.

## Crew

A crew is a team that shares codebase, knowledge, goals, purpose, vision, snacks, and a few drinks from time to time.

## Design doc

A short doc that holds the shared intent. See [The Design Doc](/practices/design-doc).

## Deterministic oracle

A test: it passes or fails the same way on every run, unlike a spec read by a model.

## Drift

The product moving away from the intent through small choices nobody consciously made.

## Green

The stage where the agent enables the [red](#red) tests and makes them pass, one test at a time.

## Overfitting

When the implementation satisfies the exact examples in the tests too narrowly and fails to generalize to real-life inputs.

## Push back

Challenging requests together with the business before building them, to keep the functional and technical surface minimal. Every feature is a loan with an upfront payment, not something we buy. See [Push Back](/practices/push-back).

## Red

The stage where tests are generated from the [design doc](#design-doc)'s testing strategy before the implementation exists, and committed disabled so they do not break CI or main.

## Review fatigue

The threshold beyond which we stop reading and start rubber-stamping.

## Scaffold

The stage where the code is prepared to land the feature, with structural changes only ([wiprecated](#wiprecation) stubs).

## Self-healing agent

An agent that catches and resolves routine interruptions, such as a broken CI check, so the rest of the [crew](#crew) stays focused.

## Single-intent commit

A commit that carries one intent (scaffold, tests, implementation, fix or tidying up), so it reads in one mode and is cheap to rewind. See [Single-Intent Commits](/practices/single-intent-commits).

## Solo-silo

One person tunneling through their own feature with their own agents.

## Spike

Throwaway, timeboxed code written to answer one specific question before charting. We keep the lessons, not the code. See [Spikes](/practices/spikes).

## Steer

Nudging an in-progress run back on [course](#course), or correcting the course as we learn. Updating the course at a waypoint is healthy; steering a derailed run over and over is usually worse than rewinding. Commits are a nice spot to record the intent and the steering history.

## Stop threshold

The point where an autopilot run needs so much [steering](#steer) that it should stop, or be reverted, instead of iterating.

## Tests as the contract

Using behavior-focused tests from the [design doc](#design-doc) as the deterministic contract between the [crew](#crew) and the agents: the crew states the what, the agents are free on the how. See [Tests as the Contract](/practices/tests-as-the-contract).

## Vibe island

A part of the app isolated from the rest and thoroughly specified, that can be vibe coded and re-implemented at any time for a negligible cost.

## Waypoint

A thin slice of work that can ship to production without breaking anything, even if it does not change any visible behavior yet. See [Waypoints](/practices/waypoints).

## Wiprecation

Marking stub code as work in progress (🚧) so unfinished code can land without noise and without being used by mistake.

```ts
/**
 * @deprecated 🚧 work in progress
 */
export function applyDiscount(cart: Cart, code: string): Cart {
  throw new Error("🚧 work in progress");
}
```
