---
title: 'Tema 8. Puertas lógicas'
description: Resumen del tema 8 de Fundamentos de Computadores para repasar.
sidebar:
  label: '8. Puertas lógicas'
  order: 8
---

## Puertas

- [[puerta-logica|Puerta lógica]]: hace una operación. La bolita niega.
- [[puertas-de-varias-entradas|De varias entradas]]: AND, todas; OR, alguna; XOR, impares; NAND y NOR, el final negado.

## Circuitos

- [[circuito-combinacional|Combinacional]]: la salida depende solo de las entradas de ahora.
- [[analizar-un-circuito|Analizar]]: escribir en cada cable su expresión, de izquierda a derecha.
- [[construir-un-circuito|Construir]]: una puerta por operación.
- [[coste-de-un-circuito|Coste]]: contar puertas; lo repetido, una vez.
- [[circuito-de-dos-niveles|Dos niveles]]: AND y detrás un OR.
- [[retardo|Retardo]]: el del camino más largo.
- [[cronograma|Cronograma]]: las señales en el tiempo.

## Solo NAND

- [[nand-universal|NAND basta para todo]]: a' = (aa)'; a + b = (a'b')'.
- [[suma-de-productos-con-nand|Suma de productos]]: ab + cd = ((ab)'(cd)')'. Una variable suelta se niega.
