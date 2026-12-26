---
title: 'Tema 3. Números naturales en binario'
description: Resumen del tema 3 de Fundamentos de Computadores para repasar.
sidebar:
  label: '3. Números naturales en binario'
  order: 3
---

## Qué cabe

- Los [[naturales-en-binario|naturales]] se guardan en binario con ceros a la izquierda.
- [[rango-de-los-naturales|Rango con n bits]]: de 0 a 2ⁿ − 1. Con 8 bits, hasta 255; el 256 no cabe.

## Sumar y restar

- [[suma-binaria|Suma]]: 1 + 1 = 10; 1 + 1 + 1 = 11.
- [[acarreo|Acarreo]]: lo que pasa a la columna siguiente. En cada columna se suman tres bits.
- [[desbordamiento|Desbordamiento]]: el resultado no cabe. En la suma de naturales, si el acarreo de salida es 1.
- [[dar-la-vuelta|Los números dan la vuelta]]: con n bits queda el resto de dividir entre 2ⁿ. Con 8 bits, 200 + 100 → 44.
- [[resta-binaria|Resta]]: si no se puede, se pide una prestada a la columna siguiente.
- [[resta-que-desborda|Desborda]] si la última columna se queda debiendo: se quitaba un número mayor.

## Moviendo bits

- [[desplazamiento|Desplazar]] k puestos a la izquierda multiplica por 2ᵏ; a la derecha, divide y pierde el resto.
- [[multiplicacion-binaria|Multiplicar]]: sumar copias desplazadas. n bits por m bits caben en n + m.
- [[sumar-en-hexadecimal|En hexadecimal]] se lleva una al llegar a 16.
