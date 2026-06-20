---
title: "Decision: Separate supervisory and motion control"
type: decision
area: robotics
project: workshop-robot
date: 2026-06-20
status: proposed
decision_status: proposed
updated: 2026-06-20
summary: Separate deterministic motion and local safety from supervisory planning and workflows.
description: Proposed control responsibility boundary for Workshop Robot.
---

# Decision: Separate supervisory and motion control

<span class="badge proposed">Proposed</span>

## Context

Workshop Robot needs deterministic motion and safe local responses while retaining a productive environment for task planning, operator workflows, and future perception features.

## Options considered

1. Run all control and planning on one general-purpose computer.
2. Use a dedicated real-time motion controller beneath a supervisory computer.
3. Use independent smart actuators with no central real-time controller.

## Decision

Proposed: use a dedicated motion-control layer for time-critical loops, limits, and safe-stop behaviour. Use a supervisory computer for task planning, user interaction, logging, and non-real-time coordination.

## Consequences

- The interface between layers becomes a critical contract.
- Safety behaviour can remain available if supervisory software fails.
- Development can use higher-level tools without placing timing-critical control on a non-real-time platform.
- Hardware and firmware complexity increase compared with a single-computer design.

## Review date

Review after the first task envelope and representative motion-axis requirements are defined.
