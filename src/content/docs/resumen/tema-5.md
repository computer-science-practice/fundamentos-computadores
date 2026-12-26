---
title: 'Tema 5. Números con decimales: coma fija y coma flotante'
description: Resumen del tema 5 de Fundamentos de Computadores para repasar.
sidebar:
  label: '5. Números con decimales: coma fija y coma flotante'
  order: 5
---

## Detrás de la coma

- [[pesos-fraccionarios|Pesos]]: 0,5; 0,25; 0,125; 0,0625…
- [[multiplicaciones-sucesivas|De decimal a binario]]: multiplica por 2 y ve apuntando la parte entera, en orden.
- [[decimales-que-no-acaban|Muchos no acaban]]: 0,1 es infinito en binario. Solo son exactas las fracciones con denominador potencia de 2.
- [[truncar-y-redondear|Truncar]] corta; **redondear** busca el más próximo.

## Coma fija

- [[coma-fija|La coma no se mueve]]: es un entero dividido entre 2ᵐ.
- [[resolucion-y-rango|Resolución]] 2⁻ᵐ; mayor número, 2ᵉ − 2⁻ᵐ.
- [[coma-fija-con-signo|Con signo]]: complemento a 2 del número multiplicado por 2ᵐ.

## Coma flotante

- [[notacion-cientifica|Normalizar]]: 1,… × 2ᵉ.
- [[coma-flotante|Signo, exponente en exceso y mantisa]]: ± 1,M × 2ᴱ⁻ᵉˣᶜᵉˢᵒ.
- [[bit-implicito|El 1 de delante no se guarda]].
- [[escribir-en-coma-flotante|Escribir]]: binario, normalizar, exponente + exceso, mantisa con ceros por la derecha. [[leer-coma-flotante|Leer]]: al revés.
- [[precision-y-rango-flotantes|El exponente da el rango y la mantisa, la precisión]].
- [[ieee-754|IEEE 754]]: simple, 1 + 8 + 23 y exceso 127; doble, 1 + 11 + 52 y exceso 1023. Reservados: 0, infinito y NaN.
- [[errores-de-la-coma-flotante|No es exacta]]: no compares con "igual".
