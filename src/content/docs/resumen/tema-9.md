---
title: 'Tema 9. Simplificar con mapas de Karnaugh'
description: Resumen del tema 9 de Fundamentos de Computadores para repasar.
sidebar:
  label: '9. Simplificar con mapas de Karnaugh'
  order: 9
---

## El mapa

- [[mapa-de-karnaugh|Mapa de Karnaugh]]: la tabla de verdad en una cuadrícula.
- [[orden-del-mapa|Orden]]: 00, 01, **11**, 10.
- [[casillas-vecinas|Vecinas]]: cambia una sola variable. El mapa da la vuelta por los bordes.

## Agrupar

- [[grupo-de-unos|Grupos]]: rectángulos de 1, 2, 4, 8 o 16, lo más grandes posible.
- [[leer-un-grupo|Leer un grupo]]: se quedan las variables que no cambian.
- [[metodo-de-karnaugh|Método]]: pocos grupos y grandes que cubran todos los unos.
- [[grupo-esencial|Grupo esencial]]: el único que cubre algún uno.
- [[varias-sumas-minimas|Varias mínimas]]: puede haber más de una solución.

## Además

- [[indiferentes|Indiferentes]] (X): valen 1 o 0, lo que convenga.
- [[de-expresion-a-mapa|De una expresión al mapa]]: cada producto es un grupo.
- [[agrupar-los-ceros|Agrupar los ceros]]: da f'; negada, un producto de sumas.
