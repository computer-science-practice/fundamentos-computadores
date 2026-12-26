---
title: 'Topic 9. Simplifying with Karnaugh maps'
description: Summary of Computer Fundamentals topic 9 for revision.
sidebar:
  label: '9. Simplifying with Karnaugh maps'
  order: 9
---

## The map

- [[mapa-de-karnaugh|Karnaugh map]]: the truth table in a grid.
- [[orden-del-mapa|Order]]: 00, 01, **11**, 10.
- [[casillas-vecinas|Neighbours]]: a single variable changes. The map wraps around at the edges.

## Grouping

- [[grupo-de-unos|Groups]]: rectangles of 1, 2, 4, 8 or 16, as large as possible.
- [[leer-un-grupo|Reading a group]]: keep the variables that do not change.
- [[metodo-de-karnaugh|Method]]: few large groups that cover all the ones.
- [[grupo-esencial|Essential group]]: the only one that covers some one.
- [[varias-sumas-minimas|Several minimal sums]]: there may be more than one solution.

## Also

- [[indiferentes|Don't cares]] (X): they are 1 or 0, whichever is better.
- [[de-expresion-a-mapa|From an expression to the map]]: each product is a group.
- [[agrupar-los-ceros|Grouping the zeros]]: gives f'; negated, a product of sums.
