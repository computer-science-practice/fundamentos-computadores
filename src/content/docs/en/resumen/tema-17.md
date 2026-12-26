---
title: 'Topic 17. Algorithms turned into circuits'
description: Summary of Computer Fundamentals topic 17 for revision.
sidebar:
  label: '17. Algorithms turned into circuits'
  order: 17
---

## The pieces

- [[diagrama-asm|ASM chart]]: an algorithm, cycle by cycle.
- [[caja-de-estado|Box]]: one cycle; everything inside, at once.
- [[pregunta-asm|Question]]: it chooses a path and takes no cycle.
- [[bloque-asm|Block]]: a box and its questions, in the same cycle.

## From the algorithm to the chart

- [[algoritmo-a-asm|Steps]]: group operations, questions, arrows and check.
- [[seguir-un-asm|Following it]]: one row for the state and one per register.
- [[pregunta-atrasada|Late question]]: it sees the old value; empty box or look ahead.
- [[mientras-o-repetir|While]]: asks before; repeat, after and at least once.

## Counting, improving and building

- [[ciclos-de-un-asm|Cycles]]: the boxes gone through.
- [[juntar-operaciones|Merging]]: if neither needs the new result of the other.
- [[asm-a-circuito|To the circuit]]: box, state; question, condition; operation, order.
