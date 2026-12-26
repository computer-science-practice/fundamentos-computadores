---
title: 'Topic 7. Boolean algebra and logic functions'
description: Summary of Computer Fundamentals topic 7 for revision.
sidebar:
  label: '7. Boolean algebra and logic functions'
  order: 7
---

## Operations

- [[variable-logica|Logic variable]]: it is 0 or 1.
- [[operaciones-logicas|NOT, AND and OR]]: a', ab and a + b. Here 1 + 1 = 1.
- [[prioridad-de-operaciones|Order]]: negations, products, sums.
- [[nand-y-nor|NAND and NOR]]: the negated AND and OR.
- [[o-exclusiva|XOR]]: a ⊕ b = a'b + ab'. It is 1 if they are different; with several, if the number of ones is odd.

## Functions

- [[funcion-logica|Logic function]] and its [[tabla-de-verdad|truth table]], with 2ⁿ rows.
- [[de-enunciado-a-funcion|From the sentence to the function]]: "and", product; "or", sum; "not", negation.
- [[mintermino|Minterm]]: product of all the variables. It is 1 in one row.
- [[forma-canonica|Canonical form]]: the sum of the minterms of the rows that are 1.
- [[suma-de-productos|Sum of products]]: ab' + c.
- [[funciones-iguales|Equal functions]]: the same table.

## Laws

- [[leyes-del-algebra-de-boole|The laws]]: a + 1 = 1, a + a = a, a + a' = 1, aa' = 0, a + bc = (a + b)(a + c)…
- [[absorcion|Absorption]]: a + ab = a; a + a'b = a + b.
- [[leyes-de-de-morgan|De Morgan]]: (ab)' = a' + b'; (a + b)' = a'b'.
- [[simplificar-con-leyes|Simplifying]]: ab + ab' = a.
