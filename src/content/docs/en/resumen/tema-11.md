---
title: 'Topic 11. Blocks that compute'
description: Summary of Computer Fundamentals topic 11 for revision.
sidebar:
  label: '11. Blocks that compute'
  order: 11
---

## Adding and subtracting

- [[semisumador|Half adder]]: s = a ⊕ b, carry ab.
- [[sumador-completo|Full adder]]: s = a ⊕ b ⊕ c, carry ab + ac + bc.
- [[sumador-en-cascada|Ripple-carry]]: one per column. It [[retardo-del-sumador|takes]] longer the more bits there are.
- [[sumador-restador|Adder-subtractor]]: with r = 1, B is inverted and 1 is added.

## Flags

- [[indicadores|Flags]]: Z, zero; N, negative; C, carry; V, overflow.
- [[comparador|Comparator]]: A > B, A = B, A < B. [[comparar-con-signo|Signed or unsigned]].

## Other blocks

- [[desplazador|Shifting]] by a fixed number of places: only wires. 3X = X + 2X.
- [[alu|ALU]]: several operations and a code that chooses.
- [[circuito-de-bloques|Block circuit]]: write on each wire the number it carries.
