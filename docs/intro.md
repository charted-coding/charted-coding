---
sidebar_position: 1
title: What is Charted Coding
---

Charted Coding is a set of practices for software crews, designed around their scarcest resource: human attention. Charted, because the crew charts a course before sailing and corrects it along the way.

It rests on a simple premise:

- Building software is relatively easy.
- Keeping it working is harder.
- Keeping it cheap to change is the real challenge.

Agents made the first one nearly free and the second one slightly easier. The third one was already the hard part, and they amplify it, unless the crew has a methodology built to keep change cheap.

Charted Coding aims for a steady development cost. It avoids mortgaging tomorrow for a quick win today, and it avoids over-engineering for a hypothetical future.

In practice, the crew writes a short design doc and splits the work into waypoints that can ship to production without breaking anything, even if the feature is not finished. Each waypoint can land in small steps: scaffold the structure, write failing tests, make them pass.

```mermaid
flowchart LR
  spike["🧪 Spikes<br/>👤 👤 🤖 🤖"] --> doc["📝 Design doc*<br/>👤 👤 🤖 🤖"]
  subgraph w1 ["Waypoint 1<br/>🤖 🤖<br/><i>Autopilot</i>"]
    direction TB
    subgraph dev ["dev agent"]
      direction TB
      a1[scaffold] --> a2[red] --> a3[green]
    end
    subgraph perf ["perf agent"]
      direction TB
      a4[performance fix]
    end
    dev --> perf
  end
  subgraph w2 ["Waypoint 2<br/>👤 👤 🤖 🤖<br/><i>Hands on helm</i>"]
    direction TB
    b1["#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;"] --> b2["#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;"] --> b3["#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;"]
  end
  subgraph w3 ["Waypoint 3<br/>🤖 🤖<br/><i>Autopilot</i>"]
    direction TB
    c1["#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;#nbsp;"] --> c2["drift detected ⏸️"]
  end
  doc --> w1 & w2
  w1 & w2 --> w3

  classDef attention fill:#e8602c,stroke:#e8602c,color:#fff
  classDef group fill:transparent,stroke:#888,stroke-dasharray:4 4
  classDef helm fill:transparent,stroke:#e8602c,stroke-width:2px,stroke-dasharray:4 4
  class doc,b2,c2 attention
  class w1,w3 group
  class w2 helm
  classDef agent fill:transparent,stroke:#888
  class dev,perf agent
```

🟧 _Where human attention goes._

_\* You only need design docs for changes worth charting. A small, obvious change or fix sails without one._
