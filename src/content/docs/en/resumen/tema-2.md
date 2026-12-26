---
title: 'Topic 2. Number systems and base conversion'
description: Summary of Computer Fundamentals topic 2 for revision.
sidebar:
  label: '2. Number systems and base conversion'
  order: 2
---

## Positional systems

- In a [[sistema-posicional|positional]] system the value of a digit depends on its place. **Base**: how many digits there are.
- [[peso-de-una-cifra|Weight]] of place i (from the right, starting at 0): baseⁱ.
- [[binario|Binary]]: digits 0 and 1; weights 1, 2, 4, 8, 16, 32, 64, 128…
- The base is written [[subindice-de-la-base|below]]: 101₂ = 5.

## Between binary and decimal

- [[binario-a-decimal|From binary to decimal]]: add the weights of the ones. 10111₂ = 16 + 4 + 2 + 1 = 23.
- From decimal to binary: [[divisiones-sucesivas|divide by 2]] and read the remainders from last to first, or [[restar-potencias|subtract powers of 2]] without forgetting the zeros.
- [[ceros-a-la-izquierda|Leading zeros]] do not change the value.

## Hexadecimal

- [[hexadecimal|Base 16]]: 0 to 9 and A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.
- [[binario-y-hexadecimal|Each digit is 4 bits]]: groups of 4 **from the right**. 0010 1101 1101₂ = 2DD₁₆.
- [[octal|Octal]]: groups of 3 bits.
- [[decimal-a-hexadecimal|From decimal]]: divide by 16; a remainder of 15 is F.
- [[pasar-entre-dos-bases|Between any two bases]]: through decimal, or through binary if both are powers of 2.
