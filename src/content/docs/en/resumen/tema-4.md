---
title: 'Topic 4. Integers'
description: Summary of Computer Fundamentals topic 4 for revision.
sidebar:
  label: '4. Integers'
  order: 4
---

## Sign and magnitude

- [[signo-y-magnitud|First bit, the sign]]; the others, the number. With 8 bits, from −127 to 127.
- [[problemas-de-signo-y-magnitud|Problems]]: two zeros, and you cannot add by columns without looking at the signs.

## Two's complement

- [[complemento-a-2|From what starts with 1, subtract 2ⁿ]]. With 4 bits, 1111 = −1 and 1000 = −8.
- [[rango-del-complemento-a-2|Range]]: from −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1. With 8 bits, from −128 to 127.
- [[valor-en-complemento-a-2|Reading]]: the first bit has a negative weight.
- [[cambiar-de-signo|Changing the sign]]: invert and add 1.
- [[escribir-en-complemento-a-2|Writing]]: positive numbers, as they are; negative ones, from their opposite.
- [[extension-de-signo|More bits]]: repeat the first bit.

## Operations

- [[suma-en-complemento-a-2|Addition]]: by columns, and the final carry is thrown away.
- [[resta-como-suma|Subtraction]]: add the opposite.
- [[desbordamiento-en-complemento-a-2|Overflow]]: two numbers with the same sign and a result with the other. The carry out is no use.
- [[desplazamiento-aritmetico|Shifting right]]: a copy of the sign comes in.

## Excess

- [[representacion-en-exceso|Excess M]]: the number plus M is stored. The bits end up in order.
- [[mismos-bits-varios-valores|The same bits]] have different values depending on how they are read.
