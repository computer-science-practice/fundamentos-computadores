---
title: 'Topic 14. State graphs'
description: Summary of Computer Fundamentals topic 14 for revision.
sidebar:
  label: '14. State graphs'
  order: 14
---

## States and arrows

- [[estado|State]]: what has to be remembered. [[maquina-de-estados|State machine]]: the circuit that moves from one to another.
- [[grafo-de-estados|Graph]]: a circle per state and an arrow per change.
- [[recorrer-un-grafo|Walking through it]]: the new state is seen in the next cycle.
- [[una-flecha-por-caso|One arrow, and only one]], for each case of the inputs.
- [[tabla-de-estados|State table]]: the same, by rows.

## Moore and Mealy

- [[modelo-de-moore|Moore]]: the output, in the state.
- [[modelo-de-mealy|Mealy]]: the output, on the arrow, "input/output".
- [[moore-o-mealy|Differences]]: Mealy, fewer states and in the same cycle; Moore, one cycle later and with no surprises.

## Designing

- [[disenar-un-grafo|Steps]]: what to remember, initial state, all the cases, outputs and a test.
- [[detector-de-secuencias|Detector]]: the state is how much has been matched; on failure, whatever is useful is kept.
- [[estados-equivalentes|Equivalent]]: same outputs and same destinations; they are merged.
