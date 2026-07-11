---
title: "Designing a Status Effect System That Scales"
description: "How a small struct and two enums became the backbone of an entire elemental combat system."
date: 2025-09-18
category: "Engineering"
draft: false
---

Status effects look simple from the outside — apply fire, watch health drop over time — but the moment a second damage type enters the picture, every implicit assumption in the first system gets tested. Stacking rules, thresholds, and interactions between effects all need a shared data shape before they can be reasoned about consistently.

Starting with a plain data struct and a small set of enums, rather than hardcoding behavior into the health component itself, made it possible to add an entirely new elemental type without touching existing logic. The lesson: build the data model first, and let the combat logic read from it rather than encode it.
