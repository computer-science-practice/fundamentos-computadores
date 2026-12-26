---
title: 'Tema 15. Del grafo al circuito'
description: Resumen del tema 15 de Fundamentos de Computadores para repasar.
sidebar:
  label: '15. Del grafo al circuito'
  order: 15
---

## Las piezas

- [[partes-de-una-maquina|Tres partes]]: registro de estado, estado siguiente y salida.
- [[codificar-los-estados|Codificar]]: k biestables con 2ᵏ ≥ n.

## Con puertas

- [[tabla-de-transiciones|Tabla de transiciones]]: estado y entradas → estado siguiente y salida, en bits.
- [[entradas-de-los-biestables|D es el estado siguiente]]: se simplifica con Karnaugh.
- [[codigos-sobrantes|Códigos sobrantes]]: indiferentes, y mirar a dónde irían.
- [[construir-una-maquina|Pasos]]: codificar, tabla, simplificar y dibujar.

## Con una ROM

- [[maquina-con-rom|Dirección]]: estado y entradas. Palabra: estado siguiente y salidas.
- [[tamano-de-la-rom-de-estados|Tamaño]]: 2ᵏ⁺ᵉ palabras de k + m bits.

## Y al revés

- [[analizar-una-maquina|Del circuito al grafo]]: funciones, tabla, dibujo y descartar lo inalcanzable.
- [[un-biestable-por-estado|Un biestable por estado]]: más biestables y funciones directas.
