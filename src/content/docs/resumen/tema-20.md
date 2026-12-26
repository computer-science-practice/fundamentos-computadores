---
title: 'Tema 20. Cómo se mejora un computador'
description: Resumen del tema 20 de Fundamentos de Computadores para repasar.
sidebar:
  label: '20. Cómo se mejora un computador'
  order: 20
---

## Cuánto tarda

- [[tiempo-de-ejecucion|Tiempo]] = instrucciones × CPI × periodo. [[aceleracion|Aceleración]] = antes ÷ ahora.

## Varias cosas a la vez

- [[segmentacion|Segmentación]]: una cadena de montaje. [[ciclos-segmentados|Ciclos]]: k + n − 1, más las [[riesgos-de-la-segmentacion|burbujas]].
- [[paralelismo|Paralelismo]]: superescalar, varios núcleos y GPU.
- [[ley-de-amdahl|Ley de Amdahl]]: 1 ÷ ((1 − p) + p ÷ n).

## La memoria

- [[jerarquia-de-memoria|Jerarquía]]: registros, caché, memoria principal y disco.
- [[memoria-cache|Caché]]: guarda lo que se usa; funciona por la [[localidad]].
- [[tiempo-medio-de-acceso|Tiempo medio]] = caché + fallos × tiempo extra.

## Hablar con el exterior

- [[dispositivos-de-entrada-y-salida|Dispositivos]]: registros con dirección.
- [[encuesta|Encuesta]]: preguntar sin parar. [[interrupcion|Interrupción]]: avisa el dispositivo. [[dma|DMA]]: copia sin el procesador.

## Otros procesadores

- [[microcontrolador|Microcontrolador]]: un computador en un chip. [[dsp|DSP]]: multiplicar y sumar en un ciclo.
