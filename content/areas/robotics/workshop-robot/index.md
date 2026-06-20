---
title: Workshop Robot
type: project
area: robotics
project: workshop-robot
status: active
date: 2026-06-20
updated: 2026-06-20
summary: A practical robot platform for useful, repeatable workshop automation.
description: A practical robot platform for workshop automation.
---

<div class="project-hero">
  <div>
    <p class="eyebrow">Robotics · Project</p>
    <h1>Workshop Robot</h1>
    <p class="lead">A practical robot platform for useful, repeatable automation in the workshop.</p>
  </div>
  <span class="badge active">Active</span>
</div>

<div class="metadata-row">
  <span><small>Area</small><strong>Robotics</strong></span>
  <span><small>Current phase</small><strong>Definition</strong></span>
  <span><small>Last updated</small><strong>20 June 2026</strong></span>
</div>

## What it is

Workshop Robot is a modular robotics project aimed at practical workshop tasks. The initial work is defining a safe, maintainable platform before committing to a specific mechanism or task envelope.

## Current focus

<div class="focus-card">
  <span class="status-dot"></span>
  <div>
    <strong>Define the first useful platform</strong>
    <p>Establish the task envelope, mechanical constraints, control boundaries, and safety assumptions needed for a credible first prototype.</p>
  </div>
</div>

- Document candidate workshop tasks and rank them by value and complexity.
- Establish workspace, payload, reach, speed, and repeatability targets.
- Separate real-time motion control from supervisory control.
- Identify safety constraints before selecting actuators.

[Open current status →](current-status.md)

## Roadmap

<div class="roadmap">
  <div class="roadmap-item current"><span>01</span><div><strong>Define</strong><p>Task envelope, constraints, architecture, and safety model.</p></div></div>
  <div class="roadmap-item"><span>02</span><div><strong>Prototype</strong><p>Validate one motion axis, sensing, and control loop.</p></div></div>
  <div class="roadmap-item"><span>03</span><div><strong>Integrate</strong><p>Assemble the first useful multi-axis platform.</p></div></div>
  <div class="roadmap-item"><span>04</span><div><strong>Operate</strong><p>Run repeatable workshop tasks and close reliability gaps.</p></div></div>
</div>

[View full roadmap →](roadmap.md)

## Latest progress

<div class="update-card">
  <div><span class="badge neutral">20 Jun 2026</span><strong>Documentation baseline established</strong></div>
  <p>The project structure, first architecture boundary, and initial open questions have been recorded.</p>
  <a href="progress/2026-06-20.md">Read progress note →</a>
</div>

[All progress notes →](progress/index.md)

## Key decisions

<div class="listing-grid">
  <a class="listing-card" href="decisions/001-control-boundary.md"><span class="listing-meta">Decision · Proposed · 20 Jun 2026</span><strong>Separate supervisory and motion control</strong><p>Keep deterministic motion and local safety separate from task planning and operator workflows.</p></a>
  <a class="listing-card" href="decisions/"><span class="listing-meta">Decision register</span><strong>All project decisions</strong><p>Review proposed, accepted, and superseded decisions with their original context.</p></a>
</div>

## Architecture

<div class="listing-grid">
  <a class="listing-card" href="architecture/system-overview.md"><span class="listing-meta">Architecture · Draft · 20 Jun 2026</span><strong>System overview</strong><p>First-pass components, control boundaries, interfaces, and safety responsibilities.</p></a>
  <a class="listing-card" href="architecture/"><span class="listing-meta">Architecture index</span><strong>Technical documentation</strong><p>Current and historical system architecture notes.</p></a>
</div>

## Reference

<div class="listing-grid">
  <a class="listing-card" href="reference/"><span class="listing-meta">Reference · Current</span><strong>Parts, suppliers, and constraints</strong><p>Working constraints, candidate components, supplier criteria, and primary sources.</p></a>
  <a class="listing-card" href="current-status.md#open-questions"><span class="listing-meta">Project · Active</span><strong>Open questions</strong><p>Unresolved inputs that directly affect platform and architecture choices.</p></a>
</div>
