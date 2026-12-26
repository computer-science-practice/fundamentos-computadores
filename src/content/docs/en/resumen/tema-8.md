---
title: 'Topic 8. Logic gates'
description: Summary of Computer Fundamentals topic 8 for revision.
sidebar:
  label: '8. Logic gates'
  order: 8
---

## Gates

- [[puerta-logica|Logic gate]]: performs one operation. The bubble negates.
- [[puertas-de-varias-entradas|With several inputs]]: AND, all; OR, any; XOR, odd; NAND and NOR, the end negated.

## Circuits

- [[circuito-combinacional|Combinational]]: the output depends only on the current inputs.
- [[analizar-un-circuito|Analysing]]: write the expression of each wire, from left to right.
- [[construir-un-circuito|Building]]: one gate per operation.
- [[coste-de-un-circuito|Cost]]: count gates; what is repeated, once.
- [[circuito-de-dos-niveles|Two levels]]: ANDs and an OR behind.
- [[retardo|Delay]]: that of the longest path.
- [[cronograma|Timing diagram]]: the signals over time.

## Only NAND

- [[nand-universal|NAND is enough for everything]]: a' = (aa)'; a + b = (a'b')'.
- [[suma-de-productos-con-nand|Sum of products]]: ab + cd = ((ab)'(cd)')'. A single variable is negated.
