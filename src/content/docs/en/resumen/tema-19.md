---
title: 'Topic 19. Programming in machine code and assembly'
description: Summary of Computer Fundamentals topic 19 for revision.
sidebar:
  label: '19. Programming in machine code and assembly'
  order: 19
---

## Translating

- [[lenguaje-maquina|Machine language]]: the numbers. [[ensamblador|Assembly]]: the same with words, one line per instruction.
- [[etiqueta|Label]]: name of an address. [[directiva-data|DATA]]: data, after the HALT.
- [[dos-pasadas|Two passes]]: first the labels; then, the translation.
- [[alto-nivel|High level]]: one line, many instructions.

## Programming

- [[trucos-de-ensamblador|Tricks]]: ADD R0, R0 doubles; OR R0, R0 updates Z and N.
- [[comparar-en-ensamblador|Comparing]] a and b: a − b; equal if Z = 1; a < b if N = 1.
- [[si-en-ensamblador|If]]: jump over what should not be done, and a JMP at the end of the first path.
- [[bucle-en-ensamblador|Loop]]: a jump back and a condition to leave.
- [[recorrer-una-lista|List]]: SET puts the address, LOAD Rd, [Rs] reads and 1 is added.
- [[coste-de-un-programa|Cost]]: instructions executed times 3 cycles.
