---
title: Current Status
type: project-status
area: robotics
project: workshop-robot
status: active
date: 2026-06-20
updated: 2026-06-20
summary: Definition-phase focus, risks, and open questions for Workshop Robot.
description: Current phase, focus, risks, and open questions for Workshop Robot.
---

# Current Status

<div class="metadata-row compact">
  <span><small>Status</small><strong><span class="badge active">Active</span></strong></span>
  <span><small>Phase</small><strong>Definition</strong></span>
  <span><small>Updated</small><strong>20 June 2026</strong></span>
</div>

## Now

The project is in definition. The immediate objective is to choose a valuable first task and translate it into engineering requirements before hardware selection.

## In progress

- Task shortlist and scoring criteria
- Initial system decomposition
- Motion-control boundary proposal
- Safety and workshop-environment constraints

## Risks

| Risk | Impact | Response |
| --- | --- | --- |
| Hardware selected before task definition | Rework and poor fit | Gate selection on task requirements |
| Safety treated as a late integration concern | Unsafe prototype | Define limits and stop behaviour early |
| Control responsibilities blur | Fragile timing and software | Record an explicit control boundary |

## Open questions

1. What is the first workshop task worth automating?
2. What payload, reach, and repeatability does that task require?
3. Is the first platform fixed, mobile, or bench-mounted?
4. Which failure states must be safe without supervisory software?

## Next checkpoint

Agree the first task envelope, then review [ADR-001](decisions/001-control-boundary.md) against concrete timing and safety requirements.
