---
title: 'Topic 10. Blocks that select and encode'
description: Summary of Computer Fundamentals topic 10 for revision.
sidebar:
  label: '10. Blocks that select and encode'
  order: 10
---

- [[bus|Bus]]: several wires that carry one piece of data together.

## Choosing

- [[multiplexor|Multiplexer]]: the selection says which input goes through. With n bits, 2ⁿ inputs. f = s'a + sb.
- [[multiplexor-de-buses|With buses]]: a whole piece of data goes through.
- [[funcion-con-multiplexor|Function with a MUX]]: on each input, 0, 1, c or c'.

## Changing codes

- [[descodificador|Decoder]]: from a number to one lit output. With [[entrada-de-habilitacion|E]] = 0, none.
- [[funcion-con-descodificador|Function with a decoder]]: an OR of its minterms.
- [[codificador|Encoder]]: from one lit input to its number.
- [[codificador-con-prioridad|With priority]]: that of the highest; v says whether there is any.

## Storing the table

- [[memoria-rom|ROM]]: address → data. It does not change and is not erased.
- [[tamano-de-una-rom|Size]]: 2ⁿ words × m bits.
- [[funcion-con-rom|Functions with a ROM]]: the truth table, just as it is.
