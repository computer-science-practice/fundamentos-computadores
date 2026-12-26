---
title: 'Topic 18. A simple processor'
description: Summary of Computer Fundamentals topic 18 for revision.
sidebar:
  label: '18. A simple processor'
  order: 18
---

## The pieces

- [[brote|Brote]]: 16-bit words, 256 of memory and registers R0 to R3.
- [[contador-de-programa|PC]]: address of the next instruction. [[registro-de-instruccion|IR]]: the one being executed.
- [[camino-de-datos-de-brote|Datapath]]: PC, IR, memory, registers and ALU. [[controlador-de-brote|Controller]]: a fixed circuit.

## The instructions

- [[instruccion|Instruction]]: one word. [[formato-de-instruccion|Format]]: code (4 bits), Rd (2), Rs (2) and address or number (8).
- [[codificar-una-instruccion|Encoding]] and [[descodificar-una-instruccion|decoding]]: the second digit is 4 · d + s.
- [[indicadores-de-brote|Z and N]]: they only change with ADD, SUB, AND, OR, NOT and SHR.
- [[salto|Jumps]]: JMP always; JZ if Z = 1; JN if N = 1.

## Running

- [[ciclo-de-instruccion|Three cycles]]: fetch, decode and execute.
- [[seguir-un-programa|Following a program]]: the state after each instruction.
