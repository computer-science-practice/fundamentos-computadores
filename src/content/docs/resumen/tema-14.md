---
title: 'Tema 14. Grafos de estados'
description: Resumen del tema 14 de Fundamentos de Computadores para repasar.
sidebar:
  label: '14. Grafos de estados'
  order: 14
---

## Estados y flechas

- [[estado|Estado]]: lo que hay que recordar. [[maquina-de-estados|Máquina de estados]]: el circuito que pasa de uno a otro.
- [[grafo-de-estados|Grafo]]: un círculo por estado y una flecha por cambio.
- [[recorrer-un-grafo|Recorrerlo]]: el estado nuevo se ve en el ciclo siguiente.
- [[una-flecha-por-caso|Una flecha, y solo una]], para cada caso de las entradas.
- [[tabla-de-estados|Tabla de estados]]: lo mismo, por filas.

## Moore y Mealy

- [[modelo-de-moore|Moore]]: la salida, en el estado.
- [[modelo-de-mealy|Mealy]]: la salida, en la flecha, "entrada/salida".
- [[moore-o-mealy|Diferencias]]: Mealy, menos estados y en el mismo ciclo; Moore, un ciclo más tarde y sin sobresaltos.

## Diseñar

- [[disenar-un-grafo|Pasos]]: qué recordar, estado inicial, todos los casos, salidas y prueba.
- [[detector-de-secuencias|Detector]]: el estado es cuánto se lleva acertado; al fallar se aprovecha lo que sirva.
- [[estados-equivalentes|Equivalentes]]: mismas salidas y mismos destinos; se juntan.
