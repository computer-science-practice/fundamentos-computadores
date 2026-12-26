---
title: 'Tema 13. Registros, contadores y memoria RAM'
description: Resumen del tema 13 de Fundamentos de Computadores para repasar.
sidebar:
  label: '13. Registros, contadores y memoria RAM'
  order: 13
---

## Registros

- [[registro|Registro]]: n biestables D con el mismo reloj. [[registro-con-carga|Con carga]], guarda solo si load = 1.
- [[transferencia-entre-registros|R ← X]]: todas las de un ciclo usan los valores de antes.
- [[acumulador|Acumulador]]: S ← S + X.
- [[registro-de-desplazamiento|De desplazamiento]]: los bits pasan al de al lado.
- [[banco-de-registros|Banco de registros]]: varios, numerados.

## Contadores

- [[contador|Contador]]: suma 1 en cada flanco y, tras 2ⁿ − 1, vuelve a 0.
- [[contador-modulo-n|Módulo n]]: de 0 a n − 1.

## Memoria RAM

- [[memoria-ram|RAM]]: se lee y se escribe; se borra al apagar.
- [[leer-y-escribir-en-la-ram|W = 0]] lee M[d]; W = 1 escribe M[d] ← dato.
- [[tamano-de-la-memoria|Tamaño]]: 2ⁿ palabras de m bits.
- [[ampliar-la-memoria|Ampliar]]: más ancho, misma dirección; más palabras, un descodificador.
- [[sram-y-dram|SRAM]], rápida y cara; DRAM, barata y con refresco.
