---
title: 'Tema 12. Memoria y reloj: los biestables'
description: Resumen del tema 12 de Fundamentos de Computadores para repasar.
sidebar:
  label: '12. Memoria y reloj: los biestables'
  order: 12
---

## Memoria

- [[circuito-secuencial|Circuito secuencial]]: depende de las entradas y de su estado.
- [[latch-sr|Latch SR]]: S pone, R borra, 00 recuerda, 11 prohibido.
- [[latch-d|Latch D]]: con C = 1 copia; con C = 0 guarda.

## Reloj

- [[senal-de-reloj|Reloj]]: todos cambian a la vez, en el [[flanco|flanco de subida]].
- [[periodo-y-frecuencia|Frecuencia]]: f = 1 / T. MHz = 1000 / ns.
- [[periodo-minimo|Periodo mínimo]]: salida + camino más largo + preparación.

## Biestables

- [[biestable-d|D]]: Q⁺ = D. [[leer-un-cronograma-con-reloj|Retrasa un ciclo]]. No es [[latch-o-biestable|lo mismo que un latch]].
- [[biestable-con-permiso|Con permiso]]: Q⁺ = E'Q + ED. [[puesta-a-cero|Puesta a cero]] al empezar.
- [[biestable-jk|JK]]: Q⁺ = JQ' + K'Q.
- [[biestable-t|T]]: Q⁺ = T ⊕ Q.
- [[convertir-biestables|Convertir]]: poner Q⁺ en la D.
