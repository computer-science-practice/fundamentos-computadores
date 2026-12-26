---
title: 'Topic 3. Natural numbers in binary'
description: Summary of Computer Fundamentals topic 3 for revision.
sidebar:
  label: '3. Natural numbers in binary'
  order: 3
---

## What fits

- [[naturales-en-binario|Natural numbers]] are stored in binary with leading zeros.
- [[rango-de-los-naturales|Range with n bits]]: from 0 to 2ⁿ − 1. With 8 bits, up to 255; 256 does not fit.

## Adding and subtracting

- [[suma-binaria|Addition]]: 1 + 1 = 10; 1 + 1 + 1 = 11.
- [[acarreo|Carry]]: what goes to the next column. In each column three bits are added.
- [[desbordamiento|Overflow]]: the result does not fit. When adding natural numbers, if the carry out is 1.
- [[dar-la-vuelta|Numbers wrap around]]: with n bits the remainder of dividing by 2ⁿ is left. With 8 bits, 200 + 100 → 44.
- [[resta-binaria|Subtraction]]: if it is not possible, borrow one from the next column.
- [[resta-que-desborda|It overflows]] if the last column is left owing: a larger number was being taken away.

## Moving bits

- [[desplazamiento|Shifting]] k places left multiplies by 2ᵏ; right, it divides and loses the remainder.
- [[multiplicacion-binaria|Multiplying]]: adding shifted copies. n bits times m bits fit in n + m.
- [[sumar-en-hexadecimal|In hexadecimal]] you carry one when you reach 16.
