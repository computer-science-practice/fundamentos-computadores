---
title: 'Tema 19. Programar en lenguaje máquina y ensamblador'
description: Resumen del tema 19 de Fundamentos de Computadores para repasar.
sidebar:
  label: '19. Programar en lenguaje máquina y ensamblador'
  order: 19
---

## Traducir

- [[lenguaje-maquina|Lenguaje máquina]]: los números. [[ensamblador|Ensamblador]]: lo mismo con palabras, una línea por instrucción.
- [[etiqueta|Etiqueta]]: nombre de una dirección. [[directiva-data|DATA]]: datos, después del HALT.
- [[dos-pasadas|Dos pasadas]]: primero las etiquetas; después, la traducción.
- [[alto-nivel|Alto nivel]]: una línea, muchas instrucciones.

## Programar

- [[trucos-de-ensamblador|Trucos]]: ADD R0, R0 dobla; OR R0, R0 actualiza Z y N.
- [[comparar-en-ensamblador|Comparar]] a y b: a − b; iguales si Z = 1; a < b si N = 1.
- [[si-en-ensamblador|Si]]: saltar lo que no toca, y un JMP al final del primer camino.
- [[bucle-en-ensamblador|Bucle]]: un salto atrás y una condición para salir.
- [[recorrer-una-lista|Lista]]: SET pone la dirección, LOAD Rd, [Rs] lee y se suma 1.
- [[coste-de-un-programa|Coste]]: instrucciones ejecutadas por 3 ciclos.
