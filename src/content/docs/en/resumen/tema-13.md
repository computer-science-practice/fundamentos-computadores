---
title: 'Topic 13. Registers, counters and RAM'
description: Summary of Computer Fundamentals topic 13 for revision.
sidebar:
  label: '13. Registers, counters and RAM'
  order: 13
---

## Registers

- [[registro|Register]]: n D flip-flops with the same clock. [[registro-con-carga|With load]], it stores only if load = 1.
- [[transferencia-entre-registros|R ← X]]: all those in one cycle use the earlier values.
- [[acumulador|Accumulator]]: S ← S + X.
- [[registro-de-desplazamiento|Shift register]]: the bits move to the next one.
- [[banco-de-registros|Register file]]: several, numbered.

## Counters

- [[contador|Counter]]: adds 1 at each edge and, after 2ⁿ − 1, returns to 0.
- [[contador-modulo-n|Modulo n]]: from 0 to n − 1.

## RAM

- [[memoria-ram|RAM]]: it is read and written; it is erased when switched off.
- [[leer-y-escribir-en-la-ram|W = 0]] reads M[d]; W = 1 writes M[d] ← data.
- [[tamano-de-la-memoria|Size]]: 2ⁿ words of m bits.
- [[ampliar-la-memoria|Expanding]]: wider, same address; more words, a decoder.
- [[sram-y-dram|SRAM]], fast and expensive; DRAM, cheap and with refresh.
