---
title: "Notes on Multi-Threaded Animation Safety in Linked Anim Layers"
description: "What we learned wiring a two-mesh retargeting setup for thread-safe animation updates."
date: 2025-11-02
category: "Engineering"
draft: false
---

Retargeting a hidden driver skeleton onto a separate visible mesh is a common pattern, but it introduces a class of timing bugs that only show up once multi-threaded animation updates are enabled. Reads that happen a frame late, or writes that land on the wrong thread, tend to surface as small, hard-to-reproduce glitches rather than crashes — which makes them easy to miss in a quick playtest and expensive to track down later.

The fix generally comes down to being disciplined about where state is written versus where it's read, and confirming that Linked Anim Layers are evaluated with the same threading assumptions as the base layer. It is worth testing explicitly with multi-threading on, not just off, before calling any layer complete.
