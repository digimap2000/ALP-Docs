---
title: System Overview
type: architecture
area: robotics
project: workshop-robot
status: draft
doc_status: draft
date: 2026-06-20
updated: 2026-06-20
summary: First-pass components, control boundaries, interfaces, and safety responsibilities.
description: First-pass system architecture for Workshop Robot.
---

# System Overview

<span class="badge draft">Draft</span>

## Summary

The proposed system separates operator and task concerns from deterministic motion and local safety responses.

```text
Operator
   │
   ▼
Supervisory computer ───────► Logging / project data
   │ task commands + state
   ▼
Motion controller ──────────► Safety I/O
   │ setpoints + feedback
   ▼
Drives / actuators ─────────► Mechanism
   ▲
   └──────── sensors / limits
```

## Components

- **Supervisory computer:** task planning, UI, orchestration, logs, and non-real-time perception.
- **Motion controller:** trajectories, control loops, limit enforcement, and safe-stop handling.
- **Drives and actuators:** electrical power conversion and physical motion.
- **Sensors:** position, limits, load, environment, and future perception inputs.
- **Safety I/O:** emergency stop, enable chain, guards, and independent fault paths.

## Interfaces

| Interface | Purpose | Requirement |
| --- | --- | --- |
| Supervisor ↔ motion | Commands, state, faults | Versioned and observable |
| Motion ↔ drives | Setpoints and feedback | Deterministic |
| Safety → power/motion | Stop and inhibit | Must not depend on supervisor |

## Constraints

- Workshop dust, debris, electrical noise, and accidental contact.
- Serviceability with readily available parts and tools.
- Safe behaviour during communication loss and software failure.
- Architecture should scale from a one-axis rig to a useful integrated platform.

## Open questions

- Required motion update rate and feedback topology
- Safety integrity required for the first task
- Preferred fieldbus and drive ecosystem
- Location of trajectory generation
