---
title: 'Tema 2. Sistemas de numeración y cambios de base'
description: Resumen del tema 2 de Fundamentos de Computadores para repasar.
sidebar:
  label: '2. Sistemas de numeración y cambios de base'
  order: 2
---

## Sistemas posicionales

- En un sistema [[sistema-posicional|posicional]] el valor de una cifra depende de su sitio. **Base**: cuántas cifras hay.
- [[peso-de-una-cifra|Peso]] del puesto i (desde la derecha, empezando en 0): baseⁱ.
- [[binario|Binario]]: cifras 0 y 1; pesos 1, 2, 4, 8, 16, 32, 64, 128…
- La base se escribe [[subindice-de-la-base|debajo]]: 101₂ = 5.

## Entre binario y decimal

- [[binario-a-decimal|De binario a decimal]]: suma los pesos de los unos. 10111₂ = 16 + 4 + 2 + 1 = 23.
- De decimal a binario: [[divisiones-sucesivas|divide entre 2]] y lee los restos del último al primero, o [[restar-potencias|resta potencias de 2]] sin olvidar los ceros.
- Los [[ceros-a-la-izquierda|ceros a la izquierda]] no cambian el valor.

## Hexadecimal

- [[hexadecimal|Base 16]]: 0 a 9 y A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.
- [[binario-y-hexadecimal|Cada cifra son 4 bits]]: grupos de 4 **desde la derecha**. 0010 1101 1101₂ = 2DD₁₆.
- [[octal|Octal]]: grupos de 3 bits.
- [[decimal-a-hexadecimal|De decimal]]: divide entre 16; un resto de 15 es F.
- [[pasar-entre-dos-bases|Entre dos bases cualesquiera]]: pasando por el decimal, o por el binario si las dos son potencias de 2.
