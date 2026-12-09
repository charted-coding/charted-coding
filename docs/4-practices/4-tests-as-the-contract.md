---
title: Tests as the Contract
image: /img/social/practices/tests-as-the-contract.png
---

The tests are the contract between the [crew](/glossary#crew) and the agents. As of today, they are the main deterministic contract that both humans and agents can read, understand and run. The crew states what the software must do, and the agents are free on the how. This is not contract testing between services.

The terms are written in the [design doc](/practices/design-doc)'s testing strategy, before the code exists. The [red](/glossary#red) tests are generated from it, committed disabled, and enabled one at a time in [green](/glossary#green).

- **[Backpressure](/glossary#backpressure)**: the test suite pushes back on the agent before the work reaches us. Without it, we are the feedback loop, and every bad change costs a review round and a context switch.
- **[Deterministic oracle](/glossary#deterministic-oracle)**: a test passes or fails, the same way on every run. A spec read by a model has its gaps filled differently each time.
- **Cheaper to review**: a well-written test has a cyclomatic complexity of 1. Behavior-focused tests are reviewable at a glance, unlike 900 lines of diff.
- **[Anti-anchoring](/glossary#anti-anchoring)**: writing the testing strategy and generating the [red](/glossary#red) tests before the implementation fixes the intent before we see the agent's draft, so its solution cannot anchor our design.

There are other ways to check the work, and each falls short today:

- **Reviewing the implementation**, ourselves or by asking an agent to check that it matches the design doc: while complementary to tests, it is non-deterministic and often more expensive. It does not persist either. We can't verify all future changes against all past design docs, which we would have to maintain in parallel.
- **Formal verification**: it is harder to achieve. The model of the implementation that gets verified is often produced in a non-deterministic way too, and it can be wrong. Its invariants, preconditions and postconditions are also harder to read.

Tests are linear examples. We generally prefer reading examples to complex rules, whatever the syntax.

Tests alone do not catch everything. An agent can make every behavior test pass while quietly introducing duplication, tight coupling or an awkward UI. Strict types, architectural lint rules and performance budgets add deterministic [backpressure](/glossary#backpressure) on structure. Focusing human review on the changes that matter and tidying up along the way catch [overfitting](/glossary#overfitting) and keep the codebase cheap to read and change.

Still reviewing some parts of the code will rarely catch bugs. Its most important goal is different:

- It often surfaces intent we forgot to mention or that needs clarification.
- It helps make sure humans and agents keep the same mental model.
