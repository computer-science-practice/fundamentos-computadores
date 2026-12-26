---
title: 'Tema 18. Un procesador sencillo'
description: Resumen del tema 18 de Fundamentos de Computadores para repasar.
sidebar:
  label: '18. Un procesador sencillo'
  order: 18
---

## Las piezas

- [[brote|Brote]]: palabras de 16 bits, 256 de memoria y registros R0 a R3.
- [[contador-de-programa|PC]]: dirección de la próxima instrucción. [[registro-de-instruccion|IR]]: la que se ejecuta.
- [[camino-de-datos-de-brote|Camino de datos]]: PC, IR, memoria, registros y ALU. [[controlador-de-brote|Controlador]]: un circuito fijo.

## Las instrucciones

- [[instruccion|Instrucción]]: una palabra. [[formato-de-instruccion|Formato]]: código (4 bits), Rd (2), Rs (2) y dirección o número (8).
- [[codificar-una-instruccion|Codificar]] y [[descodificar-una-instruccion|descodificar]]: la segunda cifra es 4 · d + s.
- [[indicadores-de-brote|Z y N]]: solo cambian con ADD, SUB, AND, OR, NOT y SHR.
- [[salto|Saltos]]: JMP siempre; JZ si Z = 1; JN si N = 1.

## Ejecutar

- [[ciclo-de-instruccion|Tres ciclos]]: búsqueda, descodificación y ejecución.
- [[seguir-un-programa|Seguir un programa]]: el estado después de cada instrucción.
