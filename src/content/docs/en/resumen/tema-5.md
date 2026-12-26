---
title: 'Topic 5. Numbers with a fractional part: fixed and floating point'
description: Summary of Computer Fundamentals topic 5 for revision.
sidebar:
  label: '5. Numbers with a fractional part: fixed and floating point'
  order: 5
---

## After the point

- [[pesos-fraccionarios|Weights]]: 0.5; 0.25; 0.125; 0.0625…
- [[multiplicaciones-sucesivas|From decimal to binary]]: multiply by 2 and write down the integer part, in order.
- [[decimales-que-no-acaban|Many never end]]: 0.1 is infinite in binary. Only fractions whose denominator is a power of 2 are exact.
- [[truncar-y-redondear|Truncating]] cuts; **rounding** looks for the closest.

## Fixed point

- [[coma-fija|The point does not move]]: it is an integer divided by 2ᵐ.
- [[resolucion-y-rango|Resolution]] 2⁻ᵐ; largest number, 2ᵉ − 2⁻ᵐ.
- [[coma-fija-con-signo|With a sign]]: two's complement of the number multiplied by 2ᵐ.

## Floating point

- [[notacion-cientifica|Normalising]]: 1.… × 2ᵉ.
- [[coma-flotante|Sign, exponent in excess and mantissa]]: ± 1.M × 2ᴱ⁻ᵉˣᶜᵉˢˢ.
- [[bit-implicito|The 1 in front is not stored]].
- [[escribir-en-coma-flotante|Writing]]: binary, normalise, exponent + excess, mantissa with zeros on the right. [[leer-coma-flotante|Reading]]: the other way round.
- [[precision-y-rango-flotantes|The exponent gives the range and the mantissa, the precision]].
- [[ieee-754|IEEE 754]]: single, 1 + 8 + 23 and excess 127; double, 1 + 11 + 52 and excess 1023. Reserved: 0, infinity and NaN.
- [[errores-de-la-coma-flotante|It is not exact]]: do not compare with "equal".
