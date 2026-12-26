---
title: 'Topic 15. From graph to circuit'
description: Summary of Computer Fundamentals topic 15 for revision.
sidebar:
  label: '15. From graph to circuit'
  order: 15
---

## The pieces

- [[partes-de-una-maquina|Three parts]]: state register, next state and output.
- [[codificar-los-estados|Encoding]]: k flip-flops with 2ᵏ ≥ n.

## With gates

- [[tabla-de-transiciones|Transition table]]: state and inputs → next state and output, in bits.
- [[entradas-de-los-biestables|D is the next state]]: simplify it with Karnaugh.
- [[codigos-sobrantes|Unused codes]]: don't cares, and check where they would go.
- [[construir-una-maquina|Steps]]: encode, table, simplify and draw.

## With a ROM

- [[maquina-con-rom|Address]]: state and inputs. Word: next state and outputs.
- [[tamano-de-la-rom-de-estados|Size]]: 2ᵏ⁺ᵉ words of k + m bits.

## And back

- [[analizar-una-maquina|From circuit to graph]]: functions, table, drawing and discarding what cannot be reached.
- [[un-biestable-por-estado|One flip-flop per state]]: more flip-flops and direct functions.
