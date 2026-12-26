---
title: 'Tema 6. Texto, imagen, sonido y otros códigos'
description: Resumen del tema 6 de Fundamentos de Computadores para repasar.
sidebar:
  label: '6. Texto, imagen, sonido y otros códigos'
  order: 6
---

## Texto

- [[codigo-de-caracteres|Código de caracteres]]: una tabla de letra a número. Hay que leer con la misma con que se escribió.
- [[ascii|ASCII]]: 7 bits, 128 caracteres. `0` = 48, `A` = 65, `a` = 97. De mayúscula a minúscula, 32.
- [[unicode|Unicode]]: una tabla para todas las escrituras. [[utf-8|UTF-8]] la guarda con 1 a 4 bytes; el ASCII, con 1.

## Imagen y sonido

- [[imagen-en-bits|Imagen]]: píxeles. Con b bits por píxel, 2ᵇ colores; RGB usa 24.
- [[tamano-de-una-imagen|Tamaño]]: ancho × alto × bits por píxel.
- [[sonido-en-bits|Sonido]]: muestras por segundo (más del doble de la frecuencia que se quiere guardar) y bits por muestra.
- [[tamano-de-un-sonido|Tamaño]]: frecuencia × bits × canales × segundos.
- [[compresion|Compresión]]: sin pérdida (ZIP, PNG) o con pérdida (JPEG, MP3).

## Otros códigos

- [[bcd|BCD]]: cada cifra decimal, 4 bits. 93 → 1001 0011.
- [[codigo-gray|Gray]]: de un número al siguiente cambia un solo bit. 00, 01, 11, 10.
- [[bit-de-paridad|Paridad]]: un bit más para que los unos sean pares (o impares). Descubre un error de un bit; dos, no.
