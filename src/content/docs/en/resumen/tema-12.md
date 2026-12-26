---
title: 'Topic 12. Memory and clock: flip-flops'
description: Summary of Computer Fundamentals topic 12 for revision.
sidebar:
  label: '12. Memory and clock: flip-flops'
  order: 12
---

## Memory

- [[circuito-secuencial|Sequential circuit]]: depends on the inputs and on its state.
- [[latch-sr|SR latch]]: S sets, R resets, 00 remembers, 11 forbidden.
- [[latch-d|D latch]]: with C = 1 it copies; with C = 0 it keeps.

## Clock

- [[senal-de-reloj|Clock]]: all change at the same time, at the [[flanco|rising edge]].
- [[periodo-y-frecuencia|Frequency]]: f = 1 / T. MHz = 1000 / ns.
- [[periodo-minimo|Minimum period]]: output + longest path + setup.

## Flip-flops

- [[biestable-d|D]]: Q⁺ = D. [[leer-un-cronograma-con-reloj|It delays by one cycle]]. It is not [[latch-o-biestable|the same as a latch]].
- [[biestable-con-permiso|With enable]]: Q⁺ = E'Q + ED. [[puesta-a-cero|Reset]] at the start.
- [[biestable-jk|JK]]: Q⁺ = JQ' + K'Q.
- [[biestable-t|T]]: Q⁺ = T ⊕ Q.
- [[convertir-biestables|Converting]]: put Q⁺ on D.
