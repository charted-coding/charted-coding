---
title: What is Charted Coding
image: /img/social/what-is-charted-coding.png
---

Charted Coding is a set of practices for software engineering [crews](/glossary#crew), designed around their scarcest resource: **human attention**.

It rests on a simple premise:

- Building software is relatively easy.
- Keeping it working is harder.
- Keeping it cheap to change is the real challenge.

Agents made the first one nearly free and the second one slightly easier. The third one was already the hard part, and they amplify it, unless the crew's practices are built to keep change cheap.

Charted Coding aims for a steady development cost. It avoids mortgaging tomorrow for a quick win today, and it avoids over-engineering for a hypothetical future.

In practice, the crew [pushes back](/practices/push-back) on unnecessary scope, runs [spikes](/practices/spikes) when it does not know enough yet, then writes a short [design doc](/practices/design-doc) and splits the work into [waypoints](/practices/waypoints) that can ship to production without breaking anything, even if the feature is not finished. Each waypoint lands in [single-intent commits](/practices/single-intent-commits) so humans can focus on what matters.

Hence "Charted": the crew charts a [course](/glossary#course) before sailing and corrects it as the weather changes.

```mermaid
flowchart LR
  spike["🧪 Spikes*<br/>👤 👤 🤖 🤖"] --> doc["📝 Design doc*<br/>👤 👤 🤖 🤖"]
  subgraph w1 ["Waypoint 1<br/>🤖 🤖<br/><i>Autopilot</i>"]
    direction TB
    a1[scaffold] --> a2[red] --> a3[green] --> a4[performance fix]
  end
  subgraph w2 ["Waypoint 2<br/>👤 👤 🤖 🤖<br/><i>Hands on helm</i>"]
    direction TB
    b1["#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;"] --> b2["payment<br/>rules tests"] --> b3["#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;"]
  end
  subgraph w3 ["Waypoint 3<br/>🤖 🤖<br/><i>Autopilot</i>"]
    direction TB
    c1["#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;"] --> c2["drift detected ⏸️"]
  end
  doc --> w1 & w2
  w1 & w2 --> w3

  classDef attention stroke:#e8602c,stroke-width:4px
  classDef group fill:transparent,stroke:#888,stroke-dasharray:4 4
  classDef helm fill:transparent,stroke:#e8602c,stroke-width:2px,stroke-dasharray:4 4
  class spike,doc,b2,c2 attention
  click spike "/practices/spikes"
  click doc "/practices/design-doc"
  class w1,w3 group
  class w2 helm
```

🟧 _Where human attention goes._

_\* You only need [spikes](/practices/spikes) and [design docs](/practices/design-doc) for changes worth charting.<br/>A small, obvious change or fix sails without one._
