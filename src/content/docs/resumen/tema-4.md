---
title: 'Tema 4. Números enteros'
description: Resumen del tema 4 de Fundamentos de Computadores para repasar.
sidebar:
  label: '4. Números enteros'
  order: 4
---

## Signo y magnitud

- [[signo-y-magnitud|Primer bit, el signo]]; los demás, el número. Con 8 bits, de −127 a 127.
- [[problemas-de-signo-y-magnitud|Problemas]]: dos ceros, y no se puede sumar por columnas sin mirar los signos.

## Complemento a 2

- [[complemento-a-2|A lo que empieza por 1 se le resta 2ⁿ]]. Con 4 bits, 1111 = −1 y 1000 = −8.
- [[rango-del-complemento-a-2|Rango]]: de −2ⁿ⁻¹ a 2ⁿ⁻¹ − 1. Con 8 bits, de −128 a 127.
- [[valor-en-complemento-a-2|Leer]]: el primer bit pesa en negativo.
- [[cambiar-de-signo|Cambiar de signo]]: invertir y sumar 1.
- [[escribir-en-complemento-a-2|Escribir]]: los positivos, tal cual; los negativos, a partir de su opuesto.
- [[extension-de-signo|Más bits]]: se repite el primer bit.

## Operaciones

- [[suma-en-complemento-a-2|Suma]]: por columnas, y el acarreo final se tira.
- [[resta-como-suma|Resta]]: sumar el opuesto.
- [[desbordamiento-en-complemento-a-2|Desbordamiento]]: dos sumandos del mismo signo y resultado del otro. El acarreo de salida no sirve.
- [[desplazamiento-aritmetico|Desplazar a la derecha]]: entra una copia del signo.

## Exceso

- [[representacion-en-exceso|Exceso M]]: se guarda el número más M. Los bits quedan en orden.
- [[mismos-bits-varios-valores|Los mismos bits]] valen distinto según cómo se lean.
