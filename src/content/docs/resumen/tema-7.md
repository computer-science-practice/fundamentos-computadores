---
title: 'Tema 7. Álgebra de Boole y funciones lógicas'
description: Resumen del tema 7 de Fundamentos de Computadores para repasar.
sidebar:
  label: '7. Álgebra de Boole y funciones lógicas'
  order: 7
---

## Operaciones

- [[variable-logica|Variable lógica]]: vale 0 o 1.
- [[operaciones-logicas|NOT, AND y OR]]: a', ab y a + b. Aquí 1 + 1 = 1.
- [[prioridad-de-operaciones|Orden]]: negaciones, productos, sumas.
- [[nand-y-nor|NAND y NOR]]: el AND y el OR negados.
- [[o-exclusiva|XOR]]: a ⊕ b = a'b + ab'. Vale 1 si son distintas; con varias, si los unos son impares.

## Funciones

- [[funcion-logica|Función lógica]] y su [[tabla-de-verdad|tabla de verdad]], con 2ⁿ filas.
- [[de-enunciado-a-funcion|De la frase a la función]]: "y", producto; "o", suma; "no", negación.
- [[mintermino|Mintérmino]]: producto de todas las variables. Vale 1 en una fila.
- [[forma-canonica|Forma canónica]]: la suma de los mintérminos de las filas que valen 1.
- [[suma-de-productos|Suma de productos]]: ab' + c.
- [[funciones-iguales|Funciones iguales]]: la misma tabla.

## Leyes

- [[leyes-del-algebra-de-boole|Las leyes]]: a + 1 = 1, a + a = a, a + a' = 1, aa' = 0, a + bc = (a + b)(a + c)…
- [[absorcion|Absorción]]: a + ab = a; a + a'b = a + b.
- [[leyes-de-de-morgan|De Morgan]]: (ab)' = a' + b'; (a + b)' = a'b'.
- [[simplificar-con-leyes|Simplificar]]: ab + ab' = a.
