---
title: 'Topic 20. How computers are made faster'
description: Summary of Computer Fundamentals topic 20 for revision.
sidebar:
  label: '20. How computers are made faster'
  order: 20
---

## How long it takes

- [[tiempo-de-ejecucion|Time]] = instructions × CPI × period. [[aceleracion|Speedup]] = before ÷ now.

## Several things at once

- [[segmentacion|Pipelining]]: an assembly line. [[ciclos-segmentados|Cycles]]: k + n − 1, plus the [[riesgos-de-la-segmentacion|bubbles]].
- [[paralelismo|Parallelism]]: superscalar, several cores and GPU.
- [[ley-de-amdahl|Amdahl's law]]: 1 ÷ ((1 − p) + p ÷ n).

## Memory

- [[jerarquia-de-memoria|Hierarchy]]: registers, cache, main memory and disk.
- [[memoria-cache|Cache]]: it stores what is used; it works thanks to [[localidad|locality]].
- [[tiempo-medio-de-acceso|Average time]] = cache + misses × extra time.

## Talking to the outside

- [[dispositivos-de-entrada-y-salida|Devices]]: registers with an address.
- [[encuesta|Polling]]: asking endlessly. [[interrupcion|Interrupt]]: the device gives notice. [[dma|DMA]]: copies without the processor.

## Other processors

- [[microcontrolador|Microcontroller]]: a computer on a chip. [[dsp|DSP]]: multiply and add in one cycle.
